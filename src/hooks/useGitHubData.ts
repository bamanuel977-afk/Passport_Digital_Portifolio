import { useCallback, useEffect, useState } from 'react';
import type { GitHubApiResponse } from '../data/passportData';

export interface UseGitHubDataResult {
  data: GitHubApiResponse | null;
  loading: boolean;
  error: string | null;
  rateLimited: boolean;
  refresh: () => void;
}

export function useGitHubData(): UseGitHubDataResult {
  const [data, setData] = useState<GitHubApiResponse | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [rateLimited, setRateLimited] = useState<boolean>(false);
  const [requestCount, setRequestCount] = useState<number>(0);

  const refresh = useCallback(() => {
    setRequestCount((count) => count + 1);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      setRateLimited(false);

      try {
        const response = await fetch('/api/github', {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });

        const payload = (await response.json().catch(() => ({}))) as Partial<GitHubApiResponse> & {
          error?: string;
        };

        if (!response.ok) {
          if (response.status === 429) {
            if (!cancelled) {
              setRateLimited(true);
              setError(
                payload.error ||
                  'GitHub API rate limit reached. Please wait a few minutes and retry.',
              );
            }
            return;
          }
          throw new Error(payload.error || 'Unable to load public GitHub data right now.');
        }

        if (!cancelled && payload.profile && Array.isArray(payload.repos)) {
          setData({
            profile: payload.profile,
            repos: payload.repos,
            cached: payload.cached,
            stale: payload.stale,
            fetchedAt: payload.fetchedAt,
          });
        }
      } catch (err) {
        if (cancelled) return;
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setError(
          err instanceof Error
            ? err.message
            : 'Unable to reach GitHub right now. You can open the profile directly.',
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [requestCount]);

  return { data, loading, error, rateLimited, refresh };
}
