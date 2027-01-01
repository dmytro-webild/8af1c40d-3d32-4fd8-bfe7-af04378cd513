import { StyleProvider } from "@/components/ui/StyleProvider";
import EndlessImageWall from "@/components/animation/EndlessImageWall";
import FeaturesBentoGridCta from "@/components/sections/features/FeaturesBentoGridCta";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";
import SelectedCollaborations from "@/components/sections/social-proof/SelectedCollaborations";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

export default function HomePage() {
  return (
    <StyleProvider siteBackground="mosaicGrid" heroBackground="none" buttonVariant="stagger">
      <section
        id="photo-wall"
        data-section="photo-wall"
        aria-label="Interactive draggable photo wall"
        className="w-full h-svh min-h-[600px] relative overflow-hidden bg-transparent"
      >
        <EndlessImageWall drift={10} className="h-full" />
      </section>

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
