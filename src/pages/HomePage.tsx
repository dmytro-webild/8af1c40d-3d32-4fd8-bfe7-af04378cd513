import { StyleProvider } from "@/components/ui/StyleProvider";
import PixelLoader from "@/components/showcase/PixelLoader";

export default function HomePage() {
  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <PixelLoader columns={14} />
    </StyleProvider>
  );
}
