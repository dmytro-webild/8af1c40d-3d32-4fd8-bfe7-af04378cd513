import { Outlet } from 'react-router-dom';
import { useLenis } from 'lenis/react';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import WeightShiftHeading from '@/components/showcase/WeightShiftHeading';

const BRAND_LINES = ['TEAM A', 'PRODUCTIONS', 'PARIS'];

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
          '"Inter", "Helvetica Neue", "Neue Haas Grotesk Display Pro", Helvetica, Arial, sans-serif',
      }}
    >
      <WeightShiftHeading
        lines={BRAND_LINES}
        as="span"
        min={450}
        max={650}
        reach={2.2}
        speed={0.75}
        lockLetterWidth
        className="block text-left leading-[0.9] tracking-[-0.025em] whitespace-nowrap"
      />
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
