import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

const sections = [
  { id: 'introduction', title: '1. Introduction and Scope' },
  { id: 'accountability', title: '2. Who We Are and Accountability' },
  { id: 'information-we-collect', title: '3. Personal Information We Collect' },
  { id: 'how-we-use-your-information', title: '4. How We Use Personal Information' },
  { id: 'consent', title: '5. Consent' },
  { id: 'cookies', title: '6. Cookies and Similar Technologies' },
  { id: 'sharing-your-information', title: '7. How We Share Personal Information' },
  { id: 'where-stored', title: '8. Where Your Information Is Stored' },
  { id: 'retention', title: '9. How Long We Keep Information' },
  { id: 'security', title: '10. How We Protect Your Information' },
  { id: 'your-rights', title: '11. Your Rights' },
  { id: 'other-information', title: '12. Other Important Information' },
  { id: 'contact-us', title: '13. Contact Us and Complaints' },
];

const tableWrap = 'mt-6 overflow-x-auto';
const tableClass =
  'w-full border-collapse text-left align-top text-base leading-[1.5] md:text-lg';
const thClass =
  'border border-[#eee] bg-[#f7f6fa] px-4 py-3 align-top font-semibold text-[#363636]';
const tdClass = 'border border-[#eee] px-4 py-3 align-top';
const listClass = 'mt-4 list-disc space-y-2 pl-6 marker:text-[#363636]';

