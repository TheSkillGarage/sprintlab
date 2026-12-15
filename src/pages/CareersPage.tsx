import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Upload } from 'lucide-react';
import { UnderlinedText } from '../components/ui/UnderlinedText';

const benefits = [
  'flexible ways of working.',
  'work across the full delivery lifecycle.',
  'flexible ways of working.',
  'work that makes a real difference for our clients.',
];

export function CareersPage() {
  const [interest, setInterest] = useState('Join the Team');
  const [resumeName, setResumeName] = useState('');
  const [emailPrepared, setEmailPrepared] = useState(false);

  function prepareApplication(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `Interest: ${interest}`,
      `Name: ${data.get('name')}`,
      `Email: ${data.get('email')}`,
      `Phone: ${data.get('phone')}`,
      `LinkedIn: ${data.get('linkedin') || 'Not provided'}`,
      `Area of expertise: ${data.get('expertise')}`,
      '',
      String(data.get('background')),
      '',
      `Resume to attach: ${resumeName}`,
    ].join('\n');
    window.location.href = `mailto:enquiries@sprintlabdigital.com?subject=${encodeURIComponent(`${interest} — ${data.get('name')}`)}&body=${encodeURIComponent(body)}`;
    setEmailPrepared(true);
  }

  return (
    <main className="careers-page text-[#442C86]">
      <section className="page-intro careers-intro">
        <h1>
          Build what <UnderlinedText>matters</UnderlinedText>
          <br />
          with us
        </h1>
        <p>Join a team that takes products from first workshop to launch and beyond.</p>
        <a
          className="peach-button"
          href="#application"
          onClick={() => setInterest('Join the Team')}
        >
          Join the Team <ArrowUpRight aria-hidden="true" />
        </a>
      </section>

      <section className="careers-content" aria-labelledby="why-sprintlab">
        <h2 id="why-sprintlab" className="careers-heading">
          Why SprintLab<span>.</span>
        </h2>
        <div className="careers-benefits">
          <img
            src="/images/careers/team-workshop.jpg"
            alt="A team collaborating around a table during a workshop"
            width="900"
            height="900"
            loading="lazy"
          />
          {benefits.map((benefit, index) => (
            <div
              className={`career-benefit career-benefit-${index + 1}`}
              key={index}
              tabIndex={0}
            >
              <span className="benefit-check">
                <Check size={17} strokeWidth={3} aria-hidden="true" />
              </span>
              <p>{benefit}</p>
            </div>
          ))}
        </div>

        <h2 className="careers-heading">
          Ways to Work With Us<span>.</span>
        </h2>
        <div className="career-paths">
          <article>
            <h3>Join the Team</h3>
            <p>Permanent roles at SprintLab</p>
            <a
              className="peach-button"
              href="#application"
              onClick={() => setInterest('Join the Team')}
            >
              Join the Team <ArrowUpRight aria-hidden="true" />
            </a>
          </article>
          <article>
            <h3>Join our Talent Network</h3>
            <p>
              For consultants who want to be matched to client engagements as they come
              up.
            </p>
            <a
              className="peach-button"
              href="#application"
              onClick={() => setInterest('Join our Talent Network')}
            >
              Join the Network <ArrowUpRight aria-hidden="true" />
            </a>
          </article>
        </div>
      </section>

      <section
        className="career-application"
        id="application"
        aria-labelledby="application-heading"
      >
        <div className="career-form-inner">
          <h2 id="application-heading">Interested in Working With Us?</h2>
          <form onSubmit={prepareApplication}>
            <div className="career-fields">
              <label>
                Name
                <input name="name" autoComplete="name" required maxLength={120} />
              </label>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={200}
                />
              </label>
              <label>
                Phone
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  maxLength={40}
                />
              </label>
              <label>
                LinkedIn profile (optional)
                <input name="linkedin" type="url" placeholder="" maxLength={300} />
              </label>
              <label>
                Area of Expertise
                <select name="expertise" required defaultValue="">
                  <option value="" disabled>
                    Select
                  </option>
                  <option>Business Analysis</option>
                  <option>Product Management</option>
                  <option>Solutions Architecture</option>
                  <option>Design</option>
                  <option>Software Engineering</option>
                  <option>AI & Machine Learning</option>
                  <option>Other</option>
                </select>
              </label>
              <label className="resume-label" htmlFor="career-resume">
                Resume upload
                <span className="resume-control">
                  <span>{resumeName || 'Select'}</span>
                  <Upload size={22} aria-hidden="true" />
                </span>
                <input
                  id="career-resume"
                  name="resume"
                  type="file"
                  accept=".pdf,.doc,.docx"
                  required
                  aria-describedby="resume-help"
                  onChange={(event) => setResumeName(event.target.files?.[0]?.name || '')}
                />
              </label>
            </div>
            <label className="background-label">
              Tell us a bit about your background and the problems you would like to
              solve.
              <textarea name="background" rows={7} required maxLength={3000} />
            </label>
            <label className="career-consent">
              <input type="checkbox" required />
              <span>
                I agree to the{' '}
                <a
                  href="#application-privacy"
                  onClick={() => {
                    const notice = document.getElementById('application-privacy');
                    if (notice instanceof HTMLDetailsElement) notice.open = true;
                  }}
                >
                  Privacy Notice
                </a>
              </span>
            </label>
            <button type="submit" className="application-submit">
              Send Application <ArrowUpRight aria-hidden="true" />
            </button>
            <p id="resume-help" className="application-help">
              This opens your email app. Attach your résumé there and send your
              application to enquiries@sprintlabdigital.com.
            </p>
            {emailPrepared && (
              <p role="status" className="application-help">
                Your email draft is ready to open. Attach {resumeName} and send it to
                complete your application. If your email app didn’t open, email your
                details and résumé to enquiries@sprintlabdigital.com.
              </p>
            )}
            <details id="application-privacy" className="application-privacy">
              <summary>Privacy Notice</summary>
              <p>
                This form prepares an email with the details you enter. Your selected
                résumé stays on your device until you attach it in your email app. Sending
                the email shares your application with SprintLab Digital for recruitment
                enquiries. For questions about your information, contact
                enquiries@sprintlabdigital.com.
              </p>
            </details>
          </form>
        </div>
      </section>
    </main>
  );
}
