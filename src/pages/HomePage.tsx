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
    { imageSrc: "https://img.b2bpic.net/free-photo/colleagues-discussing-new-ideas-business-meeting_176420-5036.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/modern-comfortable-workplace-home-there-are-computer-laptop-table_613910-13270.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/woman-holding-professional-camera-lens_23-2148565528.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-woman-posing-with-flowy-red-dress_23-2149020804.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/fashionable-woman-with-long-brown-hair-shiny-costume-posing-grey-wall_613910-2829.jpg" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/videos.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/contact.webp?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/default/templates/creative-portfolio/avatar.webp?_wi=2" },
    { imageSrc: "https://img.b2bpic.net/free-photo/elegant-minimal-interior-design_23-2151913231.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/full-length-portrait-muscular-half-naked-sportsman_171337-9448.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/liquor-bottle_176474-6078.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/full-shot-women-working-together_23-2150506117.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/young-woman-portrait-with-overexposed-moving-style_23-2149495257.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/full-shot-women-doing-pilates-together_23-2150830145.jpg" },
    { imageSrc: "https://img.b2bpic.net/free-photo/high-angle-shot-female-leaning-white-wall-building-with-black-floor_181624-20509.jpg" },
  ];

  const carouselItems = [
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252029-umgl8prm.jpg", title: "Maison Margiela — Haute Couture Film", subtitle: "Paris • Direction & Cinematography" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252032-jf71izjc.jpg", title: "Prada — Winter Collection", subtitle: "Milan • Campaign Production" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252033-i0d6p8bp.jpg", title: "Acne Studios — Spatial Vision", subtitle: "Paris • Art Direction & Film" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437252034-23yhu15b.jpg", title: "Bottega Veneta — Craft & Form", subtitle: "Milan • Documentary Series" },
  ];

  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <PhotoCountLoader images={loaderImages} />

      <div id="dot-repel" data-section="dot-repel">
        <DotRepelText lines={["TEAM A", "PRODUCTIONS"]} />
      </div>

      <div id="carousel" data-section="carousel" className="bg-white">
        <SectionTransition pattern="pixels" rows={5} columns={14}>
          <LiquidGlassCarousel items={carouselItems} lensColor="#ffffff" className="bg-white" />
        </SectionTransition>
      </div>

      <div id="photo-wall" data-section="photo-wall" className="w-full h-screen min-h-[600px] relative overflow-hidden bg-white">
        <SectionTransition pattern="pixels" rows={5} columns={14} className="h-full">
          <EndlessImageWall
            items={photoWallItems}
            className="h-full bg-white"
          />
        </SectionTransition>
      </div>

      <div id="services" data-section="services" className="bg-white">
        <FeaturesBentoGridCta
          textAnimation="fade"
          tag="Capabilities"
          title="Services & Craft"
          description="Full-spectrum creative production for global fashion, luxury, and cultural brands — executed with cinematic rigor from concept to delivery."
          features={[
            {
              title: "01. COMMERCIAL CAMPAIGNS",
              description: "Brand campaigns, commercial photography, and visual content for international brands.",
              imageSrc: "https://img.b2bpic.net/free-photo/business-woman-classy-suit-studio_1303-13813.jpg",
            },
            {
              title: "02. TV COMMERCIALS & FILM",
              description: "TV commercials, brand films, and cinematic advertising productions.",
              imageSrc: "https://img.b2bpic.net/free-photo/man-developing-photos-side-view_23-2149893829.jpg",
            },
            {
              title: "03. FASHION & EDITORIAL",
              description: "Fashion campaigns, editorial photography, and visual storytelling for fashion publications and brands.",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-stylish-brunette-girl-with-bob-hair-red-lips-look-confident-posing-camera-white-background-fashion-girl_574295-4472.jpg",
            },
            {
              title: "04. LUXURY CAMPAIGNS",
              description: "Premium advertising campaigns and sophisticated visual productions for luxury houses and high-end brands.",
              imageSrc: "https://img.b2bpic.net/free-photo/expensive-golden-ring-with-white-powder-background_23-2150347048.jpg",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact" className="bg-white">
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
          imageSrc="https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437034527-ougysf6m.jpg"
        />
      </div>

      <FooterMinimal
        inquiryText="For inquiries & collaborations:"
        email="business@team-a-productions.fr"
        copyright="© 2027 Team A Productions. Operated by TAP INTERNATIONAL. All rights reserved."
        socialLinks={[
          { icon: "Instagram", href: "https://www.instagram.com/team_a_productions/" },
          { icon: "REDnote", href: "https://www.xiaohongshu.com/user/profile/5e639a010000000001007f24" },
        ]}
      />
    </StyleProvider>
  );
}
