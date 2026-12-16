import type { LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { useButtonClick } from "@/hooks/useButtonClick";
import { resolveIcon } from "@/utils/resolve-icon";
import { useKitMotion } from "@/components/kit/kitMotion";

type SocialLink = {
  icon?: string | LucideIcon;
  text?: string;
  href?: string;
  onClick?: () => void;
};

const SocialLinkItem = ({ icon, text, href, onClick }: SocialLink) => {
  const handleClick = useButtonClick(href, onClick);

  if (icon) {
    const Icon = resolveIcon(icon);
    return (
      <button
        onClick={handleClick}
        className="flex items-center justify-center size-10 rounded-full btn-secondary text-foreground cursor-pointer transition-transform duration-300 hover:scale-105"
        aria-label="Social link"
      >
        <Icon className="size-4" strokeWidth={1.5} />
      </button>
    );
  }

  return (
    <a
      href={href ?? "#"}
      onClick={handleClick}
      className="btn-link whitespace-nowrap text-[length:var(--text-small)] font-medium"
    >
      {text || "Link"}
    </a>
  );
};

export default function FooterMinimal({
  brand = "TEAM A PRODUCTIONS",
  copyright = "© 2026 TEAM A PRODUCTIONS. All rights reserved.",
  socialLinks,
}: {
  brand?: string;
  copyright?: string;
  socialLinks?: SocialLink[];
}) {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const letters = Array.from(brand.toUpperCase());

  const hidden = { opacity: 0, y: "1.5rem" };
  const shown = { opacity: 1, y: 0 };

  return (
    <footer
      data-section="footer"
      aria-label="Site footer"
      className="relative overflow-hidden bg-card text-card-foreground pt-[clamp(3rem,6vw,5rem)] pb-[clamp(2rem,4vw,3rem)] px-[var(--gutter)] border-t border-border/40"
    >
      <div className="mx-auto flex w-[var(--container)] flex-col">
        {/* Top Header Row: Brand Title & Social Links */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-border/60">
          <div>
            <p className="text-[length:var(--text-h3)] font-heading font-medium leading-none tracking-[var(--heading-tracking)] uppercase text-foreground">
              {brand}
            </p>
            <p className="mt-2 text-[length:var(--text-small)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground">
              HIGH-END PRODUCTION HOUSE
            </p>
          </div>

          {socialLinks && socialLinks.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map((link, index) => (
                <SocialLinkItem
                  key={index}
                  icon={link.icon}
                  text={link.text}
                  href={link.href}
                  onClick={link.onClick}
                />
              ))}
            </div>
          )}
        </div>

        {/* Copyright & Secondary Row */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[length:var(--text-small)] font-mono uppercase tracking-[var(--label-tracking)] text-muted-foreground">
          <span>{copyright}</span>
          <span>PARIS &amp; MILAN</span>
        </div>

        {/* Large Reference Giant Brand Letter-by-Letter Reveal */}
        <div className="@container mt-[clamp(2.5rem,5vw,4.5rem)] w-full overflow-hidden select-none">
          <div
            aria-hidden="true"
            style={{
              fontSize: `calc(100cqw / ${Math.max(3, letters.length * 0.58).toFixed(2)})`,
            }}
            className="whitespace-nowrap text-center leading-[0.82] tracking-[-0.04em] font-heading font-medium text-foreground/90 uppercase"
          >
            {letters.map((letter, i) => (
              <motion.div
                key={i}
                initial={reduce ? false : hidden}
                whileInView={shown}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: kit.slow, ease: kit.ease, delay: i * 0.04 }}
                className="inline-block"
              >
                {letter === " " ? "\u00A0" : letter}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
