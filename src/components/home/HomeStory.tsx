// HomeStory.tsx
import { AdaptiveImage } from './AdaptiveImage';
import {
  homeAssetPaths,
  homeStoryMetricsBottom,
  homeStoryMetricsTop,
} from '../../content/home';

type Metric = { readonly value: string; readonly label: string };

function MetricRow({ metrics }: { metrics: readonly Metric[] }) {
  return (
    <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
      {metrics.map((metric) => (
        <article className="text-center" key={metric.label}>
          <p className="text-[30px] font-bold leading-[1.2] text-[#442C86] sm:text-[36px]">
            {metric.value}
          </p>
          <p className="mt-3 text-base font-normal leading-[1.4] text-[#363636] sm:text-[18px]">
            {metric.label}
          </p>
        </article>
      ))}
    </div>
  );
}

export function HomeStory() {
  return (
    <section className="bg-white pb-16 pt-16 sm:pt-24 md:pb-24 lg:pt-[88px]" id="about">
      <div className="mx-auto w-[min(1100px,calc(100%-32px))]">
        <MetricRow metrics={homeStoryMetricsTop} />

        <h2
          className="my-16 text-center font-bold leading-[1.2] tracking-[-0.05em] text-[#442C86] lg:my-[72px]"
          style={{ fontSize: 'clamp(1.875rem, 4.8vw, 64px)' }}
        >
          <span className="block">We&rsquo;re SprintLab Digital.</span>
          <span className="block">Complex needs, shipped and scaled.</span>
        </h2>

        <MetricRow metrics={homeStoryMetricsBottom} />

        <div className="mt-16 aspect-[4/3.3] overflow-hidden rounded-[24px] md:aspect-[1300/500] lg:mt-[64px]">
          <AdaptiveImage
            alt="Team photo with a warm outdoor setting"
            className="h-full w-full object-cover"
            fallbackClassName="h-full"
            fallbackLabel="Replace this image with a real team or lifestyle photo in public/images/home."
            src={homeAssetPaths.storyPhoto}
          />
        </div>
      </div>
    </section>
  );
}
