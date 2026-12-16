import { StyleProvider } from "@/components/ui/StyleProvider";
import HeroWorkScrollStack from "@/components/sections/hero/HeroWorkScrollStack";
import SectionTransition from "@/components/showcase/SectionTransition";
import EndlessImageWall from "@/components/animation/EndlessImageWall";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import DotRepelText from "@/components/showcase/DotRepelText";
import ColumnWipeLoader from "@/components/showcase/ColumnWipeLoader";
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

  const carouselItems = [
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp", title: "Maison Margiela — Haute Couture Film", subtitle: "Paris • Direction & Cinematography" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp", title: "Prada — Winter Collection", subtitle: "Milan • Campaign Production" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp", title: "Acne Studios — Spatial Vision", subtitle: "Paris • Art Direction & Film" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp", title: "Bottega Veneta — Craft & Form", subtitle: "Milan • Documentary Series" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp", title: "Saint Laurent — Nocturne", subtitle: "Paris • Brand Film" },
    { image: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp", title: "TAP Reel 2027", subtitle: "Paris / Milan • Production Showcase" },
  ];

  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <ColumnWipeLoader />
      <CornerGlowBackground position="fixed" />

      <HeroWorkScrollStack
        textAnimation="fade"
        title="TEAM A PRODUCTIONS"
        slogan="A MEANS MORE THAN ONE MEANING."
        location="BASED IN PARIS AND MILAN"
      />

      <div id="photo-wall" data-section="photo-wall" className="w-full h-screen min-h-[600px] relative overflow-hidden">
        <SectionTransition pattern="pixels" rows={5} columns={14} className="h-full">
          <EndlessImageWall
            items={photoWallItems}
            className="h-full"
          />
        </SectionTransition>
      </div>

      <div id="dot-repel" data-section="dot-repel">
        <DotRepelText lines={["TEAM A", "PRODUCTIONS"]} />
      </div>

      <div id="carousel" data-section="carousel">
        <SectionTransition pattern="pixels" rows={5} columns={14}>
          <LiquidGlassCarousel items={carouselItems} />
        </SectionTransition>
      </div>

      <div id="services" data-section="services">
        <FeaturesBentoGridCta
          textAnimation="fade"
          tag="Capabilities"
          title="Services & Craft"
          description="Full-spectrum creative production for global fashion, luxury, and cultural brands — executed with cinematic rigor from concept to delivery."
          features={[
            { title: "Film & Motion", description: "Commercials, brand films, and documentary series with world-class cinematographic direction.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp?_wi=3" },
            { title: "Creative Direction", description: "Brand positioning, visual concepts, and art direction tailored for high-end international campaigns.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp?_wi=3" },
            { title: "Executive Production", description: "Seamless end-to-end production logistics, talent sourcing, and location management in Paris & Milan.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp?_wi=3" },
            { title: "Post-Production & Sound", description: "Editorial cutting, color grading, visual effects, and bespoke sound design for cinematic release.", imageSrc: "https://img.b2bpic.net/free-photo/kraft-paper-office-supplies_23-2147788372.jpg" },
          ]}
        />
      </div>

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
