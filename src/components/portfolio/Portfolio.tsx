import { Link } from 'react-router-dom';
import { projects } from '../../data/projects';
import { homeProjectBrands } from '../../content/home';

const logoWidths: Record<string, string> = {
  '1': '40%',
  '2': '63%',
  '3': '46%',
  '4': '49%',
};

export function Portfolio() {
  return (
    <main className="min-h-screen bg-white">
      <section className="bg-[#F5F5FD] px-4 py-20 text-center sm:px-6 lg:px-[70px] lg:py-[130px]">
        <h1 className="text-[clamp(2.25rem,9vw,130px)] font-bold leading-[1.2] text-[#442C86]">
          Our{' '}
          <span className="relative isolate inline-block">
            <span className="relative z-10">Portfolio</span>
            <svg
              className="pointer-events-none absolute -bottom-[0.08em] -left-[2%] h-[0.34em] w-[104%]"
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
        <p className="mx-auto mt-8 text-base leading-[1.4] text-[#442C86] sm:text-xl lg:text-[28px]">
          We bring brands to life, from idea to execution.
        </p>
      </section>

      <section
        aria-label="Our projects"
        className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 md:px-[70px] lg:py-16"
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-x-6 lg:gap-y-16">
          {projects.map((project) => {
            const brand = homeProjectBrands[project.id];
            return (
              <Link
                key={project.id}
                to={`/portfolio/${project.id}`}
                aria-label={`View ${project.title} project`}
                className="group relative flex aspect-[638/450] items-center justify-center overflow-hidden rounded-[24px] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#5838AF]"
                style={{
                  backgroundColor: brand?.background ?? '#442C86',
                  border: brand?.bordered ? '1px solid #648969' : undefined,
                }}
              >
                <img
                  src={brand?.logo || project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-auto object-contain transition-transform duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"
                  style={{ width: logoWidths[project.id] ?? '50%' }}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                    <p className="mb-1 text-xs font-medium">
                      {project.category} &bull; {project.year}
                    </p>
                    <h2 className="text-xl font-bold sm:text-2xl">{project.title}</h2>
                    <p className="mt-1 text-sm text-white/90">{project.quote}</p>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
