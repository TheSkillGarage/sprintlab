import { useState, type FormEvent } from 'react';

type ContactFormValues = {
  name: string;
  companyName: string;
  phoneNumber: string;
  email: string;
  projectDetails: string;
};

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  companyName: '',
  phoneNumber: '',
  email: '',
  projectDetails: '',
};

const CONTACT_EMAIL = 'enquiries@sprintlabdigital.com';

const FIELD_CLASSES =
  'w-full rounded-xl border border-transparent bg-[#3A3A3A] px-4 py-3 text-white placeholder:text-white/40 transition focus:border-[#8A38F5] focus:outline-none focus:ring-2 focus:ring-[#8A38F5]/30';

function Field({
  id,
  label,
  children,
}: {
  id: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm font-semibold text-white">
        {label}
      </label>
      {children}
    </div>
  );
}

export function Contact() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted'>('idle');

  function updateField<K extends keyof ContactFormValues>(
    key: K,
    value: ContactFormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus('submitting');

    const subject = `New project enquiry from ${values.name || 'website visitor'}`;
    const body = [
      `Name: ${values.name}`,
      `Company: ${values.companyName}`,
      `Phone: ${values.phoneNumber}`,
      `Email: ${values.email}`,
      '',
      'Project details:',
      values.projectDetails,
    ].join('\n');
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoUrl;

    window.setTimeout(() => {
      setStatus('submitted');
    }, 400);
  }

  return (
    <>
      <section
        className="bg-[#F5F5FD] px-4 pb-16 pt-16 text-center sm:px-6 sm:py-20 lg:px-[70px] lg:pb-[64px] lg:pt-[88px]"
        id="contact-hero"
      >
        <h1 className="mx-auto max-w-[1100px] text-[clamp(2.5rem,6.5vw,88px)] font-bold leading-[1.2] text-[#442C86]">
          Ready to start
          <br />a{' '}
          <span className="relative isolate inline-block">
            <span className="relative z-10">project?</span>
            <svg
              className="pointer-events-none absolute -bottom-[0.04em] -left-[4%] h-[0.34em] w-[108%]"
              viewBox="0 0 510 54"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 44Q255 -22 500 44"
                stroke="#FF9B78"
                strokeWidth="15"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>
        <p className="mx-auto mt-10 max-w-[920px] text-base leading-[1.4] text-[#442C86] sm:text-xl lg:mt-[36px] lg:text-[22px]">
          Whether you have a question, want to tell us about your project, or are
          interested in working together, we&apos;ll be happy to hear from you!
        </p>
      </section>

      {/* Form section */}
      <section className="bg-black px-6 py-12 sm:px-10 sm:py-16 md:px-[70px]">
        <div className="mx-auto w-full max-w-[1060px]">
          <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
            We would love to hear from you.
          </h2>

          <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-6 sm:mt-12">
            <div className="grid gap-6 sm:grid-cols-2">
              <Field id="contact-name" label="Name">
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={values.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className={FIELD_CLASSES}
                />
              </Field>

              <Field id="contact-company" label="Company Name">
                <input
                  id="contact-company"
                  name="companyName"
                  type="text"
                  autoComplete="organization"
                  value={values.companyName}
                  onChange={(e) => updateField('companyName', e.target.value)}
                  className={FIELD_CLASSES}
                />
              </Field>

              <Field id="contact-phone" label="Phone Number">
                <input
                  id="contact-phone"
                  name="phoneNumber"
                  type="tel"
                  autoComplete="tel"
                  value={values.phoneNumber}
                  onChange={(e) => updateField('phoneNumber', e.target.value)}
                  className={FIELD_CLASSES}
                />
              </Field>

              <Field id="contact-email" label="Email">
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={values.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  className={FIELD_CLASSES}
                />
              </Field>
            </div>

            <Field
              id="contact-details"
              label="Tell us about the project (Scope, Timeline, Budget)"
            >
              <textarea
                id="contact-details"
                name="projectDetails"
                rows={6}
                value={values.projectDetails}
                onChange={(e) => updateField('projectDetails', e.target.value)}
                className={`${FIELD_CLASSES} resize-none`}
              />
            </Field>

            <p className="text-sm text-white/70">
              Read our{' '}
              <a
                href="/privacy-policy"
                className="underline underline-offset-4 hover:text-white"
              >
                Privacy Policy
              </a>{' '}
              for information about your personal data.
            </p>

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full border border-white px-6 py-4 text-base font-bold text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-60"
            >
              {status === 'submitted' ? (
                'Thanks — we\u2019ll be in touch'
              ) : (
                <>
                  {status === 'submitting' ? 'Sending' : 'Submit'}
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M7 17L17 7M17 7H8M17 7v9"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </>
              )}
            </button>

            {status === 'submitted' && (
              <p role="status" className="text-sm text-white/70">
                Thanks for reaching out! A member of the team will get back to you
                shortly.
              </p>
            )}
          </form>
        </div>
      </section>
    </>
  );
}
