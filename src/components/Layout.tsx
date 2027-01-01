import { Outlet } from 'react-router-dom';
import { useLenis } from 'lenis/react';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';

function FloatingBrandButton() {
  const lenis = useLenis();

  const handleScrollToTop = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: 0.9 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      aria-label="TEAM A PRODUCTIONS PARIS — scroll to top"
      className="fixed top-4 left-4 md:top-5 md:left-5 z-[99999] inline-flex flex-col items-start justify-center w-auto min-w-[205px] px-[16px] py-[12px] bg-[#ffffff] text-[#000000] rounded-[1px] text-left text-[23px] font-semibold uppercase tracking-[-0.025em] leading-[0.9] whitespace-nowrap cursor-pointer select-none shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000]"
      style={{
        fontFamily:
          '"Helvetica Neue", "Neue Haas Grotesk Display Pro", "Inter", Helvetica, Arial, sans-serif',
      }}
    >
      <span className="block">TEAM A</span>
      <span className="block">PRODUCTIONS</span>
      <span className="block">PARIS</span>
    </button>
  );
}

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="mosaicGrid" heroBackground="none">
      <SiteBackgroundSlot />
      <FloatingBrandButton />
      <main className="flex-grow min-h-screen">
        <Outlet />
      </main>
    </StyleProvider>
  );
}
