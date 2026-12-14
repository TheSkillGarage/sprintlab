import type { ReactNode } from 'react';

export function UnderlinedText({ children }: { children: ReactNode }) {
  return (
    <span className="relative isolate inline-block">
      <span className="relative z-10">{children}</span>
      <svg
        className="pointer-events-none absolute -bottom-[0.04em] -left-[3%] h-[0.34em] w-[106%]"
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
  );
}
