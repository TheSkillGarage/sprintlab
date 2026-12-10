import { aboutMissionContent } from '../../content/about';

export function AboutMission() {
  return (
    <section className="bg-white py-1" id="mission">
      <div className="mx-auto w-full max-w-[1440px] bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-[70px]">
        <h2 className="mb-3 text-[clamp(1.875rem,5vw,3rem)] font-bold leading-tight text-[#442C86]">
          Our Mission<span className="text-[#FCE3D7]">.</span>
        </h2>
        <blockquote className="rounded-[24px] bg-[#442C86] px-6 py-8 text-lg italic leading-[1.5] text-white sm:px-10 sm:py-10 lg:text-[23px]">
          “{aboutMissionContent}”
        </blockquote>
      </div>
    </section>
  );
}
