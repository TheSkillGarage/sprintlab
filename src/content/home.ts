export const homeNavigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
] as const;

// Inline desktop header navigation (lg and up). Mobile keeps the Menu overlay.
export const homeDesktopNavigationLinks = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'About Us', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
] as const;

export const homeClientBrands = [
  { name: 'Capsule', icon: '/icons/home/brands/capsule.svg', muted: true },
  { name: 'Hourglass', icon: '/icons/home/brands/hourglass.svg', muted: false },
  { name: 'Command+R', icon: '/icons/home/brands/command-r.svg', muted: false },
  { name: 'Sisyphus', icon: '/icons/home/brands/sisyphus.svg', muted: false },
  { name: 'Layers', icon: '/icons/home/brands/layers.svg', muted: false },
] as const;

export const homeHeroStats = [
  { value: '40+', label: 'Clients served' },
  { value: '90%', label: 'Success score' },
  { value: '10+', label: 'Years of expertise' },
] as const;

// Featured projects on the home page now come directly from data/projects.ts
// (see HomeProjects.tsx) so home and /portfolio always show identical
// images and content — no separate list to keep in sync here anymore.

// Featured Projects cards on the home page: brand colour + logo per
// project, keyed by the project id in data/projects.ts.
export const homeProjectBrands: Record<
  string,
  { background: string; logo: string; bordered?: boolean }
> = {
  '1': { background: '#67005E', logo: '/images/home/projects/coachme-ai-logo.png' },
  '2': {
    background: '#FFFFFF',
    logo: '/images/home/projects/afroshop-logo.png',
    bordered: true,
  },
  '3': { background: '#000000', logo: '/images/home/projects/theskillgarage-logo.png' },
  '4': { background: '#004B08', logo: '/images/home/projects/speakeet-logo.png' },
};

export const homeServiceCards = [
  {
    number: '01',
    title: 'Solutions Discovery & Business Analysis',
    description:
      'Your product starts with the right problem. Let us run discovery, research and workshops, then turn your business goals into clear, testable requirements and stay with the work through delivery and adoption.',
    tone: 'light',
  },
  {
    number: '02',
    title: 'Product Management & Solutions Architecture',
    description:
      'Turn strategy into a build plan. Our product and architecture experts decide what to build and how to build it, so every release stays aligned with your goals and ready to scale.',
    tone: 'dark',
  },
  {
    number: '03',
    title: 'End-to-End Software Solutions',
    description:
      'Your product deserves one accountable team. We design, build, launch and run your websites, apps and platforms, from the first requirement to ongoing optimization, keeping your product reliable, scalable and ready to grow.',
    tone: 'light',
  },
  {
    number: '04',
    title: 'AI Agents & Applied AI',
    description:
      'Put AI to work inside the business you already run. We build agents and AI-powered workflows connected to your systems and data, starting with an AI Readiness Audit to find where it pays.',
    tone: 'dark',
  },
  {
    number: '05',
    title: 'Ad Hoc Staffing',
    description:
      'Your team, extended. Vetted analysts, product leaders, engineers and designers join and contribute from day one. Scale up, fill a skills gap or cover a key role as your needs change.',
    tone: 'light',
  },
] as const;

// Story section stats: shown as two rows, above and below the headline.
export const homeStoryMetricsTop = [
  { value: '10 weeks', label: 'Median time from kickoff to first release' },
  { value: '23+', label: 'AI agents and automations in production' },
] as const;

export const homeStoryMetricsBottom = [
  { value: '95%', label: 'Of clients come back for a second project' },
  { value: '21 days', label: 'Average time to place an adhoc specialist' },
] as const;

export const homeSocialLinks = [
  {
    label: 'Instagram',
    href: 'https://instagram.com',
    icon: '/icons/home/instagram.svg',
  },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: '/icons/home/linkedin.svg' },
  { label: 'X', href: 'https://x.com', icon: '/icons/home/x.svg' },
] as const;

export const homeFooterLinks = [
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
] as const;

export const homeAssetPaths = {
  logo: '/images/home/sprintLab-logo.svg',
  logoWhite: '/images/home/logo-wite.svg',
  heroArtwork: '/images/home/hero-artwork.png',
  heroArtworkMobile: '/images/home/artwork-mobile.png',
  heroBackgroundArtwork: '/images/home/hero-artwork.png',
  storyPhoto: '/images/home/team-story.jpg',
  ctaArtwork: '/images/home/cta-artwork.png',
  footerMark: '/images/home/logo-wite.svg',
  avatar1: '/images/home/avatar-1.png',
  avatar2: '/images/home/avatar-2.png',
  avatar3: '/images/home/avatar-3.png',
  avatar4: '/images/home/avatar-4.png',
  avatar5: '/images/home/avatar-5.png',
  arrowUpIcon: '/icons/home/arrow-up.svg',
  looper: '/images/home/Looper-1.svg',
} as const;
