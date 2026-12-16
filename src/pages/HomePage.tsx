import { StyleProvider } from "@/components/ui/StyleProvider";
import HeroWorkScrollStack from "@/components/sections/hero/HeroWorkScrollStack";
import SectionTransition from "@/components/showcase/SectionTransition";
import EndlessImageWall from "@/components/animation/EndlessImageWall";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import FeaturesBentoGridCta from "@/components/sections/features/FeaturesBentoGridCta";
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
    { imageSrc: "https://img.b2bpic.net/free-photo/welldressed-young-woman-turban-looking-away-studio-shot-graceful-female-model-isolated-pink-background_197531-25919.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/fantastic-view-night-city_23-2148184241.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/side-view-computer-screen-office-workspace_23-2148821932.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/technology-phone-wallpaper-abstract-digital-design-black-blue-tone_53876-160337.jpg" },
  ];

  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <CornerGlowBackground position="fixed" />

      <HeroWorkScrollStack
        textAnimation="fade"
        title="Team A Productions"
        titleHighlight="based in paris&milan"
        firstLine="A means more than one meaning."
        secondLine="An independent creative production house based in Paris, working across fashion, luxury, advertising, and film. One vision. Multiple perspectives. Endless possibilities."
      />

      <div id="photo-wall" data-section="photo-wall" className="w-full h-screen min-h-[600px] relative overflow-hidden">
        <SectionTransition pattern="pixels" rows={2} columns={14} className="h-full">
          <EndlessImageWall
            items={photoWallItems}
            tag="Interactive Archive"
            title="Drag to Explore"
            description="Click and drag in any direction to navigate through our visual portfolio."
            className="h-full"
          />
        </SectionTransition>
      </div>

      <div id="carousel" data-section="carousel">
        <SectionTransition pattern="pixels" rows={5} columns={14}>
          <LiquidGlassCarousel />
        </SectionTransition>
      </div>

      <div id="services" data-section="services">
        <FeaturesBentoGridCta
          textAnimation="fade"
          tag="Services"
          title="What I Bring to the Table"
          description="End-to-end creative services designed to make your brand impossible to ignore — from the first frame to the final pixel."
          features={[
            { title: "Product Design", description: "User-centered interfaces for apps and SaaS products. From wireframe to pixel-perfect UI.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp?_wi=3" },
            { title: "Website", description: "Conversion-focused websites that look sharp and perform. Responsive design that turns traffic into revenue.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp?_wi=3" },
            { title: "Videos", description: "Brand films and product videos engineered for engagement. Story-driven visuals that convert viewers.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp?_wi=3" },
            { title: "Brand Identity", description: "Cohesive visual identity systems, typography, and assets engineered to leave a lasting impression.", imageSrc: "https://img.b2bpic.net/free-photo/kraft-paper-office-supplies_23-2147788372.jpg" },
          ]}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitFormParallax
          textAnimation="fade"
          tag="Get in Touch"
          title="Let's Build"
          description="Have a project in mind? Drop me a message and I'll get back to you within 24 hours."
          inputs={[
            { name: "name", type: "text", placeholder: "Your name", required: true },
            { name: "email", type: "email", placeholder: "Your email", required: true }
          ]}
          textarea={{ name: "message", placeholder: "Tell me about your project...", rows: 5, required: true }}
          buttonText="Send Message"
          imageSrc="https://storage.googleapis.com/webild/default/templates/creative-portfolio/contact.webp?_wi=2"
        />
      </div>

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
