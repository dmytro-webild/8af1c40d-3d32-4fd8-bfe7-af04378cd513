import { StyleProvider } from "@/components/ui/StyleProvider";
import HeroWorkScrollStack from "@/components/sections/hero/HeroWorkScrollStack";
import SectionTransition from "@/components/showcase/SectionTransition";
import EndlessImageWall from "@/components/animation/EndlessImageWall";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import CurvedProjectReel from "@/components/showcase/CurvedProjectReel";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";
import CornerGlowBackground from "@/components/ui/CornerGlowBackground";

export default function HomePage() {
  const photoWallItems = [
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/contact.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/avatar.webp?_wi=2" },
    { imageSrc: "https://img.b2bpic.net/free-photo/elegant-minimal-interior-design_23-2151913231.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/full-length-portrait-muscular-half-naked-sportsman_171337-9448.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/liquor-bottle_176474-6078.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/welldressed-young-woman-turban-looking-away-studio-shot-graceful-female-model-isolated-pink-background_197531-25919.jpg?_wi=1" },
    { imageSrc: "https://img.b2bpic.net/free-photo/fantastic-view-night-city_23-2148184241.jpg?_wi=1" },
    { imageSrc: "https://img.b2bpic.net/free-photo/side-view-computer-screen-office-workspace_23-2148821932.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/technology-phone-wallpaper-abstract-digital-design-black-blue-tone_53876-160337.jpg" },
  ];

  const carouselItems = [
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp", title: "Maison Margiela — Haute Couture Film", subtitle: "Paris • Direction & Cinematography" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp", title: "Prada — Winter Collection", subtitle: "Milan • Campaign Production" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp", title: "Acne Studios — Spatial Vision", subtitle: "Paris • Art Direction & Film" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp", title: "Bottega Veneta — Craft & Form", subtitle: "Milan • Documentary Series" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp", title: "Saint Laurent — Nocturne", subtitle: "Paris • Brand Film" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp", title: "TAP Reel 2027", subtitle: "Paris / Milan • Production Showcase" },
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

      {/* 1. Main Homepage Headline */}
      <HeroWorkScrollStack
        textAnimation="fade"
        title="TEAM A PRODUCTIONS"
        slogan="A MEANS MORE THAN ONE MEANING."
        location="BASED IN PARIS AND MILAN"
      />

      {/* 2. Liquid Glass Carousel */}
      <div id="carousel" data-section="carousel">
        <SectionTransition pattern="pixels" rows={6} columns={16}>
          <LiquidGlassCarousel items={carouselItems} />
        </SectionTransition>
      </div>

      {/* 3. Draggable Photo Wall */}
      <div id="photo-wall" data-section="photo-wall" className="w-full h-screen min-h-[600px] relative overflow-hidden">
        <SectionTransition pattern="pixels" rows={6} columns={16} className="h-full">
          <EndlessImageWall
            items={photoWallItems}
            className="h-full"
          />
        </SectionTransition>
      </div>

      {/* 4. Curved Project Strip */}
      <div id="services" data-section="services">
        <SectionTransition pattern="pixels" rows={6} columns={16}>
          <CurvedProjectReel
            tag="Capabilities"
            title="Services & Craft"
            description="Full-spectrum creative production for global fashion, luxury, and cultural brands — executed with cinematic rigor from concept to delivery."
            items={serviceItems}
          />
        </SectionTransition>
      </div>

      {/* 5. Contact */}
      <div id="contact" data-section="contact">
        <SectionTransition pattern="pixels" rows={6} columns={16}>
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
        </SectionTransition>
      </div>

      {/* 6. Footer */}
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
