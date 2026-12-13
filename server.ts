import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GITHUB_USERNAME = 'bamanuel977-afk';
const GITHUB_CACHE_TTL_MS = 5 * 60 * 1000;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

interface GitHubProfilePayload {
  login: string;
  name: string | null;
  bio: string | null;
  avatarUrl: string | null;
  htmlUrl: string;
  location: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string | null;
}

interface GitHubRepoPayload {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  htmlUrl: string;
  updatedAt: string;
  topics: string[];
  fork: boolean;
}

interface GitHubCacheEntry {
  fetchedAt: number;
  profile: GitHubProfilePayload;
  repos: GitHubRepoPayload[];
}

let githubCache: GitHubCacheEntry | null = null;
const contactRateLimiter = new Map<string, number[]>();

function isSafeHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string' || !value.trim()) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

function isSafeWebhookUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host === '0.0.0.0' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      /^10\./.test(host) ||
      /^192\.168\./.test(host) ||
      /^169\.254\./.test(host) ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const existing = contactRateLimiter.get(ip) ?? [];
  const recent = existing.filter((timestamp) => now - timestamp < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
    contactRateLimiter.set(ip, recent);
    return { allowed: false, retryAfterSec };
  }

  recent.push(now);
  contactRateLimiter.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

function buildGitHubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'amanuel-bereket-digital-passport',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = process.env.GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchGitHubData(): Promise<GitHubCacheEntry> {
  const headers = buildGitHubHeaders();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 9000);

  try {
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
        headers,
        signal: controller.signal,
      }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=18&type=owner`,
        {
          headers,
          signal: controller.signal,
        },
      ),
    ]);

    if (profileRes.status === 403 || reposRes.status === 403) {
      const remaining =
        profileRes.headers.get('x-ratelimit-remaining') ??
        reposRes.headers.get('x-ratelimit-remaining');
      if (remaining === '0') {
        const err = new Error('GitHub API rate limit reached. Please try again in a few minutes.');
        (err as Error & { status?: number }).status = 429;
        throw err;
      }
    }

    if (!profileRes.ok) {
      const err = new Error(`Unable to fetch GitHub profile (HTTP ${profileRes.status}).`);
      (err as Error & { status?: number }).status = profileRes.status;
      throw err;
    }

    if (!reposRes.ok) {
      const err = new Error(`Unable to fetch GitHub repositories (HTTP ${reposRes.status}).`);
      (err as Error & { status?: number }).status = reposRes.status;
      throw err;
    }

    const rawProfile = (await profileRes.json()) as Record<string, unknown>;
    const rawRepos = (await reposRes.json()) as Array<Record<string, unknown>>;

    const profile: GitHubProfilePayload = {
      login: typeof rawProfile.login === 'string' ? rawProfile.login : GITHUB_USERNAME,
      name: typeof rawProfile.name === 'string' ? rawProfile.name : null,
      bio: typeof rawProfile.bio === 'string' ? rawProfile.bio : null,
      avatarUrl: isSafeHttpsUrl(rawProfile.avatar_url) ? rawProfile.avatar_url : null,
      htmlUrl: isSafeHttpsUrl(rawProfile.html_url)
        ? rawProfile.html_url
        : `https://github.com/${GITHUB_USERNAME}`,
      location: typeof rawProfile.location === 'string' ? rawProfile.location : null,
      publicRepos: typeof rawProfile.public_repos === 'number' ? rawProfile.public_repos : 0,
      followers: typeof rawProfile.followers === 'number' ? rawProfile.followers : 0,
      following: typeof rawProfile.following === 'number' ? rawProfile.following : 0,
      createdAt: typeof rawProfile.created_at === 'string' ? rawProfile.created_at : null,
    };

    const repos: GitHubRepoPayload[] = Array.isArray(rawRepos)
      ? rawRepos
          .filter((repo) => typeof repo.name === 'string' && isSafeHttpsUrl(repo.html_url))
          .map((repo) => ({
            id: typeof repo.id === 'number' ? repo.id : 0,
            name: String(repo.name),
            description: typeof repo.description === 'string' ? repo.description : null,
            language: typeof repo.language === 'string' ? repo.language : null,
            stargazersCount:
              typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
            forksCount: typeof repo.forks_count === 'number' ? repo.forks_count : 0,
            htmlUrl: String(repo.html_url),
            updatedAt: typeof repo.updated_at === 'string' ? repo.updated_at : '',
            topics: Array.isArray(repo.topics)
              ? repo.topics.filter((t): t is string => typeof t === 'string').slice(0, 4)
              : [],
            fork: Boolean(repo.fork),
          }))
      : [];

    const entry: GitHubCacheEntry = {
      fetchedAt: Date.now(),
      profile,
      repos,
    };
    githubCache = entry;
    return entry;
  } finally {
    clearTimeout(timeout);
  }
}

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '16kb' }));

  app.get('/api/github', async (_req: Request, res: Response) => {
    const now = Date.now();
    if (githubCache && now - githubCache.fetchedAt < GITHUB_CACHE_TTL_MS) {
      res.json({
        profile: githubCache.profile,
        repos: githubCache.repos,
        cached: true,
        fetchedAt: new Date(githubCache.fetchedAt).toISOString(),
      });
      return;
    }

    try {
      const fresh = await fetchGitHubData();
      res.json({
        profile: fresh.profile,
        repos: fresh.repos,
        cached: false,
        fetchedAt: new Date(fresh.fetchedAt).toISOString(),
      });
    } catch (error) {
      if (githubCache) {
        res.json({
          profile: githubCache.profile,
          repos: githubCache.repos,
          cached: true,
          stale: true,
          fetchedAt: new Date(githubCache.fetchedAt).toISOString(),
        });
        return;
      }

      const status =
        error instanceof Error && typeof (error as Error & { status?: number }).status === 'number'
          ? (error as Error & { status?: number }).status!
          : 502;
      const message =
        error instanceof Error
          ? error.message
          : 'Unable to load GitHub data right now. Please try again shortly.';
      res.status(status).json({ error: message });
    }
  });

  app.get('/api/contact/status', (_req: Request, res: Response) => {
    const configured = Boolean(
      process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_TO_EMAIL?.trim(),
    );
    res.json({ configured });
  });

  app.post('/api/contact', async (req: Request, res: Response) => {
    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ ok: false, error: 'Invalid request payload.' });
      return;
    }

    // Silent honeypot check for automated bots
    const website = typeof body.website === 'string' ? body.website.trim() : '';
    if (website.length > 0) {
      res.status(200).json({
        ok: true,
        message: 'Thank you. Your message has been received.',
      });
      return;
    }

    // Timing check against instant bot posts
    const startedAt = typeof body.startedAt === 'number' ? body.startedAt : 0;
    if (startedAt > 0 && Date.now() - startedAt < 1500) {
      res.status(429).json({
        ok: false,
        error: 'Please take a moment before submitting your message.',
      });
      return;
    }

    const name = typeof body.name === 'string' ? body.name.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 100) {
      res.status(400).json({
        ok: false,
        error: 'Please enter your name (between 2 and 100 characters).',
      });
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (email.length > 254 || !emailRegex.test(email)) {
      res.status(400).json({
        ok: false,
        error: 'Please provide a valid email address.',
      });
      return;
    }

    if (subject.length < 2 || subject.length > 150) {
      res.status(400).json({
        ok: false,
        error: 'Please include a short subject (between 2 and 150 characters).',
      });
      return;
    }

    if (message.length < 10 || message.length > 3000) {
      res.status(400).json({
        ok: false,
        error: 'Please write a message between 10 and 3,000 characters.',
      });
      return;
    }

    const ip = getClientIp(req);
    const rateCheck = checkRateLimit(ip);
    if (!rateCheck.allowed) {
      res.status(429).json({
        ok: false,
        error: `Too many messages sent recently. Please try again in ${Math.ceil(rateCheck.retryAfterSec / 60)} minute(s).`,
      });
      return;
    }

    const resendApiKey = process.env.RESEND_API_KEY?.trim();
    const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL?.trim() || 'Digital Passport <onboarding@resend.dev>';
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();

    if (!resendApiKey || !toEmail) {
      res.status(503).json({
        ok: false,
        configured: false,
        error:
          'Email delivery is not configured yet on the server. Add RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL in environment settings, or connect via GitHub.',
      });
      return;
    }

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    try {
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: email,
          subject: `[Digital Passport] ${subject}`,
          text: `New message via Amanuel Bereket Digital Passport\n\nFrom: ${name} <${email}>\nSubject: ${subject}\n\n${message}`,
          html: `
            <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #1C1B18; max-width: 600px; padding: 24px; background: #F5F1E8; border-radius: 12px;">
              <p style="font-size: 12px; letter-spacing: 0.08em; text-transform: uppercase; color: #5A564D; margin: 0 0 12px;">Digital Passport Inquiry</p>
              <h2 style="margin: 0 0 16px; font-size: 20px; color: #1C1B18;">${safeSubject}</h2>
              <p style="margin: 0 0 6px; font-size: 14px;"><strong>From:</strong> ${safeName} (${safeEmail})</p>
              <hr style="border: 0; border-top: 1px solid #D8D2C5; margin: 16px 0;" />
              <div style="font-size: 15px; line-height: 1.65; color: #1C1B18;">${safeMessage}</div>
            </div>
          `,
        }),
      });

      if (!resendRes.ok) {
        res.status(502).json({
          ok: false,
          error: 'Could not deliver your message via the email provider. Please try again later.',
        });
        return;
      }

      if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 4000);
        fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            source: 'amanuel-digital-passport',
            name,
            email,
            subject,
            receivedAt: new Date().toISOString(),
          }),
          signal: controller.signal,
        })
          .catch(() => {
            // Optional webhook failure should not fail the primary email delivery
          })
          .finally(() => clearTimeout(timeout));
      }

      res.status(200).json({
        ok: true,
        message: 'Message delivered. Thank you for reaching out to Amanuel.',
      });
    } catch {
      res.status(502).json({
        ok: false,
        error: 'Network error while sending your message. Please try again shortly.',
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Digital Passport server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
