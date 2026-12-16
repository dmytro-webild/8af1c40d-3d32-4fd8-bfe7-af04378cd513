import { StyleProvider } from "@/components/ui/StyleProvider";
import NavbarFloatingLogo from "@/components/ui/NavbarFloatingLogo";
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
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/avatar.webp" },
    { imageSrc: "photo://architectural photography interior minimal composition" },
    { imageSrc: "photo://sports technology athlete raw motion captured" },
    { imageSrc: "photo://beverage product shoot luxury bottle studio lighting" },
    { imageSrc: "photo://fashion model portrait editorial studio backdrop" },
    { imageSrc: "photo://urban architecture night city skyline geometric shadows" },
    { imageSrc: "photo://modern minimalist workspace design desktop setup" },
    { imageSrc: "photo://abstract geometric 3d visual art composition" },
  ];

  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <CornerGlowBackground position="fixed" />

      <NavbarFloatingLogo
        logo="Team A Productions"
        logoImageSrc="https://storage.googleapis.com/webild/default/templates/creative-portfolio/avatar.webp"
        navItems={[
          { name: "Work", href: "#work" },
          { name: "Photo Wall", href: "#photo-wall" },
          { name: "Carousel", href: "#carousel" },
          { name: "Services", href: "#services" },
          { name: "Contact", href: "#contact" },
        ]}
        ctaButton={{ text: "Contact", href: "#contact" }}
      />

      <HeroWorkScrollStack
        textAnimation="fade"
        title="Design that"
        titleHighlight="commands attention."
        description="Design engineered for performance, not just aesthetics."
        descriptionMuted="I craft every visual touchpoint your brand needs to capture attention and convert it into revenue."
        primaryButton={{
          text: "Book a call with me",
          href: "#contact",
          avatarSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/avatar.webp",
          avatarLabel: "You",
        }}
        sectionTag="Selected Work"
        sectionTitle="Projects That Speak for Themselves"
        sectionDescription="A curated selection of design work that drove real business results for ambitious brands."
        items={[
          {
            title: "HydroFlow Product Launch",
            description: "Beverage brand shoot. Every frame engineered to sell.",
            imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp?_wi=3",
            tag: "Product Shot",
          },
          {
            title: "Webild Athlete Campaign",
            description: "Sports tech shoot. Wearables captured in raw motion.",
            imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp?_wi=3",
            tag: "Photography",
          },
          {
            title: "Maru Residence",
            description: "Architectural interior shoot. Minimal compositions.",
            imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp?_wi=3",
            tag: "Interior Design",
          },
        ]}
        secondaryButton={{ text: "View all my projects", href: "#carousel" }}
      />

      <div id="photo-wall" data-section="photo-wall" className="w-full h-screen min-h-[600px] relative overflow-hidden">
        <SectionTransition pattern="pixels" rows={2} columns={14} className="h-full">
          <EndlessImageWall items={photoWallItems} className="h-full" />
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
          ]}
          ctaButton={{
            text: "Book a call with me",
            href: "#contact",
            avatarSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/avatar.webp",
            avatarLabel: "You",
          }}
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
