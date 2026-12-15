import { motion } from 'framer-motion';
import { homeAssetPaths } from '../../content/home';

const AVATARS = ['avatar1', 'avatar2', 'avatar3', 'avatar4', 'avatar5'] as const;

export function HomeHero() {
  return (
    // hero-fold / hero-fold-inner / hero-heading (defined in styles.css)
    // apply the "fit within one viewport" sizing ONLY at the lg breakpoint
    // and up — that requirement was for desktop, so mobile/tablet keep
    // their natural, un-squeezed flow instead of being crushed to fit a
    // dvh budget (which was clipping the button/artwork on phones).
    <section className="relative overflow-hidden bg-[#F5F5FD] hero-fold" id="hero">
      <div className="hero-fold-inner relative z-10 mx-auto flex flex-col pb-16 pt-8 sm:pb-20 lg:pt-10">
        <h1 className="hero-heading mx-auto max-w-5xl p-4 text-center font-bold leading-[1.05] tracking-tight text-[#442C86]">
          <span className="block">We help you</span>
          <span className="block">build right.</span>
        </h1>

        {/*
          ============================================================
          DESKTOP (lg and up) - same structure as before; only the fixed
          px heights/offsets became vh-capped via min(), so everything
          shrinks together to fit calc(100dvh - header) instead of
          overflowing it on shorter desktop/laptop screens.
          ============================================================
        */}
        <div className="hidden lg:block">
          <div
            className="relative overflow-hidden"
            style={{ height: 'min(600px, 62vh)' }}
          >
            <motion.img
              aria-hidden="true"
              alt=""
              src={homeAssetPaths.heroArtwork}
              className="absolute left-1/2 top-[-10%] w-[1113px] max-w-none object-cover"
              style={{ x: '-50%' }}
            />

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#F5F5FD00] to-[#5B4793]" />

            <div
              className="absolute inset-x-0 mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-4 sm:flex-row sm:items-end sm:justify-between sm:py-6 md:px-[70px]"
              style={{ bottom: 'min(99px, 10vh)' }}
            >
              <div className="flex w-fit shrink-0 items-center gap-4 rounded-3xl border border-white/70 bg-white/10 px-6 py-4 backdrop-blur-md">
                <div className="flex shrink-0 -space-x-2">
                  {[
                    homeAssetPaths.avatar1,
                    homeAssetPaths.avatar2,
                    homeAssetPaths.avatar3,
                    homeAssetPaths.avatar4,
                    homeAssetPaths.avatar5,
                  ].map((src) => (
                    <img
                      key={src}
                      src={src}
                      alt=""
                      className="size-8 rounded-full object-cover ring-2 ring-white/40"
                    />
                  ))}
                </div>
                <span className="whitespace-nowrap text-[15px] text-white">
                  42+ satisfied clients across 7 industries
                </span>
              </div>

              <div className="flex w-full max-w-[440px] flex-col gap-3 sm:ml-auto">
                <div className="rounded-3xl bg-[#442C86] px-6 py-4 text-white">
                  <p className="text-base leading-[1.4]">
                    From requirements to release, SprintLab Digital gives growing
                    organizations one aligned team of analysts, product leaders,
                    architects and engineers. You get enterprise-grade delivery without
                    the enterprise budget.
                  </p>
                </div>

                <a
                  href="/#services"
                  aria-label="Explore services"
                  className="flex items-center justify-between rounded-3xl bg-[#F6D9C8] px-6 py-4 transition hover:bg-[#f0ccb6]"
                >
                  <span className="text-base font-semibold uppercase tracking-wide text-[#442C86]">
                    Explore services
                  </span>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-[#442C86] text-white">
                    <svg
                      width="18"
                      height="18"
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
          </div>
        </div>

        {/*
          ============================================================
          MOBILE/TABLET (below lg) - entirely separate markup, its own
          dedicated artwork-mobile asset, and its own spacing. Deliberately
          NOT constrained to the dvh fold budget (that's a desktop-only
          requirement) — everything here uses normal, un-squeezed flow so
          the button and full artwork are always visible, never clipped.
          ============================================================
        */}
        <div className="lg:hidden">
          <div className="mx-auto flex max-w-xl flex-col gap-3 px-4 sm:px-6">
            <div className="w-full rounded-3xl bg-[#442C86] px-6 py-5 text-white sm:px-8 sm:py-6">
              <p className="text-base leading-[1.5] sm:text-lg">
                From requirements to release, SprintLab Digital gives growing
                organizations one aligned team of analysts, product leaders, architects
                and engineers. You get enterprise-grade delivery without the enterprise
                budget.
              </p>
            </div>

            <a
              href="/#services"
              aria-label="Explore services"
              className="flex w-full items-center justify-between rounded-3xl bg-[#F6D9C8] px-6 py-5 transition hover:bg-[#f0ccb6] sm:px-8 sm:py-6"
            >
              <span className="text-sm font-semibold uppercase tracking-wide text-[#442C86] sm:text-lg">
                Explore services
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

          <div className="relative mt-8">
            {/*
              Normal-flow block (not position:absolute in a fixed-height
              box), so the wrapper's height is dictated by the image's own
              real rendered size and can never be clipped by an
              overflow-hidden ancestor.
            */}
            <img
              aria-hidden="true"
              alt=""
              src={homeAssetPaths.heroArtworkMobile}
              className="mx-auto w-[85%] max-w-[420px] object-contain"
            />

            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-[#F5F5FD00] to-[#5B4793]/60" />

            <div className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-3xl border border-white/70 bg-white/10 px-4 py-3 backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:gap-6 sm:px-8 sm:py-6">
              <div className="flex -space-x-3 rounded-full border border-[#C3BEF4] p-1.5 sm:p-2">
                {AVATARS.map((key) => (
                  <img
                    key={key}
                    src={homeAssetPaths[key]}
                    alt=""
                    className="size-7 rounded-full object-cover ring-2 ring-[#8A38F5]/10 sm:size-10"
                  />
                ))}
              </div>
              <span className="text-[13px] leading-snug text-white sm:whitespace-nowrap sm:text-base">
                42+ satisfied clients across 7 industries
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