function PolicyTable({ columns, rows }: { columns: string[]; rows: ReactNode[][] }) {
  return (
    <div className={tableWrap}>
      <table className={`${tableClass} ${columns.length > 2 ? 'min-w-[640px]' : ''}`}>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column} className={thClass} scope="col">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex} className={tdClass}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function PrivacyPolicyPage() {
  const [activeSection, setActiveSection] = useState(sections[0].id);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    function updateActiveSection() {
      // Track the rendered content, including newly added policy sections.
      const elements = Array.from(
        bodyRef.current?.querySelectorAll<HTMLElement>('section[id]') ?? [],
      );
      if (!elements.length) return;

      // Switch as the next section reaches the reading area, rather than waiting
      // for its heading to reach the very top of the screen.
      const readingLine = window.innerHeight * 0.35;
      const current = [...elements]
        .reverse()
        .find((element) => element.getBoundingClientRect().top <= readingLine);
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      setActiveSection(
        (atBottom ? elements[elements.length - 1] : (current ?? elements[0])).id,
      );
    }

    function scheduleUpdate() {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(updateActiveSection);
    }

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
    };
  }, []);

  return (
    <main className="privacy-page">
      <section className="privacy-hero" aria-labelledby="privacy-title">
        <div>
          <h1 id="privacy-title">SprintLab Digital Privacy Notice</h1>
          <p>
            Last updated: <time dateTime="2026-11-04">4th November 2026</time>
          </p>
        </div>
      </section>

      <div className="privacy-content">
        <nav className="privacy-toc" aria-label="Privacy notice sections">
          <ol>
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  aria-current={activeSection === section.id ? 'location' : undefined}
                >
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="privacy-mobile-nav">
          <label className="sr-only" htmlFor="privacy-section">
            Privacy notice section
          </label>
          <select
            id="privacy-section"
            value={activeSection}
            onChange={(event) => {
              const id = event.target.value;
              setActiveSection(id);
              window.location.hash = id;
            }}
          >
            {sections.map((section) => (
              <option key={section.id} value={section.id}>
                {section.title}
              </option>
            ))}
          </select>
          <ChevronDown size={16} aria-hidden="true" />
        </div>

        <div className="privacy-body" ref={bodyRef}>
          <section id="introduction" aria-labelledby="introduction-heading">
            <h2 id="introduction-heading">1. Introduction and Scope</h2>
            <p>
              SprintLab Digital Agency Ltd. (alias SprintLabDigital, referred to herein as
              “SprintLabDigital”, “we”, “us”, or “our”) respects your privacy and is
              committed to protecting the personal information entrusted to us.
            </p>
            <p className="mt-4!">
              This Privacy Notice explains how we collect, use, disclose and protect
              personal information when you visit sprintlabdigital.com (the “Website”),
              contact us, subscribe to our communications, or otherwise interact with us.
            </p>
            <p className="mt-4!">
              This Notice does not cover personal information we process on behalf of our
              clients during a client engagement. That information is handled under the
              terms of our agreement with each client, and the client remains responsible
              for it.
            </p>
          </section>

          <section id="accountability" aria-labelledby="accountability-heading">
            <h2 id="accountability-heading">2. Who We Are and Accountability</h2>
            <p>
              SprintLab Digital is a technology consultancy based in Toronto, Ontario,
              Canada. We are responsible for the personal information under our control.
            </p>
            <p className="mt-4!">
              Our Privacy Officer is accountable for our compliance with this Notice and
              applicable privacy laws, and can be reached at:
            </p>
            <ul className={listClass}>
              <li>
                Email:{' '}
                <a
                  className="underline underline-offset-4 break-words"
                  href="mailto:enquiries@sprintlabdigital.com"
                >
                  enquiries@sprintlabdigital.com
                </a>{' '}
                (please include “Privacy” in the subject line)
              </li>
              <li>
                Phone:{' '}
                <a className="underline underline-offset-4" href="tel:+14373450501">
                  +1 437 345 0501
                </a>
              </li>
              <li>
                Mailing address: Attention: Privacy Officer, 174 Darlingside Drive,
                Toronto, Ontario M1E 3P6, Canada
              </li>
            </ul>
          </section>

          <section id="information-we-collect" aria-labelledby="information-heading">
            <h2 id="information-heading">3. Personal Information We Collect</h2>
            <p>
              We collect only the personal information we need for the purposes described
              in this Notice.
            </p>
            <PolicyTable
              columns={['Category', 'Examples', 'How we collect it']}
              rows={[
                [
                  'Contact and business details',
                  'Name, company, job title, email address, phone number',
                  'Contact form, email, meetings, events',
                ],
                [
                  'Project information',
                  'Project scope, timeline, budget and any details you choose to share',
                  'Contact form, discovery calls, correspondence',
                ],
                [
                  'Communication preferences',
                  'Newsletter subscriptions, marketing consent and opt-out records',
                  'Sign-up forms, unsubscribe requests',
                ],
                [
                  'Talent network information',
                  'Resume, work history, references, availability',
                  'Directly from consultants in our talent network, outside the Website',
                ],
                [
                  'Technical and usage data',
                  'IP address, browser and device type, pages viewed, referring site, approximate location',
                  'Cookies and analytics tools (see Cookies and Similar Technologies)',
                ],
                [
                  'Information from third parties',
                  'Professional profile details, referrals',
                  'Public professional networks, referral partners, event organizers',
                ],
              ]}
            />
            <p className="mt-6!">
              Please do not send us sensitive personal information, such as health or
              financial details, through the Website or our contact form.
            </p>
          </section>

          <section id="how-we-use-your-information" aria-labelledby="use-heading">
            <h2 id="use-heading">4. How We Use Personal Information</h2>
            <p>We use personal information to:</p>
            <ul className={listClass}>
              <li>Respond to your enquiries and project requests</li>
              <li>
                Prepare proposals, deliver our services and manage our client
                relationships
              </li>
              <li>
                Match consultants in our talent network to client staffing engagements
              </li>
              <li>
                Send newsletters, insights and event invitations, where you have consented
              </li>
              <li>
                Operate, secure and improve the Website and understand how visitors use it
              </li>
              <li>Meet our legal, regulatory, accounting and contractual obligations</li>
              <li>Protect our rights and prevent fraud or misuse</li>
            </ul>
            <p className="mt-4!">
              We will not use your personal information for a new purpose without first
              identifying that purpose and, where required, obtaining your consent.
            </p>
          </section>

          <section id="consent" aria-labelledby="consent-heading">
            <h2 id="consent-heading">5. Consent</h2>
            <p>
              We collect, use and disclose personal information with your consent, except
              where the law permits or requires otherwise. Depending on the sensitivity of
              the information, consent may be express (for example, ticking a box) or
              implied (for example, sending us an enquiry and expecting a reply).
            </p>
            <p className="mt-4!">
              <strong className="text-[#363636]">Marketing communications.</strong> We
              send commercial electronic messages, such as newsletters and event
              invitations, only with your consent or where CASL otherwise permits. Every
              message identifies us and includes a working unsubscribe link. We process
              unsubscribe requests within 10 business days.
            </p>
            <p className="mt-4!">
              <strong className="text-[#363636]">Withdrawing consent.</strong> You may
              withdraw your consent at any time, subject to legal or contractual
              restrictions and reasonable notice, by contacting our Privacy Officer. We
              will explain the likely consequences of withdrawing, such as no longer being
              able to respond to a project request.
            </p>
          </section>

          <section id="cookies" aria-labelledby="cookies-heading">
            <h2 id="cookies-heading">6. Cookies and Similar Technologies</h2>
            <p>
              The Website uses cookies and similar technologies to function properly,
              remember your preferences and understand how visitors use our pages.
            </p>
            <PolicyTable
              columns={['Type', 'Purpose', 'Can you turn it off?']}
              rows={[
                [
                  'Strictly necessary',
                  'Core site functions, security and form submission',
                  'No, the Website needs these to work',
                ],
                ['Analytics', 'Measure traffic and page performance in aggregate', 'Yes'],
                ['Marketing', 'Measure campaign effectiveness.', 'Yes'],
              ]}
            />
            <p className="mt-6!">
              Non-essential cookies are used only with your consent, which you can give or
              change at any time through our cookie banner or your browser settings.
              Blocking some cookies may affect how the Website works.
            </p>
          </section>

          <section id="sharing-your-information" aria-labelledby="sharing-heading">
            <h2 id="sharing-heading">7. How We Share Personal Information</h2>
            <p>
              We do not sell or rent personal information. We share it only as described
              below.
            </p>
            <ul className={listClass}>
              <li>
                <strong className="text-[#363636]">Service providers:</strong> trusted
                vendors that help us operate, such as website hosting, email, customer
                relationship management and analytics tools. They may use the information
                only to provide services to us, under written agreements that require
                appropriate protection.
              </li>
              <li>
                <strong className="text-[#363636]">Clients:</strong> with your knowledge,
                when we propose you for a staffing engagement or project role.
              </li>
              <li>
                <strong className="text-[#363636]">Professional advisors:</strong> our
                lawyers, accountants and auditors, under a duty of confidentiality.
              </li>
              <li>
                <strong className="text-[#363636]">Business transactions:</strong> a
                prospective or actual buyer or partner, if we are involved in a merger,
                acquisition or sale of assets, subject to confidentiality obligations.
              </li>
              <li>
                <strong className="text-[#363636]">Legal requirements:</strong> law
                enforcement, regulators or courts, where required or permitted by law, or
                to protect our rights, property or safety.
              </li>
            </ul>
          </section>

          <section id="where-stored" aria-labelledby="stored-heading">
            <h2 id="stored-heading">8. Where Your Information Is Stored</h2>
            <p>
              We store personal information in Canada and the United States, and some of
              our service providers may process it in other countries. When information is
              transferred outside Canada, or outside Quebec, it may be accessible to the
              courts, law enforcement and national security authorities of that
              jurisdiction.
            </p>
            <p className="mt-4!">
              In all cases, we use contractual and other measures to protect personal
              information that is transferred.
            </p>
          </section>

          <section id="retention" aria-labelledby="retention-heading">
            <h2 id="retention-heading">9. How Long We Keep Information</h2>
            <p>
              We keep personal information only as long as needed for the purposes
              described in this Notice, or as required by law.
            </p>
            <PolicyTable
              columns={['Information', 'Retention period']}
              rows={[
                [
                  'Enquiries that do not lead to an engagement',
                  '2 years after last contact',
                ],
                [
                  'Client and contract records',
                  '7 years after the engagement ends, for legal and tax purposes',
                ],
                [
                  'Talent network profiles',
                  '2 years after last contact, unless you ask us to delete them sooner',
                ],
                [
                  'Marketing records',
                  'Until you unsubscribe, then a record of your opt-out is kept',
                ],
              ]}
            />
            <p className="mt-6!">
              When information is no longer needed, we securely destroy or anonymize it.
            </p>
          </section>

          <section id="security" aria-labelledby="security-heading">
            <h2 id="security-heading">10. How We Protect Your Information</h2>
            <p>
              We protect personal information with safeguards suited to its sensitivity,
              including:
            </p>
            <ul className={listClass}>
              <li>
                <strong className="text-[#363636]">Organizational:</strong> access limited
                to staff who need it, confidentiality obligations and privacy training
              </li>
              <li>
                <strong className="text-[#363636]">Technical:</strong> encryption in
                transit, access controls, multi-factor authentication and monitoring
              </li>
              <li>
                <strong className="text-[#363636]">Physical:</strong> secured premises and
                devices
              </li>
            </ul>
            <p className="mt-4!">
              No method of transmission or storage is completely secure. If a privacy
              breach creates a real risk of significant harm, we will notify affected
              individuals and the relevant privacy regulators as required by law, and keep
              a record of every breach.
            </p>
          </section>

          <section id="your-rights" aria-labelledby="rights-heading">
            <h2 id="rights-heading">11. Your Rights</h2>
            <p>Subject to applicable law, you have the right to:</p>
            <ul className={listClass}>
              <li>
                Access the personal information we hold about you and learn how it has
                been used and disclosed
              </li>
              <li>Correct information that is inaccurate or incomplete</li>
              <li>
                Withdraw consent to our collection, use or disclosure of your information
              </li>
              <li>Request deletion of information we no longer need</li>
            </ul>
            <p className="mt-4!">
              If you live in Quebec, you also have the right to receive your information
              in a structured, commonly used technological format, and to ask us to stop
              disseminating your information or de-index any link to your name.
            </p>
            <p className="mt-4!">
              To make a request, contact our Privacy Officer (see Contact Us and
              Complaints). We may need to verify your identity first. We respond within 30
              days and will explain if we cannot fulfil a request, for example where the
              law requires us to keep the information.
            </p>
          </section>

          <section id="other-information" aria-labelledby="other-heading">
            <h2 id="other-heading">12. Other Important Information</h2>
            <p>
              <strong className="text-[#363636]">Children.</strong> The Website and our
              services are intended for businesses and professionals. We do not knowingly
              collect personal information from anyone under 18.
            </p>
            <p className="mt-4!">
              <strong className="text-[#363636]">Third-party links.</strong> The Website
              may link to other websites, such as our clients&apos; products or social
              media pages. We are not responsible for their privacy practices, and we
              encourage you to read their privacy notices.
            </p>
            <p className="mt-4!">
              <strong className="text-[#363636]">Changes to this Notice.</strong> We may
              update this Notice from time to time. The “Last updated” date at the top
              shows when it was last changed. Where changes are significant, we will post
              a prominent notice on the Website.
            </p>
          </section>

          <section id="contact-us" aria-labelledby="contact-heading">
            <h2 id="contact-heading">13. Contact Us and Complaints</h2>
            <p>
              If you have a question, request or concern about this Notice or how we
              handle your personal information, please contact our Privacy Officer at{' '}
              <a
                className="underline underline-offset-4 break-words"
                href="mailto:enquiries@sprintlabdigital.com"
              >
                enquiries@sprintlabdigital.com
              </a>{' '}
              or{' '}
              <a className="underline underline-offset-4" href="tel:+14373450501">
                +1 437 345 0501
              </a>
              . We will investigate every complaint and respond promptly.
            </p>
            <p className="mt-4!">
              If you are not satisfied with our response, you may contact:
            </p>
            <ul className={listClass}>
              <li>The Office of the Privacy Commissioner of Canada</li>
              <li>
                If you live in Quebec, the Commission d&apos;accès à l&apos;information du
                Québec
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
