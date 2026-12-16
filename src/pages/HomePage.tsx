import { StyleProvider } from "@/components/ui/StyleProvider";
import HeroWorkScrollStack from "@/components/sections/hero/HeroWorkScrollStack";
import FeaturesBentoGridCta from "@/components/sections/features/FeaturesBentoGridCta";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";
import PixelLoader from "@/components/showcase/PixelLoader";
import EndlessImageWall from "@/components/animation/EndlessImageWall";

export default function HomePage() {
  return (
<StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
        <PixelLoader columns={14} />

        <HeroWorkScrollStack
          textAnimation="fade"
          heroAnimationDelay={1.5}
          title="TEAM A PRODUCTIONS"
          titleHighlight="based in paris & milan"
          description="Design engineered for performance, not just aesthetics."
          descriptionMuted="I craft every visual touchpoint your brand needs to capture attention and convert it into revenue."
          sectionTag="Selected Work"
          sectionTitle="Projects That Speak for Themselves"
          sectionDescription="A curated selection of design work that drove real business results for ambitious brands."
          items={[
            {
              title: "HydroFlow Product Launch",
              description: "Beverage brand shoot. Every frame engineered to sell.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp?_wi=1",
              tag: "Product Shot",
            },
            {
              title: "Webild Athlete Campaign",
              description: "Sports tech shoot. Wearables captured in raw motion.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp?_wi=1",
              tag: "Photography",
            },
            {
              title: "Maru Residence",
              description: "Architectural interior shoot. Minimal compositions.",
              imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp?_wi=1",
              tag: "Interior Design",
            },
          ]}
          secondaryButton={{ text: "View all my projects", href: "#" }}
        />

        <div id="gallery" data-section="gallery" className="relative w-full h-screen min-h-[650px] overflow-hidden my-0">
          <EndlessImageWall
            items={[
              { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp?_wi=2" },
              { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp?_wi=2" },
              { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp?_wi=2" },
              { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/photography.webp?_wi=1" },
              { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp?_wi=1" },
              { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp?_wi=1" },
              { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp?_wi=1" },
              { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/contact.webp?_wi=1" },
            ]}
            drift={10}
            className="w-full h-full"
          />
          <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-6 bg-gradient-to-b from-background/70 via-background/20 to-background/70">
            <div className="flex flex-col items-center text-center gap-3 max-w-2xl backdrop-blur-md bg-background/60 border border-border/40 p-8 md:p-10 rounded-3xl shadow-2xl">
              <div className="px-3 py-1 text-sm card rounded-full w-fit border border-border/40">
                <p className="font-medium text-xs tracking-wider uppercase text-foreground/80">Interactive Archive</p>
              </div>
              <h2 className="text-4xl md:text-6xl 2xl:text-7xl font-semibold leading-tight bg-linear-to-r from-foreground to-primary-cta bg-clip-text text-transparent">
                Infinite Visual Showcase
              </h2>
              <p className="text-base md:text-lg text-foreground/70 max-w-xl">
                Drag anywhere to explore our gallery of brand imagery, design systems, and visual productions.
              </p>
            </div>
          </div>
        </div>

        <div id="services" data-section="services">
          <FeaturesBentoGridCta
            textAnimation="fade"
            tag="Services"
            title="What I Bring to the Table"
            description="End-to-end creative services designed to make your brand impossible to ignore — from the first frame to the final pixel."
            features={[
              { title: "Photography", description: "Art-directed shoots that capture your brand's personality. Every image is color-graded and built to stop the scroll.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/photography.webp?_wi=2" },
              { title: "Product Design", description: "User-centered interfaces for apps and SaaS products. From wireframe to pixel-perfect UI — intuitive experiences that keep users coming back.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/product-design.webp?_wi=2" },
              { title: "Website", description: "Conversion-focused websites that look sharp and perform. Clean layouts, strategic CTAs, and responsive design that turns traffic into revenue.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/website.webp?_wi=2" },
              { title: "Videos", description: "Brand films and product videos engineered for engagement. Story-driven visuals that convert viewers into customers.", imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp?_wi=2" },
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
            ctaLinks={[
              { icon: "Video", label: "Book a Call", href: "#" },
            ]}
          />
        </div>

        
      </StyleProvider>
  );
}
