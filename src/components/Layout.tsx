import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="mosaicGrid" heroBackground="none">
      <SiteBackgroundSlot />
      <main className="flex-grow min-h-screen">
        <Outlet />
      </main>
    </StyleProvider>
  );
}
