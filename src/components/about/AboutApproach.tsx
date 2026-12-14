import { useId, useState } from 'react';
import { aboutApproachCards } from '../../content/about';

// One continuous loop sits behind the cards; only the gaps reveal it.
function ApproachLoop() {
  const arrowheadId = useId();

  return (
    <div
      className="pointer-events-none absolute inset-x-0 top-[180px] bottom-[330px] hidden lg:block"
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 h-full w-full overflow-visible"
        viewBox="0 0 1300 680"
        preserveAspectRatio="none"
        fill="none"
      >
        <defs>
          <marker
            id={arrowheadId}
            viewBox="0 0 48 54"
            markerWidth="48"
            markerHeight="54"
            refX="24"
            refY="27"
            markerUnits="userSpaceOnUse"
            orient="auto"
          >
            <path d="M0 0L48 27L0 54Z" fill="#442C86" />
          </marker>
        </defs>
        {/* Quarter-ellipse joins anchor every head to the curve's tangent. */}
        <path
          d="M300 340 A350 340 0 0 1 650 0 A350 340 0 0 1 1000 340 A350 340 0 0 1 650 680 A350 340 0 0 1 300 340"
          stroke="#5838AF"
          strokeWidth="9"
          vectorEffect="non-scaling-stroke"
          markerStart={`url(#${arrowheadId})`}
          markerMid={`url(#${arrowheadId})`}
        />
      </svg>
    </div>
  );
}

type ApproachStep = (typeof aboutApproachCards)[number];

function ApproachCard({ step }: { step: ApproachStep }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`relative ${
        step.number === '03'
          ? 'lg:col-start-2 lg:row-start-2'
          : step.number === '04'
            ? 'lg:col-start-1 lg:row-start-2'
            : ''
      }`}
    >
      <article className="relative z-10 flex h-full flex-col rounded-[24px] bg-[#F5F5FD] px-6 pb-8 pt-14 sm:px-8 lg:min-h-[450px] lg:px-10 lg:pb-16 lg:pt-[64px]">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 lg:-top-[112px] left-0 z-0 select-none font-bold leading-none tracking-tight text-[#DCDBF9]"
          style={{ fontSize: 'clamp(6rem, 14vw, 12.5rem)' }}
        >
          {step.number}
        </span>

        <div className="relative z-10 flex h-full flex-col">
          <h3 className="mb-6 text-2xl font-bold leading-tight text-[#442C86] lg:text-[48px]">
            {step.title}
          </h3>
          <p className="text-base leading-[1.4] text-[#363636] lg:text-[23px]">
            {step.description}
          </p>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            className="mt-auto flex w-full items-center justify-between pt-10 text-base font-semibold text-[#F54F29] lg:text-[23px]"
          >
            <span>You Get</span>
            <svg
              className={`h-4 w-4 transition-transform duration-200 ${
                open ? '-rotate-90' : ''
              }`}
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M9 6l6 6-6 6"
                stroke="#442C86"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div
            className={`grid text-sm text-[#363636] transition-all duration-300 ${
              open ? 'mt-3 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
            }`}
          >
            <ul className="list-disc space-y-1.5 overflow-hidden pl-5 marker:text-[#363636]">
              {step.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </div>
  );
}

export function AboutApproach() {
  return (
    <section className="bg-white pb-12 pt-4 sm:pb-16" id="approach">
      <div className="mx-auto w-full max-w-[1440px] bg-white px-4 py-8 sm:px-6 md:px-[70px]">
        <h2 className="mb-24 lg:mb-[210px] text-3xl font-bold leading-tight text-[#442C86] lg:text-[80px]">
          Our Approach<span className="text-[#F6D9C8]">.</span>
        </h2>

        <div className="relative isolate grid [--approach-column-gap:clamp(64px,8.6vw,124px)] gap-x-[var(--approach-column-gap)] gap-y-24 lg:gap-y-[290px] lg:grid-cols-2">
          <ApproachLoop />
          {aboutApproachCards.map((step) => (
            <ApproachCard key={step.number} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
