import { StyleProvider } from "@/components/ui/StyleProvider";
import SectionTransition from "@/components/showcase/SectionTransition";
import EndlessImageWall from "@/components/animation/EndlessImageWall";
import LiquidGlassCarousel from "@/components/library/osmo/sliders/LiquidGlassCarousel";
import DotRepelText from "@/components/showcase/DotRepelText";
import FeaturesBentoGridCta from "@/components/sections/features/FeaturesBentoGridCta";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";
import SelectedCollaborations from "@/components/sections/social-proof/SelectedCollaborations";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

export default function HomePage() {
  const photoWallItems = [
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036547-k36tc6ky.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036551-rroqk79o.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036553-niavuk9r.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036555-krb6r5jo.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523036557-wstf7gkt.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334609-wlg4kr6a.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334611-yf58ufrp.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334613-ohtnj8qp.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334615-id2dguja.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523334617-rf4lwdcv.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574353-f3h5qyey.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574356-we9g99sl.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574358-2xgrokk1.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574359-u87vibd4.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797523574360-d4cs6ghi.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817876-93a58tns.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817878-cv5pig0s.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817879-wrx6wy2i.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817880-t3u5juin.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797524817881-77z5fio8.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082640-endvt8ui.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082642-63s8geat.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082643-sicuyofg.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082644-sdofg4fv.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527082645-utwyd3kg.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235050-mj467v8r.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235052-bd2fg80t.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235052-hwr763yg.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235053-m45kwh4u.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527235053-t7osx3f9.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377367-5hc3p4e1.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377368-mg6mla4t.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377369-w9nrax4o.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377369-kyrwnw45.jpg?_wi=2" },
    { imageSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797527377370-vl8e1egv.jpg?_wi=2" },
  ];

  const carouselItems = [
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606179-ubg0tyy3.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606182-caguen4i.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606184-b01pvj03.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606185-md7a3b3m.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519606186-jwftpnf6.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868358-uvo28m3b.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868361-qr6tat3c.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868363-6jqxnpl9.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868365-sr4xymrf.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797519868368-q9b89aqx.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031197-g5ia6mpt.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031201-ny7q8ayn.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031203-0t0c6cza.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031206-im3qjkxh.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520031207-1xjurwih.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181111-vah4y6mb.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181114-suqrt1d3.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181116-yuyckwa7.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181117-3eqsn9g2.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520181119-3jya0v3p.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316577-qrw05x9t.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316580-1lb8o9hp.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316581-y6o15mvz.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316583-3smu3ku3.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
    { image: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797520316585-u0vtt0te.jpg", title: "PEOPLE FIRST. ALWAYS.", subtitle: '"A" means more than one meaning.' },
  ];

  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <div id="dot-repel" data-section="dot-repel">
        <DotRepelText lines={["TEAM A PRODUCTIONS", "FROM", "PARIS / MILAN"]} />
      </div>

      <SectionTransition id="carousel" data-section="carousel" pattern="pixels" rows={5} columns={14} className="bg-transparent">
        <LiquidGlassCarousel items={carouselItems} lensColor="#ffffff" className="bg-transparent" />
      </SectionTransition>

      <SectionTransition id="photo-wall" data-section="photo-wall" pattern="pixels" rows={5} columns={14} className="w-full h-screen min-h-[600px] relative overflow-hidden bg-transparent">
        <EndlessImageWall
          items={photoWallItems}
          centerHeadlineLine1="WHAT WE DO ?"
          centerHeadlineLine2="WE DO WORLDWIDE."
          centerSubtext="Hold and drag to explore."
          className="h-full"
        />
      </SectionTransition>

      <div id="collaborations" data-section="collaborations" className="bg-transparent">
        <SelectedCollaborations />
      </div>

      <div id="services" data-section="services" className="bg-transparent">
        <FeaturesBentoGridCta
          textAnimation="fade"
          tag="team a"
          title="CREATIVE PRODUCTION"
          description="From the first creative conversation to the final frame, Team A Productions brings ideas to life through creative development, production and visual storytelling. Based in Paris and Milan, we collaborate with international brands, agencies, artists and creative teams to produce campaigns, films and imagery across different markets and cultures."
          features={[
            {
              title: "BRAND CAMPAIGNS & VISUAL CONTENT",
              description: "We create visual campaigns and content for brands, from the initial creative direction to the final images. Working with photographers and creative teams, we bring each brand's ideas to life through photography and visual storytelling.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797534934918-7iv2nwgf.mp4",
            },
            {
              title: "TVC & COMMERCIAL PRODUCTION",
              description: "From TV commercials to brand films, we produce moving images for brands across digital and film formats. We bring together directors, cinematographers and production crews to deliver each project from shoot to final edit.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797534924865-zfmcqxmg.mp4",
            },
            {
              title: "SHORT FILMS",
              description: "We produce short films built around stories and strong visual ideas. Working closely with directors and creative teams, we take projects from script development to filming and post-production.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345184-cgd977kx.mp4#_wi=2",
            },
            {
              title: "FASHION & EDITORIAL",
              description: "Based in Paris and Milan, we produce fashion editorials, cover stories and lookbooks. Working with local photographers, stylists, models and creative teams, we bring fashion projects to life in both cities.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797440345190-ixwls1i0.mp4",
            },
            {
              title: "MUSIC VIDEOS & ARTIST PROJECTS",
              description: "Working with local directors and artists, we produce music videos from concept to final edit. With our own production and post-production team, we collaborate with talent from the French music scene to create distinctive visual projects.",
              videoSrc: "https://storage.googleapis.com/webild/users/user_3NYIFiJ2O89RvTUHWn3q9ujUnym/uploaded-1797534833412-sma32lna.mp4",
            },
          ]}
        />
      </div>

      <div id="contact" data-section="contact" className="bg-transparent">
        <ContactSplitFormParallax
          textAnimation="fade"
          tag="INQUIRIES"
          title="HAVE SOMETHING IN MIND?"
          description="Tell us what you're working on. A project, an early idea, or simply a conversation, we'd be glad to hear about it."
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
              © 2027 Team A Productions Paris & Milan. Operated by TAP INTERNATIONAL. All rights reserved.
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
