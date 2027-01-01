import { StyleProvider } from "@/components/ui/StyleProvider";
import EndlessImageWall from "@/components/animation/EndlessImageWall";
import LanyardBadge, { type LanyardAnchorConfig } from "@/components/animation/LanyardBadge";
import FeaturesBentoGridCta from "@/components/sections/features/FeaturesBentoGridCta";
import ContactSplitFormParallax from "@/components/sections/contact/ContactSplitFormParallax";
import SelectedCollaborations from "@/components/sections/social-proof/SelectedCollaborations";
import FooterMinimal from "@/components/sections/footer/FooterMinimal";

const CONTACT_BADGE_ANCHOR: LanyardAnchorConfig = {
  x: 0.745,
  y: 0.678,
  imageAspectRatio: 1638 / 2048,
  ropeRatio: 0.048,
  minRope: 18,
  bottomMargin: 16,
  clipLength: 6,
  strapWidth: 2.8,
  dropSway: 14,
  shadowScale: 0.28,
  shadowOpacity: 0.52,
  restAngleDeg: -1.5,
  grabLift: 24,
  cardWeight: 0.28,
  dropFromTop: false,
  showAnchorLoop: true,
  passThroughStage: true,
  ryScale: 0.036,
  rxScale: 0.015,
  anchorLoopClassName:
    "h-[5px] w-[10px] -rotate-45 rounded-[1.5px] border border-white/15 bg-[#191816] shadow-[0_1px_2.5px_rgba(0,0,0,0.85)]",
  strapClassName: "stroke-[#1a1917]",
  strapHighlightClassName: "stroke-white/22",
  strapShadowClassName: "stroke-black/65 blur-[2px]",
  shadowClassName: "rounded-[2px] bg-black/75 blur-[6px]",
  edgeClassName: "rounded-[2px] bg-[#a39784]",
  surfaceClassName:
    "gap-0 rounded-[2px] border border-[#24201b]/20 bg-[linear-gradient(155deg,#efe8da_0%,#e3d9c7_55%,#d4c8b4_100%)] p-0 text-[#1a1714] shadow-[0_1px_2px_rgba(0,0,0,0.28)]",
  shadeClassName:
    "bg-[radial-gradient(135%_105%_at_var(--lx,50%)_var(--ly,12%),transparent_40%,color-mix(in_oklab,#181c22_28%,transparent)_100%)]",
  sheenClassName:
    "bg-[linear-gradient(118deg,transparent_34%,color-mix(in_oklab,white_16%,transparent)_46%,color-mix(in_oklab,white_4%,transparent)_53%,transparent_64%)] mix-blend-soft-light",
  rimClassName:
    "shadow-[inset_0_1px_0_rgba(255,255,255,0.52),inset_0_-1px_1px_rgba(24,20,16,0.18)]",
  clipNode: (
    <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 z-20 -translate-x-1/2">
      <span className="absolute -top-[6px] left-1/2 h-[14px] w-[2.8px] -translate-x-1/2 rounded-full bg-[#1a1917] shadow-[0.5px_0_0_rgba(255,255,255,0.16)]" />
      <span className="absolute top-[5px] left-1/2 flex size-[9px] -translate-x-1/2 items-center justify-center rounded-full bg-[radial-gradient(circle_at_35%_30%,#6e685f_0%,#34302b_58%,#191715_100%)] shadow-[0_1px_1.5px_rgba(0,0,0,0.45),inset_0_0.5px_0_rgba(255,255,255,0.3)]">
        <span className="size-[3.6px] rounded-full bg-[#141517] shadow-[inset_0_1px_1px_rgba(0,0,0,0.9)]" />
      </span>
    </div>
  ),
};

const PAPER_GRAIN_STYLE = {
  backgroundImage:
    "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 120 120' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")",
};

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
          imageOverlay={
            <LanyardBadge
              anchor={CONTACT_BADGE_ANCHOR}
              className="absolute inset-0 z-10 h-full w-full"
              cardClassName="w-[clamp(56px,15.5%,76px)]"
            >
              <div className="relative flex aspect-[3/3.65] w-full flex-col justify-between px-[10%] pb-[11%] pt-[30%] select-none">
                <div
                  aria-hidden="true"
                  style={PAPER_GRAIN_STYLE}
                  className="pointer-events-none absolute inset-0 opacity-[0.09] mix-blend-multiply"
                />
                <div className="relative z-10 flex flex-col items-start text-left">
                  <span className="font-tight text-[5px] sm:text-[5.2px] md:text-[5px] lg:text-[5.6px] xl:text-[6.2px] font-semibold uppercase leading-[1.02] tracking-[-0.015em] whitespace-nowrap text-[#1a1714]">
                    TEAM A
                  </span>
                  <span className="font-tight text-[5px] sm:text-[5.2px] md:text-[5px] lg:text-[5.6px] xl:text-[6.2px] font-semibold uppercase leading-[1.02] tracking-[-0.015em] whitespace-nowrap text-[#1a1714]">
                    PRODUCTIONS
                  </span>
                </div>
                <div className="relative z-10 flex flex-col gap-[2.5px] border-t border-[#1a1714]/18 pt-[5px] text-left">
                  <span className="font-mono text-[4.2px] sm:text-[4.4px] lg:text-[4.6px] xl:text-[5px] font-medium uppercase leading-none tracking-[0.14em] whitespace-nowrap text-[#1a1714]/70">
                    PARIS
                  </span>
                  <span className="font-mono text-[4.2px] sm:text-[4.4px] lg:text-[4.6px] xl:text-[5px] font-medium uppercase leading-none tracking-[0.14em] whitespace-nowrap text-[#1a1714]/70">
                    MILAN
                  </span>
                </div>
              </div>
            </LanyardBadge>
          }
        />
      </div>

      <div id="collaborations" data-section="collaborations" className="bg-transparent">
        <SelectedCollaborations />
      </div>

      <FooterMinimal
        brand="PARIS / MILAN"
        copyright={
          <div className="flex flex-col gap-1.5 text-center md:text-left leading-relaxed">
            <p className="text-foreground font-normal text-sm m-0">
              For projects, partnerships or just a conversation:{" "}
              <a
                href="mailto:business@team-a-productions.fr"
                className="text-foreground no-underline hover:underline underline-offset-4"
              >
                business@team-a-productions.fr
              </a>
            </p>
            <p className="text-foreground/75 font-normal text-sm m-0">
              Behind every great project is a good collaboration. We look forward to what’s next.
            </p>
            <p className="text-foreground/55 font-normal text-sm m-0">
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
