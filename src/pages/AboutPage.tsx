import {
  AboutHero,
  AboutMission,
  AboutApproach,
  AboutClients,
  AboutValues,
} from '../components/about';

export function AboutPage() {
  return (
    <main className="text-slate-900">
      <AboutHero />
      <AboutMission />
      <AboutApproach />
      <AboutClients />
      <AboutValues />
    </main>
  );
}
