import { useMemo, useState, type FormEvent } from 'react';
import { Check, Copy, Info } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ValidationAlert } from '../components/CalculatorInput';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [validatedDraft, setValidatedDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const breadcrumbs = useMemo(
    () => [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
    []
  );

  useSEO({
    title: 'Contact RajFitBox — Feedback & Tool Suggestions',
    description:
      'Compose feedback, report a calculator issue, or suggest a new fitness utility for RajFitBox.',
    path: '/contact',
    breadcrumbs,
  });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailTrim = email.trim();
    if (!emailTrim || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrim)) {
      next.email = 'Please enter a valid email address.';
    }
    if (subject.trim().length < 3) {
      next.subject = 'Please enter a brief subject (at least 3 characters).';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setValidatedDraft(null);
    setCopied(false);

    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setFormError('Please review the highlighted fields before continuing.');
      return;
    }

    const formatted = [
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Subject: ${subject.trim()}`,
      '',
      message.trim(),
    ].join('\n');

    setValidatedDraft(formatted);
  };

  const handleCopyDraft = async () => {
    if (!validatedDraft) return;
    try {
      await navigator.clipboard.writeText(validatedDraft);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setErrors({});
    setFormError(null);
    setValidatedDraft(null);
    setCopied(false);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact' }]} />

      <header className="max-w-2xl">
        <p className="text-xs font-semibold text-[#16834A] dark:text-[#36B879]">
          Feedback &amp; Tool Inquiries
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#202B25] dark:text-[#ECF5F0]">
          Contact RajFitBox
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
          Have a suggestion for a new fitness calculator or spotted a calculation issue? Compose and
          validate your inquiry below.
        </p>
      </header>

      <div className="mt-8 rounded-3xl border border-[#E4EDE6] bg-white p-6 sm:p-8 dark:border-[#22352A] dark:bg-[#101914]">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
              >
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                aria-invalid={Boolean(errors.name)}
                className="h-11 w-full rounded-xl border border-[#E4EDE6] bg-white px-3.5 text-sm text-[#202B25] placeholder-[#94A399] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:focus:border-[#36B879]"
              />
              {errors.name && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400">{errors.name}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
              >
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                className="h-11 w-full rounded-xl border border-[#E4EDE6] bg-white px-3.5 text-sm text-[#202B25] placeholder-[#94A399] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:focus:border-[#36B879]"
              />
              {errors.email && (
                <p className="text-xs font-medium text-red-600 dark:text-red-400">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-subject"
              className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
            >
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Tool suggestion, bug report, or general question"
              aria-invalid={Boolean(errors.subject)}
              className="h-11 w-full rounded-xl border border-[#E4EDE6] bg-white px-3.5 text-sm text-[#202B25] placeholder-[#94A399] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:focus:border-[#36B879]"
            />
            {errors.subject && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">{errors.subject}</p>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="block text-sm font-semibold text-[#202B25] dark:text-[#ECF5F0]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              aria-invalid={Boolean(errors.message)}
              className="w-full rounded-xl border border-[#E4EDE6] bg-white p-3.5 text-sm text-[#202B25] placeholder-[#94A399] focus:border-[#16834A] focus:outline-none dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] dark:focus:border-[#36B879]"
            />
            {errors.message && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">{errors.message}</p>
            )}
          </div>

          <ValidationAlert message={formError} />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#16834A] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#126B3C] dark:bg-[#1D9A58] transition-colors cursor-pointer"
            >
              Validate &amp; Prepare Message
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-[#E4EDE6] bg-white px-5 py-2.5 text-sm font-semibold text-[#202B25] hover:border-[#36B879] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] transition-colors cursor-pointer"
            >
              Clear Form
            </button>
          </div>
        </form>

        {/* Honest static-site delivery notice after validation */}
        {validatedDraft && (
          <div
            role="status"
            aria-live="polite"
            className="mt-7 rounded-2xl border border-[#CBE3D2] bg-[#F3FAF5] p-5 dark:border-[#22352A] dark:bg-[#121C16]"
          >
            <div className="flex items-start gap-3">
              <Info
                className="mt-0.5 h-5 w-5 shrink-0 text-[#16834A] dark:text-[#36B879]"
                aria-hidden="true"
              />
              <div className="space-y-2 text-sm text-[#202B25] dark:text-[#ECF5F0]">
                <p className="font-bold">
                  Message validated — not yet transmitted (no backend mail server connected)
                </p>
                <p className="text-[#68776D] dark:text-[#9CB0A4]">
                  Because RajFitBox operates as a static, privacy-first browser platform without a
                  configured server-side email endpoint, this form does not send emails
                  automatically. You can copy your formatted inquiry below to send through your
                  preferred official RajToolBox Network contact channel once published.
                </p>
                <pre className="mt-3 overflow-x-auto rounded-xl border border-[#DCECE1] bg-white p-3.5 font-sans text-xs leading-relaxed text-[#202B25] dark:border-[#22352A] dark:bg-[#0D1510] dark:text-[#ECF5F0] whitespace-pre-wrap">
                  {validatedDraft}
                </pre>
                <button
                  type="button"
                  onClick={handleCopyDraft}
                  className="mt-2 inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#16834A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#126B3C] cursor-pointer"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? 'Formatted Message Copied' : 'Copy Formatted Message'}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <p className="mt-6 text-xs leading-relaxed text-[#68776D] dark:text-[#9CB0A4]">
        Please note: RajFitBox cannot provide personalized medical advice, clinical diagnosis, or
        individual dietary prescriptions. For health concerns, consult a qualified healthcare
        professional.
      </p>
    </div>
  );
}
