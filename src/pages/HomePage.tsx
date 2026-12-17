import { StyleProvider } from "@/components/ui/StyleProvider";
import SectionTransition from "@/components/showcase/SectionTransition";
import EndlessImageWall from "@/components/animation/EndlessImageWall";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import HeroWorkScrollStack from "@/components/sections/hero/HeroWorkScrollStack";
import FeaturesBentoGridCta from "@/components/sections/features/FeaturesBentoGridCta";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";
import SelectedCollaborations from "@/components/sections/social-proof/SelectedCollaborations";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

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
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606179-ubg0tyy3.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606182-caguen4i.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606184-b01pvj03.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606185-md7a3b3m.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606186-jwftpnf6.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868358-uvo28m3b.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868361-qr6tat3c.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868363-6jqxnpl9.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868365-sr4xymrf.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868368-q9b89aqx.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031197-g5ia6mpt.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031201-ny7q8ayn.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031203-0t0c6cza.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031206-im3qjkxh.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031207-1xjurwih.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181111-vah4y6mb.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181114-suqrt1d3.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181116-yuyckwa7.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181117-3eqsn9g2.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181119-3jya0v3p.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316577-qrw05x9t.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316580-1lb8o9hp.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316581-y6o15mvz.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316583-3smu3ku3.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316585-u0vtt0te.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520428987-24i41lce.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520428990-x25uqkhc.jpg", title: "A MEANS MORE THAN ONE MEANING", subtitle: "PARIS / MILAN — WORKING WORLDWIDE" },
  ];

  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <HeroWorkScrollStack
        textAnimation="fade"
        heroAnimationDelay={0}
        title="TEAM A PRODUCTIONS"
        slogan="A MEANS MORE THAN ONE MEANING."
        location="FROM PARIS / MILAN"
      />

      <SectionTransition id="carousel" data-section="carousel" pattern="pixels" rows={5} columns={14} className="bg-transparent">
        <LiquidGlassCarousel items={carouselItems} lensColor="#ffffff" className="bg-transparent" />
      </SectionTransition>

      <SectionTransition id="photo-wall" data-section="photo-wall" pattern="pixels" rows={5} columns={14} className="w-full h-screen min-h-[600px] relative overflow-hidden bg-transparent">
        <EndlessImageWall
          items={photoWallItems}
          centerHeadlineLine1="WHAT WE DO"
          centerHeadlineLine2="WE DO WORLDWIDE."
          centerSubtext="Hold and drag to explore."
          className="h-full"
        />
      </SectionTransition>

      <div id="services" data-section="services" className="bg-transparent">
        <FeaturesBentoGridCta
          textAnimation="fade"
          tag="CAPABILITIES"
          title="CREATIVE PRODUCTION"
          description="We bring ideas into focus through film, photography and image-making. Working across Paris, Milan and international locations, we produce campaigns and visual stories from the first brief to the final frame."
          features={[
            {
              title: "01. COMMERCIAL CAMPAIGNS",
              description: "Campaigns shaped around a clear creative vision, from the first brief to the final images.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345177-sakmi4vn.mp4",
            },
            {
              title: "02. FILM & MOVING IMAGE",
              description: "Films that give brands a point of view — from commercials and brand films to moving-image stories.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345184-cgd977kx.mp4",
            },
            {
              title: "03. FASHION & EDITORIAL",
              description: "Distinctive imagery for fashion brands and publications, with a strong sense of style, character and atmosphere.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345190-ixwls1i0.mp4",
            },
            {
              title: "04. LUXURY & BRAND IMAGERY",
              description: "A considered approach to image-making, where every material, detail and frame matters.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345196-umqei3tf.jpg",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact" className="bg-transparent">
        <ContactSplitFormParallax
          textAnimation="fade"
          tag="INQUIRIES"
          title="HAVE SOMETHING IN MIND?"
          description="Tell us what you're working on. A project, an early idea, or simply a conversation — we'd be glad to hear about it."
          inputs={[
            { name: "name", type: "text", placeholder: "Name", required: true },
            { name: "email", type: "email", placeholder: "Email", required: true },
            { name: "company", type: "text", placeholder: "Company / Brand" },
          ]}
          textarea={{ name: "message", placeholder: "Tell us about your project", rows: 5, required: true }}
          buttonText="SEND INQUIRY"
          imageSrc="https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797437034527-ougysf6m.jpg"
        />
      </div>

      <div id="collaborations" data-section="collaborations" className="bg-transparent">
        <SelectedCollaborations />
      </div>

      <FooterMinimal
        brand="PARIS / MILAN"
        copyright={
          <div className="flex flex-col gap-1 text-center md:text-left">
            <p className="text-[#000000] font-normal text-sm md:text-base m-0">
              For projects, partnerships or just a conversation:{" "}
              <a
                href="mailto:business@team-a-productions.fr"
                className="text-[#000000] no-underline hover:no-underline"
                style={{ textDecoration: "none" }}
              >
                business@team-a-productions.fr
              </a>
            </p>
            <p className="text-[#666666] font-normal text-sm md:text-base m-0">
              Behind every great project is a good collaboration. We look forward to what’s next.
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
