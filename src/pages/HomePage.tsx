import { StyleProvider } from "@/components/ui/StyleProvider";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import CurvedProjectReel from "@/components/showcase/CurvedProjectReel";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";
import CornerGlowBackground from "@/components/ui/CornerGlowBackground";
import SectionTransition from "@/components/showcase/SectionTransition";

export default function HomePage() {
  const carouselItems = [
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp", title: "Maison Margiela — Haute Couture Film", subtitle: "Paris • Direction & Cinematography" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp", title: "Prada — Winter Collection", subtitle: "Milan • Campaign Production" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp", title: "Acne Studios — Spatial Vision", subtitle: "Paris • Art Direction & Film" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp", title: "Bottega Veneta — Craft & Form", subtitle: "Milan • Documentary Series" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp", title: "Saint Laurent — Nocturne", subtitle: "Paris • Brand Film" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp", title: "TAP Reel 2027", subtitle: "Paris / Milan • Production Showcase" },
    { image: "https://img.b2bpic.net/free-photo/front-view-woman-creating-vision-board_23-2150061907.jpg", title: "Balenciaga — Avant-Garde Runway", subtitle: "Paris • Live Stream & Editorial" },
    { image: "https://img.b2bpic.net/free-photo/welldressed-young-woman-turban-looking-away-studio-shot-graceful-female-model-isolated-pink-background_197531-25919.jpg?_wi=2", title: "Gucci — Silk & Silhouette", subtitle: "Milan • Studio Portraiture" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/photography.webp", title: "Loewe — Minimalist Monolith", subtitle: "Paris • Fine Art Photography" },
    { image: "https://img.b2bpic.net/free-photo/fantastic-view-night-city_23-2148184241.jpg?_wi=2", title: "Givenchy — Nocturnal Horizon", subtitle: "Paris • Night Cinematography" },
    { image: "https://img.b2bpic.net/free-photo/pisces-portrait-beautiful-woman_23-2149275085.jpg", title: "Alexander McQueen — Shadow Play", subtitle: "Paris • Fashion Week Directing" },
    { image: "https://img.b2bpic.net/free-photo/monochromatic-urban-minimal-landscape_23-2151012385.jpg", title: "Celine — Brutalist Canvas", subtitle: "Milan • Architectural Film" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/contact.webp", title: "Jacquemus — Sun & Form", subtitle: "Southern France • Campaign Film" },
    { image: "https://img.b2bpic.net/free-photo/blank-stationery-set-corporate-identity-template_93675-130793.jpg", title: "Hermès — Interior Sanctuary", subtitle: "Paris • Spatial Design & Film" },
    { image: "https://img.b2bpic.net/free-photo/high-fashion-look-glamor-closeup-portrait-beautiful-sexy-stylish-blond-young-woman-model-with-bright-makeup-red-lips-with-perfect-sunbathed-clean-skin-with-jewelery-outdoors-vogue-style_158538-13494.jpg", title: "Vogue Italia — Editorial Cover", subtitle: "Milan • Fashion Photography" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/avatar.webp", title: "Jil Sander — Pure Geometry", subtitle: "Milan • Minimal Lookbook" },
    { image: "https://img.b2bpic.net/free-photo/view-black-white-light-projector-theatre_23-2151184681.jpg", title: "Studio 31 — Technical Directing", subtitle: "Paris • High-Speed Phantom Reel" },
    { image: "https://img.b2bpic.net/free-photo/young-handsome-businessman-black-shirt-black-suit_158595-4801.jpg", title: "Moncler — Urban Glacier", subtitle: "Global • Winter Campaign" },
    { image: "https://img.b2bpic.net/free-photo/gold-textured-background_53876-32395.jpg", title: "Cartier — Refraction & Light", subtitle: "Paris • Commercial Direction" },
    { image: "https://img.b2bpic.net/free-photo/side-view-afro-american-man-topless-man-curly-haires-woman-suit-bending-bodies-back-while-rehearsing-dance-movement-isolated-black-studio_8353-12395.jpg", title: "Versace — Backstage Uncut", subtitle: "Milan • Documentary Short" },
  ];

  const serviceItems = [
    {
      title: "Maison Margiela — Haute Couture Film",
      description: "Cinematic showcase capturing avant-garde silhouettes, craftsmanship, and nocturnal runway moments in Paris.",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp?_wi=3",
      href: "#contact",
    },
    {
      title: "Prada — Winter Collection Campaign",
      description: "High-fashion editorial motion capture and environmental storytelling set in Milan's historic architecture.",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp?_wi=3",
      href: "#contact",
    },
    {
      title: "Acne Studios — Spatial & Visual Vision",
      description: "Artistic direction blending raw brutalist architecture with fluid movement and experimental lighting design.",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp?_wi=3",
      href: "#contact",
    },
    {
      title: "Bottega Veneta — Craft & Form Series",
      description: "Documentary series exploring artisanal leather work, tactile textures, and heritage Italian craftsmanship.",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp?_wi=3",
      href: "#contact",
    },
    {
      title: "Saint Laurent — Nocturne Film",
      description: "Atmospheric night photography and narrative short film capturing modern Parisian youth culture and elegance.",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp?_wi=3",
      href: "#contact",
    },
    {
      title: "VFX & Digital Artistry — Future Canvas",
      description: "Photorealistic 3D environment composition, digital twin generation, and surreal visual effects for cinema.",
      imageSrc: "https://img.b2bpic.net/free-photo/fantastic-view-night-city_23-2148184241.jpg?_wi=2",
      href: "#contact",
    },
    {
      title: "Runway & Multicam Live Broadcast",
      description: "Immersive multi-camera fashion show broadcast production with real-time color mapping for Paris Fashion Week.",
      imageSrc: "https://img.b2bpic.net/free-photo/welldressed-young-woman-turban-looking-away-studio-shot-graceful-female-model-isolated-pink-background_197531-25919.jpg?_wi=2",
      href: "#contact",
    },
    {
      title: "TAP Reel 2027 — Global Retrospective",
      description: "Curated compilation of international campaigns, sound design compositions, and creative direction from Paris & Milan.",
      imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp?_wi=3",
      href: "#contact",
    },
  ];

  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <CornerGlowBackground position="fixed" />

      {/* 1. Liquid Glass Carousel */}
      <SectionTransition pattern="pixels">
        <div id="carousel" data-section="carousel">
          <LiquidGlassCarousel items={carouselItems} />
        </div>
      </SectionTransition>

      {/* 3. Curved Project Strip */}
      <SectionTransition pattern="pixels">
        <div id="services" data-section="services">
          <CurvedProjectReel
            tag="Capabilities"
            title="Services & Craft"
            description="Full-spectrum creative production for global fashion, luxury, and cultural brands — executed with cinematic rigor from concept to delivery."
            items={serviceItems}
          />
        </div>
      </SectionTransition>

      {/* 4. Contact */}
      <SectionTransition pattern="pixels">
        <div id="contact" data-section="contact">
          <ContactSplitFormParallax
            textAnimation="fade"
            tag="Inquiries"
            title="Start a Project"
            description="Reach out to our Paris or Milan studios to discuss upcoming productions, creative direction, or collaborations."
            inputs={[
              { name: "name", type: "text", placeholder: "Name", required: true },
              { name: "email", type: "email", placeholder: "Email", required: true },
              { name: "company", type: "text", placeholder: "Company / Brand (Optional)" },
            ]}
            textarea={{ name: "message", placeholder: "Project details & timelines...", rows: 5, required: true }}
            buttonText="Send Inquiry"
            imageSrc="https://storage.googleapis.com/webild/default/templates/creative-portfolio/contact.webp?_wi=2"
          />
        </div>
      </SectionTransition>

      {/* 5. Footer */}
      <FooterMinimal
        brand="Team A Productions"
        copyright="© 2027 Team A Productions. Operated by TAP INTERNATIONAL. All rights reserved."
        socialLinks={[
          { icon: "Instagram", href: "https://www.instagram.com/team_a_productions/" },
          { icon: "REDnote", href: "https://www.xiaohongshu.com/user/profile/5e639a010000000001007f24" },
        ]}
      />
    </StyleProvider>
  );
}
