import { AboutApproach } from '../about/AboutApproach';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { projects } from '../../data/projects';
import { UnderlinedText } from '../ui/UnderlinedText';
import { PortfolioCarousel } from './PortfolioCarousel';
import { ProjectVideo } from './ProjectVideo';
import './portfolio.css';

const captions: Record<string, string> = {
  '1': 'AI Resume Builder and Job Application Assistant',
  '2': 'The No.1 African Grocery Store',
  '3': 'Launch a successful career in tech',
  '4': 'Speak the language of your ancestors',
};

const mediaNames: Record<string, string> = {
  '1': 'coachme-ai',
  '2': 'afroshop',
  '3': 'theskillgarage',
  '4': 'speakeet',
};

export function Portfolio() {
  return (
    <main className="portfolio-page">
      <section className="portfolio-hero" aria-labelledby="portfolio-heading">
        <div className="portfolio-intro">
          <h1 id="portfolio-heading">
            Built to <UnderlinedText>Ship.</UnderlinedText>
            <br />
            Engineered to <UnderlinedText>Scale.</UnderlinedText>
          </h1>
          <p>
            Explore how we turn complex business challenges into production-ready
            software, scalable infrastructure, and intelligent workflows.
          </p>
        </div>
        <PortfolioCarousel />
      </section>
      <div aria-label="Our projects">
        {projects.map((project) => (
          <section
            className="portfolio-showcase"
            key={project.id}
            aria-labelledby={`project-heading-${project.id}`}
          >
            <div className="portfolio-showcase-inner">
              <h2 id={`project-heading-${project.id}`}>{project.title}</h2>
              <p className="portfolio-caption">
                ({captions[project.id] || project.subtitle})
              </p>
              <div className="portfolio-project-media">
                <ProjectVideo name={mediaNames[project.id]} title={project.title} />
                <div className="portfolio-project-side">
                  <Link
                    to={`/portfolio/${project.id}`}
                    className="portfolio-secondary-image"
                    aria-label={`View ${project.title} details`}
                    tabIndex={-1}
                  >
                    <img
                      src={`/images/portfolio/${mediaNames[project.id]}-preview.png`}
                      alt={`${project.title} product preview`}
                      loading="lazy"
                    />
                  </Link>
                  <Link
                    to={`/portfolio/${project.id}`}
                    className="portfolio-open-project"
                    aria-label={`Open ${project.title} project`}
                  >
                    <span>Open project</span>
                    <span className="portfolio-project-arrow">
                      <ArrowUpRight aria-hidden="true" />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
      <AboutApproach />
    </main>
  );
}
