import { StyleProvider } from "@/components/ui/StyleProvider";
import CinematicEditorialHero from "@/components/sections/hero/CinematicEditorialHero";

export default function HomePage() {
  return (
    <StyleProvider siteBackground="none" heroBackground="none">
      <CinematicEditorialHero />
    </StyleProvider>
  );
}
