import { StyleProvider } from "@/components/ui/StyleProvider";
import HeroWorkScrollStack from "@/components/sections/hero/HeroWorkScrollStack";

export default function HomePage() {
  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="default">
      <HeroWorkScrollStack
        title="TEAM A PRODUCTIONS"
        titleHighlight="PARIS & MILAN"
        heroAnimationDelay={0.3}
      />
    </StyleProvider>
  );
}
