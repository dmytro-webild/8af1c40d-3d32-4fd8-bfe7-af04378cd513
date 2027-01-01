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
      className="fixed top-3.5 left-3.5 sm:top-4 sm:left-4 md:top-5 md:left-5 z-[99999] inline-flex flex-col items-start justify-center w-auto px-[13px] py-[10px] sm:px-[15px] sm:py-[11px] md:px-[16px] md:py-[11px] bg-[#ffffff] text-[#000000] rounded-[1px] text-left text-[17px] sm:text-[20px] md:text-[23px] font-semibold uppercase tracking-normal leading-[0.86] whitespace-nowrap cursor-pointer select-none antialiased shadow-[0_4px_18px_rgba(0,0,0,0.14)] [contain:layout_style_paint] will-change-transform transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#000000]"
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
        isFixed
        letterGap="-0.03em"
        className="block text-left leading-[0.86] tracking-normal whitespace-nowrap"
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
