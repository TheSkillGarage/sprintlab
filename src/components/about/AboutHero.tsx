import { aboutHeroContent } from '../../content/about';

export function AboutHero() {
  return (
    <section className="bg-[#F5F5FD] pb-16 pt-12 sm:pb-20 lg:pt-[130px]" id="hero">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center px-4 sm:px-6 md:px-[70px]">
        <h1 className="mb-10 lg:mb-[60px] text-center text-4xl font-bold text-[#442C86] md:text-6xl lg:text-[130px]">
          <span className="relative isolate inline-block whitespace-nowrap leading-none">
            <span className="relative z-10">{aboutHeroContent.title}</span>
            <svg
              className="pointer-events-none absolute -bottom-[0.08em] -left-[0.015em] h-[0.34em] w-[72%]"
              viewBox="0 0 510 54"
              preserveAspectRatio="none"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M10 44Q255 -22 500 44"
                stroke="#FF9B78"
                strokeWidth="19"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        <div className="relative mb-6 lg:mb-[64px] w-full overflow-hidden rounded-[24px]">
          <img
            src={aboutHeroContent.imageSrc}
            alt={aboutHeroContent.imageAlt}
            className="aspect-[13/6] min-h-[220px] w-full object-cover"
            style={{
              WebkitMaskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
              maskImage: 'linear-gradient(to bottom, black 75%, transparent 100%)',
            }}
          />
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 px-3 pb-4 pt-5 text-center backdrop-blur-[6px] sm:pb-6">
            <h2
              className="text-[clamp(1.75rem,8.9vw,8rem)] leading-[1.1] font-bold text-white drop-shadow-md"
              style={{ fontFamily: 'IBM Plex Sans, sans-serif' }}
            >
              {aboutHeroContent.overlayText}
            </h2>
          </div>
        </div>

        <div className="mt-4 flex w-full flex-col gap-3">
          <div className="w-full rounded-3xl bg-[#442C86] px-6 py-5 text-white sm:px-8 sm:py-6">
            <p className="text-base leading-[1.5] sm:text-xl lg:text-[28px]">
              {aboutHeroContent.description}
            </p>
          </div>

          <a
            href={aboutHeroContent.ctaHref}
            className="flex w-full items-center justify-between rounded-3xl bg-[#F6D9C8] px-6 py-5 transition hover:bg-[#f0ccb6] sm:px-8 sm:py-6"
          >
            <span className="text-sm font-semibold uppercase tracking-wide text-[#442C86] sm:text-[23px]">
              {aboutHeroContent.ctaLabel}
            </span>
            <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#442C86] text-white sm:size-10">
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
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
