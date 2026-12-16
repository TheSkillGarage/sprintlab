import { useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { services } from '../content/services';
import { UnderlinedText } from '../components/ui/UnderlinedText';
import { AboutApproach } from '../components/about/AboutApproach';

export function ServicesPage() {
  const { hash } = useLocation();
  const initialService =
    services.find((service) => hash === `#service-trigger-${service.number}`)?.number ??
    services[0]?.number ??
    null;

  return <ServicesContent key={hash} initialService={initialService} />;
}

function ServicesContent({ initialService }: { initialService: string | null }) {
  const [openService, setOpenService] = useState<string | null>(initialService);
  const pendingScroll = useRef(false);
  useLayoutEffect(() => {
    if (!pendingScroll.current || !openService) return;
    pendingScroll.current = false;
    document
      .getElementById('service-trigger-' + openService)
      ?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, [openService]);
  return (
    <main className="services-page text-[#442C86]">
      <section className="page-intro services-intro">
        <h1>
          Our <UnderlinedText>Services</UnderlinedText>
        </h1>
        <p>Four services that cover the whole line from requirement to release.</p>
      </section>
      <section className="service-list" aria-label="Our services">
        {services.map((service) => (
          <section
            className={`service-item${openService === service.number ? ' is-open' : ''}`}
            key={service.number}
          >
            <h2>
              <button
                type="button"
                className="service-summary"
                id={`service-trigger-${service.number}`}
                aria-expanded={openService === service.number}
                aria-controls={`service-panel-${service.number}`}
                onClick={() => {
                  pendingScroll.current = openService !== service.number;
                  setOpenService(openService === service.number ? null : service.number);
                }}
              >
                <span className="service-number" aria-hidden="true">
                  {service.number}
                </span>
                <span className="service-stage">{service.stage}</span>
                <span className="service-title">{service.title}</span>
                <span className="service-arrow">
                  <ArrowRight aria-hidden="true" />
                </span>
              </button>
            </h2>
            <div
              className="service-description"
              id={`service-panel-${service.number}`}
              role="region"
              aria-labelledby={`service-trigger-${service.number}`}
              hidden={openService !== service.number}
            >
              <p>{service.description}</p>
              <div className="service-columns">
                {service.columns.map((column) => (
                  <div key={column.title}>
                    <h3>{column.title}</h3>
                    <ul>
                      {column.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ))}
      </section>
      <AboutApproach />
    </main>
  );
}
