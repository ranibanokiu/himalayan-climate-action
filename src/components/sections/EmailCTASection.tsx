import { type FormEvent, useState } from 'react';
import { Mail, Lock, Info, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../motion/MotionPrimitives';

export function EmailCTASection() {
  const [email, setEmail] = useState('');
  const [submittedPreview, setSubmittedPreview] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMessage('Please enter a valid email address to preview the form validation.');
      setSubmittedPreview(false);
      return;
    }

    setErrorMessage('');
    setSubmittedPreview(true);
  };

  return (
    <section
      id="stay-informed"
      aria-labelledby="email-cta-heading"
      className="relative scroll-mt-20 bg-gradient-to-b from-[#071D2B] to-[#04121B] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <Reveal>
          <div className="glacier-glass rounded-3xl p-8 text-center sm:p-12">
            <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-[#A8DADC]/30 bg-[#164B60]/50 text-[#A8DADC]">
              <Mail className="h-6 w-6" aria-hidden="true" />
            </span>

            <h2
              id="email-cta-heading"
              className="mt-6 font-serif text-3xl font-semibold tracking-tight text-[#F7FAFC] sm:text-4xl"
            >
              STAY INFORMED. STAY INVOLVED.
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#F7FAFC]/78 sm:text-base">
              Receive verified glacier research digests, Gilgit-Baltistan GLOF preparedness updates,
              and practical climate action guides once our newsletter service is connected.
            </p>

            <form
              onSubmit={handleSubmit}
              noValidate
              className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errorMessage) setErrorMessage('');
                  if (submittedPreview) setSubmittedPreview(false);
                }}
                placeholder="you@example.org"
                autoComplete="email"
                className="w-full flex-1 rounded-full border border-[#A8DADC]/30 bg-[#071D2B]/85 px-5 py-3.5 text-sm text-[#F7FAFC] placeholder:text-[#F7FAFC]/45 focus:border-[#A8DADC] focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#A8DADC] px-7 py-3.5 text-sm font-semibold text-[#071D2B] transition-colors hover:bg-[#c5e8ea]"
              >
                Preview Signup
              </button>
            </form>

            {errorMessage && (
              <p role="alert" className="mt-3 text-xs font-medium text-[#E89B43]">
                {errorMessage}
              </p>
            )}

            {submittedPreview && (
              <div
                role="status"
                className="mx-auto mt-5 flex max-w-lg items-start gap-3 rounded-2xl border border-[#7CC49E]/40 bg-[#315C45]/25 p-4 text-left text-xs leading-relaxed text-[#F7FAFC]/90"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#7CC49E]"
                  aria-hidden="true"
                />
                <p>
                  <strong>Frontend Preview Only:</strong> Your email format is valid, but{' '}
                  <strong>no address was transmitted or stored</strong>. Connect a backend mailing
                  endpoint (such as Mailchimp, ConvertKit, or a custom API) to enable live
                  subscriptions.
                </p>
              </div>
            )}

            <div className="mx-auto mt-6 flex max-w-xl flex-col items-center justify-center gap-2 text-xs text-[#F7FAFC]/62 sm:flex-row sm:gap-5">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5 text-[#A8DADC]" aria-hidden="true" />
                Privacy-first: zero spam, never sold.
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Info className="h-3.5 w-3.5 text-[#E89B43]" aria-hidden="true" />
                Static frontend preview — backend integration required for live delivery.
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
