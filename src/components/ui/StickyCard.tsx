import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EASE: [number, number, number, number] = [0, 0, 0.58, 1];
const STICK_OFFSET = 120;

export interface StickyCardData {
  number: string;
  title: string;
  description: string;
  tone: 'light' | 'dark';
}

export function StickyCard({
  data,
  index,
  href,
}: {
  data: StickyCardData;
  index: number;
  /** When set, shows the round arrow button linking here. */
  href?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isDark = data.tone === 'dark';

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.55]);

  return (
    <div ref={ref} className="sticky" style={{ top: STICK_OFFSET, zIndex: index + 1 }}>
      <motion.article
        style={{ scale, opacity }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, ease: EASE }}
        className={`grid grid-cols-[auto_1fr] items-center gap-3 rounded-[24px] border p-6 shadow-[0_20px_50px_rgba(68,44,134,0.08)] sm:gap-5 sm:p-10 lg:min-h-[328px] ${href ? 'lg:grid-cols-[0.35fr_1.65fr_auto]' : 'lg:grid-cols-[0.35fr_1.65fr]'} lg:gap-8 lg:p-16 ${
          isDark
            ? 'border-[#442C86] bg-[#442C86] text-white'
            : 'border-[#E6E4F5] bg-[#F5F5FD] text-slate-900'
        }`}
      >
        <p
          className="font-black leading-none tracking-tight"
          style={{
            fontSize: 'clamp(4.5rem, 11vw, 10rem)',
            color: '#DCDBF9',
          }}
        >
          {data.number}
        </p>
        <div className="flex flex-col gap-2 sm:gap-3">
          <h3
            className={`text-xl font-bold leading-[1.4] sm:text-2xl lg:text-[2rem] ${
              isDark ? 'text-white' : 'text-[#442C86]'
            }`}
          >
            {data.title}
          </h3>
          <p
            className={`max-w-3xl text-sm leading-[1.6] sm:text-base ${
              isDark ? 'text-white/85' : 'text-[#2F2A4A]'
            }`}
          >
            {data.description}
          </p>
        </div>
        {href ? (
          <a
            href={href}
            aria-label={`Talk to us about ${data.title}`}
            className={`col-span-2 inline-flex size-12 items-center justify-center justify-self-end rounded-full transition lg:col-span-1 lg:size-[52px] ${
              isDark
                ? 'bg-[#5838AF] text-white hover:bg-[#6644c4]'
                : 'bg-[#ECEAF8] text-[#442C86] hover:bg-[#DCDBF9]'
            }`}
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M5 12h14M13 6l6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        ) : null}
      </motion.article>
    </div>
  );
}
