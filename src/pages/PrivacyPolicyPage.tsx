import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';

const sections = [
  { id: 'introduction', title: '1. Introduction' },
  { id: 'information-we-collect', title: '2. Information We Collect' },
  { id: 'how-we-use-your-information', title: '3. How We Use Your Information' },
  { id: 'sharing-your-information', title: '4. Sharing Your Information' },
  { id: 'policy-changes', title: '5. Changes to This Privacy Policy' },
  { id: 'contact-us', title: '6. Contact Us' },
];

const personalData =
  'Lorem ipsum dolor sit amet consectetur. Semper sed morbi dictum eget malesuada eros elementum condimentum imperdiet. Mauris nunc fermentum ac diam leo at elementum sit adipiscing. Nisi egestas sagittis placerat phasellus. Fringilla luctus elit vitae integer lectus sit. In amet ultricies mauris ultrices. Sed morbi ut morbi tincidunt eu posuere ac. Mi nunc magna pharetra quis cursus vitae sed. Etiam vivamus malesuada volutpat nam lectus id gravida ac. Mus quis urna cras diam neque urna etiam cras venenatis.';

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
          <h1 id="privacy-title">Privacy Policy</h1>
          <p>
            Last updated: <time dateTime="2026-07-18">18 July, 2026</time>
          </p>
        </div>
      </section>

      <div className="privacy-content">
        <nav className="privacy-toc" aria-label="Privacy policy sections">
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
            Privacy policy section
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
            <h2 id="introduction-heading">1. Introduction</h2>
            <p>{personalData}</p>
          </section>
          <section id="information-we-collect" aria-labelledby="information-heading">
            <h2 id="information-heading">2. Information We Collect</h2>
            <h3>2.1. Personal Data</h3>
            <p>{personalData}</p>
            <h3>2.1. Non-Personal Data</h3>
            <p>
              Lorem amet lacus sollicitudin vel scelerisque non. Rhoncus lectus gravida id
              gravida. Sed porttitor nulla aliquam eros morbi ac risus enim. Tincidunt
              pellentesque justo facilisis convallis eu quis tellus porttitor. Faucibus
              enim tristique maecenas aliquam facilisis. Nulla lectus amet imperdiet in
              amet sagittis. Rhoncus ut facilisis lectus vitae arcu. Aliquet adipiscing
              praesent et viverra proin diam. Massa suspendisse ut egestas sit nisl
              ullamcorper.
              <br />
              Turpis auctor porta mi elit leo vel. Aliquet platea adipiscing volutpat
              quam. Sem gravida duis aliquet etiam. Tincidunt porta in malesuada consequat
              a mi. Urna enim venenatis id aliquam.
            </p>
          </section>
          <section id="how-we-use-your-information" aria-labelledby="use-heading">
            <h2 id="use-heading">3. How We Use Your Information</h2>
            <h3>3.1. Personal Data</h3>
            <p>{personalData}</p>
          </section>
          {/* Draft wording: confirm sharing practices and notification procedures before publication. */}
          <section id="sharing-your-information" aria-labelledby="sharing-heading">
            <h2 id="sharing-heading">4. Sharing Your Information</h2>
            <p>
              We may share personal information with service providers who help us operate
              our website, manage communications, and respond to enquiries or
              applications. This may include providers of hosting, email, and IT services.
              We limit the information shared to what is needed for the relevant purpose
              and require providers to protect it and use it only to provide services on
              our behalf.
            </p>
            <p className="mt-6!">
              If we propose to share your application or professional profile with a
              client for a potential engagement, we will explain the purpose and obtain
              your consent before doing so. We may also disclose information where
              required or permitted by applicable law, including in response to a valid
              legal request. For other disclosures that require consent, we will seek that
              consent before sharing your information.
            </p>
          </section>
          <section id="policy-changes" aria-labelledby="changes-heading">
            <h2 id="changes-heading">5. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy to reflect changes to our services,
              information-handling practices, or applicable requirements. We will post the
              revised policy on this page and update the “Last updated” date above.
            </p>
            <p className="mt-6!">
              Where a change materially affects how we use or share your personal
              information, we will provide appropriate notice before it takes effect and
              obtain any consent required by applicable law. Please review this page
              periodically. If you have questions about a change, contact us using the
              details below.
            </p>
          </section>
          <section id="contact-us" aria-labelledby="contact-heading">
            <h2 id="contact-heading">6. Contact Us</h2>
            <p>
              If you have questions or concerns about this Privacy Policy or how your
              personal information is handled, please contact SprintLab Digital. You can
              also contact us to request access to or correction of your personal
              information, or to ask about withdrawing consent, subject to applicable
              legal requirements.
            </p>
            <address className="mt-6 not-italic">
              SprintLab Digital
              <br />
              174 Darlingside Drive
              <br />
              Toronto, Ontario M1E 3P6
              <br />
              Canada
              <br />
              Email:{' '}
              <a
                className="underline underline-offset-4 break-words"
                href="mailto:enquiries@sprintlabdigital.com"
              >
                enquiries@sprintlabdigital.com
              </a>
              <br />
              Phone:{' '}
              <a className="underline underline-offset-4" href="tel:+14373450501">
                +1 (437) 345-0501
              </a>
            </address>
          </section>
        </div>
      </div>
    </main>
  );
}
