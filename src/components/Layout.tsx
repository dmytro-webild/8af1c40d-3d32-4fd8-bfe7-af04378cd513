import { Outlet } from 'react-router-dom';

import { StyleProvider } from '@/components/ui/StyleProvider';
import SiteBackgroundSlot from '@/components/ui/SiteBackgroundSlot';
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

export default function Layout() {
  return (
    <StyleProvider buttonVariant="default" siteBackground="mosaicGrid" heroBackground="none">
      <SiteBackgroundSlot />
      <main className="flex-grow">
        <Outlet />
      </main>
      <FooterMinimal
                brand="Team A Productions"
                copyright="© 2026 Team A Productions. All rights reserved."
                socialLinks={[
                  { icon: "Twitter", href: "#" },
                  { icon: "Linkedin", href: "#" },
                  { icon: "Instagram", href: "#" },
                ]}
              />
    </StyleProvider>
  );
}
