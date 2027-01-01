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
      aria-label="TEAM A PRODUCTIONS — scroll to top"
      className="fixed top-4 left-4 md:top-5 md:left-5 z-[99999] inline-flex items-center justify-center w-auto h-[46px] md:h-[48px] px-[16px] md:px-[18px] bg-[#ffffff] text-[#000000] rounded-[2px] font-sans text-[13px] sm:text-[14px] md:text-[14.5px] font-semibold uppercase tracking-[0.05em] leading-none whitespace-nowrap cursor-pointer select-none shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000]"
    >
      TEAM A PRODUCTIONS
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
