import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, CheckCircle2, AlertCircle, Send } from 'lucide-react';
import { IDENTITY_DATA } from '../../data/passportData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // hidden anti-spam honeypot
}

const INITIAL_FORM: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [serviceConfigured, setServiceConfigured] = useState<boolean | null>(null);
  const startedAtRef = useRef<number>(Date.now());

  useEffect(() => {
    startedAtRef.current = Date.now();
    let cancelled = false;

    fetch('/api/contact/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { configured?: boolean } | null) => {
        if (!cancelled && data && typeof data.configured === 'boolean') {
          setServiceConfigured(data.configured);
        }
      })
      .catch(() => {
        // Ignore status probe error; submit endpoint will return an explicit response
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errorMessage) setErrorMessage(null);
  };

  const validateClientSide = (): string | null => {
    if (form.name.trim().length < 2) {
      return 'Please enter your name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 2) {
      return 'Please enter a brief subject.';
    }
    if (form.message.trim().length < 10) {
      return 'Please write a message of at least 10 characters.';
    }
    return null;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const validationError = validateClientSide();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
          startedAt: startedAtRef.current,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setErrorMessage(
          payload.error || 'Unable to send your message right now. Please try again later.',
        );
        return;
      }

      setSuccessMessage(
        payload.message || 'Your message has been delivered. Thank you for reaching out.',
      );
      setForm(INITIAL_FORM);
      startedAtRef.current = Date.now();
    } catch {
      setErrorMessage('Network error while sending your message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[580px] lg:min-h-[620px]">
      {/* LEFT PAGE: Correspondence Info & Bold Display Callout inspired by reference Page 06 */}
      <section
        aria-label="Contact information and GitHub link"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-10 spine-left-shadow" />

        <div>
          <div className="flex items-center gap-3 text-[11px] font-mono tracking-[0.14em] text-[#5A564D]">
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded bg-[#1C1B18] text-[#F5F1E8] font-semibold">
              Nº 06
            </span>
            <span>CONTACT</span>
          </div>

          <h2 className="mt-7 text-3xl sm:text-[38px] font-extrabold tracking-tight leading-[1.06] text-[#C83E4D] text-balance">
            LET&apos;S CONNECT &amp; BUILD TOGETHER.
          </h2>

          <p className="mt-4 text-sm sm:text-[15px] text-[#3B3832] leading-relaxed max-w-md">
            Interested in software collaboration, student projects, AI learning exchanges, or
            general inquiries? Send a message using the form or connect on GitHub.
          </p>

          {/* Verified contact channels only — no invented email or social links */}
          <dl className="mt-7 divide-y divide-[#1C1B18]/12 border-y border-[#1C1B18]/12">
            <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <dt className="text-xs font-mono text-[#5A564D]">GitHub Profile</dt>
              <dd>
                <a
                  href={IDENTITY_DATA.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-[#283B89] hover:text-[#1C1B18] underline-offset-4 hover:underline"
                >
                  <span>github.com/{IDENTITY_DATA.githubUsername}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>
              </dd>
            </div>

            <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <dt className="text-xs font-mono text-[#5A564D]">Location</dt>
              <dd className="text-sm font-semibold text-[#1C1B18]">
                {IDENTITY_DATA.location} · Wolkite University
              </dd>
            </div>

            <div className="py-3.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
              <dt className="text-xs font-mono text-[#5A564D]">Direct Email</dt>
              <dd className="text-xs text-[#5A564D] sm:text-right max-w-[240px]">
                Shared directly upon reply via the contact form.
              </dd>
            </div>
          </dl>
        </div>

        {/* Original creative correspondence stamp (non-governmental) */}
        <div className="mt-8 flex items-end justify-between gap-4">
          <div
            aria-hidden="true"
            className="inline-block border-[1.5px] border-[#1C1B18]/80 rounded px-3.5 py-2 -rotate-3 select-none"
          >
            <p className="text-[9px] font-mono tracking-[0.16em] text-[#5A564D] text-center">
              DIGITAL CORRESPONDENCE
            </p>
            <p className="text-base font-extrabold tracking-[0.06em] text-[#1C1B18] text-center leading-tight">
              BIG-AMAN
            </p>
            <p className="text-[9px] font-mono tracking-[0.16em] text-[#5A564D] text-center">
              ETHIOPIA
            </p>
          </div>

          <p className="text-xs font-serif italic text-[#5A564D] text-right">
            Thank you for visiting my passport.
          </p>
        </div>
      </section>

      {/* RIGHT PAGE: Resend-Powered Contact Form */}
      <section
        aria-label="Send a message to Amanuel Bereket"
        className="relative passport-paper p-6 sm:p-8 lg:p-10 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#1C1B18]/12"
      >
        <div className="hidden lg:block pointer-events-none absolute inset-y-0 left-0 w-10 spine-right-shadow" />

        <div>
          <h3 className="font-serif text-2xl font-semibold tracking-tight text-[#1C1B18]">
            Send a message.
          </h3>
          <p className="mt-1 text-xs text-[#5A564D]">
            Delivered securely through the server-side Resend email route.
          </p>

          {serviceConfigured === false && (
            <div className="mt-4 p-3 rounded-lg bg-[#EAE4D7] border border-[#1C1B18]/14 text-xs text-[#3B3832] leading-relaxed">
              Server email delivery requires <code className="font-mono">RESEND_API_KEY</code> and{' '}
              <code className="font-mono">CONTACT_TO_EMAIL</code> in environment settings before
              messages can be delivered.
            </div>
          )}

          {successMessage ? (
            <div
              role="status"
              className="mt-6 p-5 rounded-xl border border-[#2B5E41]/30 bg-[#2B5E41]/8"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#2B5E41] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-[#1C1B18]">Message sent</p>
                  <p className="mt-1 text-sm text-[#3B3832] leading-relaxed">{successMessage}</p>
                  <button
                    type="button"
                    onClick={() => setSuccessMessage(null)}
                    className="mt-4 px-4 py-2 rounded-lg bg-[#1C1B18] text-[#F5F1E8] text-xs font-semibold hover:bg-[#283B89] transition-colors cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
              {/* Hidden anti-spam honeypot field */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#1C1B18] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F1] border border-[#1C1B18]/20 text-sm text-[#1C1B18] placeholder:text-[#5A564D]/70 focus:outline-none focus:border-[#283B89] focus:ring-2 focus:ring-[#283B89]/25 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#1C1B18] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F1] border border-[#1C1B18]/20 text-sm text-[#1C1B18] placeholder:text-[#5A564D]/70 focus:outline-none focus:border-[#283B89] focus:ring-2 focus:ring-[#283B89]/25 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-[#1C1B18] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  maxLength={150}
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project idea, collaboration, or hello"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F1] border border-[#1C1B18]/20 text-sm text-[#1C1B18] placeholder:text-[#5A564D]/70 focus:outline-none focus:border-[#283B89] focus:ring-2 focus:ring-[#283B89]/25 transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#1C1B18] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  maxLength={3000}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-[#FAF7F1] border border-[#1C1B18]/20 text-sm text-[#1C1B18] placeholder:text-[#5A564D]/70 focus:outline-none focus:border-[#283B89] focus:ring-2 focus:ring-[#283B89]/25 transition-colors resize-y min-h-[110px]"
                />
              </div>

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3 rounded-lg bg-[#C83E4D]/10 border border-[#C83E4D]/30 text-xs text-[#8E2330]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <div className="pt-1 flex items-center justify-between gap-4">
                <span className="text-[11px] font-mono tabular-nums text-[#5A564D]">
                  {form.message.length} / 3000
                </span>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#283B89] hover:bg-[#1E2E70] disabled:opacity-60 text-[#F6F2E9] text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#283B89] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F1E8]"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};
