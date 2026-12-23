import { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Footer } from '../Footer';
import { HomeCta, HomeHeader } from '../home';

interface PageLayoutProps {
  children: ReactNode;
}

export function PageLayout({ children }: PageLayoutProps) {
  const { pathname } = useLocation();
  const isPrivacyPolicy = pathname.replace(/\/$/, '') === '/privacy-policy';
  const spaciousCta =
    pathname === '/services' || pathname === '/careers' || pathname === '/portfolio';
  return (
    <div className={`flex flex-col bg-white${isPrivacyPolicy ? ' privacy-layout' : ''}`}>
      <HomeHeader />
      <div className="flex flex-col">{children}</div>
      {!isPrivacyPolicy && <HomeCta spacious={spaciousCta} />}
      <Footer />
    </div>
  );
}
