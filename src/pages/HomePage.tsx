import { StyleProvider } from "@/components/ui/StyleProvider";
import SectionTransition from "@/components/showcase/SectionTransition";
import EndlessImageWall from "@/components/animation/EndlessImageWall";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import DotRepelText from "@/components/showcase/DotRepelText";
import PhotoCountLoader from "@/components/showcase/PhotoCountLoader";
import FeaturesBentoGridCta from "@/components/sections/features/FeaturesBentoGridCta";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

export default function HomePage() {
  const loaderImages = [
    "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252029-umgl8prm.jpg",
    "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252032-jf71izjc.jpg",
    "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252033-i0d6p8bp.jpg",
    "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252034-23yhu15b.jpg",
    "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437034527-ougysf6m.jpg",
    "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-1.webp?_wi=2",
    "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-2.webp?_wi=2",
    "https://storage.googleapis.com/webild/default/templates/creative-portfolio/screen-3.webp?_wi=2",
  ];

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
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252029-umgl8prm.jpg", title: "MAISON MARGIELA — HAUTE COUTURE FILM", subtitle: "Paris • Direction & cinematography" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252032-jf71izjc.jpg", title: "PRADA — WINTER COLLECTION", subtitle: "Milan • Campaign production" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252033-i0d6p8bp.jpg", title: "ACNE STUDIOS — SPATIAL VISION", subtitle: "Paris • Art direction & film" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252034-23yhu15b.jpg", title: "BOTTEGA VENETA — CRAFT & FORM", subtitle: "Milan • Documentary series" },
  ];

  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <PhotoCountLoader images={loaderImages} />

      <div id="dot-repel" data-section="dot-repel">
        <DotRepelText lines={["TEAM A", "PRODUCTIONS"]} />
      </div>

      <div id="carousel" data-section="carousel" className="bg-transparent">
        <SectionTransition pattern="pixels" rows={5} columns={14}>
          <LiquidGlassCarousel items={carouselItems} lensColor="#ffffff" className="bg-transparent" />
        </SectionTransition>
      </div>

      <div id="photo-wall" data-section="photo-wall" className="w-full h-screen min-h-[600px] relative overflow-hidden bg-transparent">
        <SectionTransition pattern="pixels" rows={5} columns={14} className="h-full">
          <EndlessImageWall
            items={photoWallItems}
            className="h-full"
          />
        </SectionTransition>
      </div>

      <div id="services" data-section="services" className="bg-transparent">
        <FeaturesBentoGridCta
          textAnimation="fade"
          tag="CAPABILITIES"
          title="SERVICES & CRAFT"
          description="Full-spectrum creative production for global fashion, luxury, and cultural brands — executed with cinematic rigor from concept to delivery."
          features={[
            {
              title: "01. COMMERCIAL CAMPAIGNS",
              description: "Brand campaigns, commercial photography, and visual content for international brands.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345177-sakmi4vn.mp4",
            },
            {
              title: "02. TV COMMERCIALS & FILM",
              description: "TV commercials, brand films, and cinematic advertising productions.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345184-cgd977kx.mp4",
            },
            {
              title: "03. FASHION & EDITORIAL",
              description: "Fashion campaigns, editorial photography, and visual storytelling for fashion publications and brands.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345190-ixwls1i0.mp4",
            },
            {
              title: "04. LUXURY CAMPAIGNS",
              description: "Premium advertising campaigns and sophisticated visual productions for luxury houses and high-end brands.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345196-umqei3tf.jpg",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact" className="bg-transparent">
        <ContactSplitFormParallax
          textAnimation="fade"
          tag="INQUIRIES"
          title="START A PROJECT"
          description="Reach out to our Paris or Milan studios to discuss upcoming productions, creative direction, or collaborations."
          inputs={[
            { name: "name", type: "text", placeholder: "Name", required: true },
            { name: "email", type: "email", placeholder: "Email", required: true },
            { name: "company", type: "text", placeholder: "Company / brand (optional)" },
          ]}
          textarea={{ name: "message", placeholder: "Project details & timelines...", rows: 5, required: true }}
          buttonText="SEND INQUIRY"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437034527-ougysf6m.jpg"
        />
      </div>

      <FooterMinimal
        brand="PARIS / MILAN"
        copyright={
          <div className="flex flex-col gap-1 text-center md:text-left">
            <p className="text-[#000000] font-normal text-sm md:text-base m-0">
              For inquiries &amp; collaborations:{" "}
              <a
                href="mailto:business@team-a-productions.fr"
                className="text-[#000000] no-underline hover:no-underline"
                style={{ textDecoration: "none" }}
              >
                business@team-a-productions.fr
              </a>
            </p>
            <p className="text-[#999999] text-sm md:text-base m-0">
              © 2027 Team A Productions. Operated by TAP INTERNATIONAL. All rights reserved.
            </p>
          </div>
        }
        socialLinks={[
          { icon: "Instagram", href: "https://www.instagram.com/team_a_productions/" },
          { icon: "REDnote", href: "https://www.xiaohongshu.com/user/profile/5e639a010000000001007f24" },
        ]}
      />
    </StyleProvider>
  );
}
