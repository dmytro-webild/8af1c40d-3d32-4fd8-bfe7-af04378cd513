import React from "react";
import type { LucideIcon } from "lucide-react";
import { useButtonClick } from "@/hooks/useButtonClick";
import AutoFillText from "@/components/ui/AutoFillText";
import { resolveIcon } from "@/utils/resolve-icon";

type SocialLink = {
  icon: string | LucideIcon | React.ComponentType<{ className?: string; strokeWidth?: number | string }>;
  href?: string;
  onClick?: () => void;
};

const SocialLinkItem = ({ icon, href, onClick }: SocialLink) => {
  const Icon = resolveIcon(icon);
  const handleClick = useButtonClick(href, onClick);

  return (
    <a
      href={href || "#"}
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      onClick={handleClick}
      aria-label={typeof icon === "string" ? icon : "Social link"}
      className="group relative flex items-center justify-center size-10 rounded-full primary-button text-primary-cta-text cursor-pointer transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 active:scale-95 shadow-sm hover:shadow-md overflow-hidden"
    >
      <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <Icon className="size-4 relative z-10 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110" strokeWidth={1.4} />
    </a>
  );
};

const FooterMinimal = ({
  brand,
  copyright,
  socialLinks,
}: {
  brand: string;
  copyright: React.ReactNode;
  socialLinks?: SocialLink[];
}) => {
  return (
    <footer data-section="footer" aria-label="Site footer" className="relative w-full py-20">
      <div className="flex flex-col gap-6 w-content-width mx-auto pb-5 rounded-lg">
        <AutoFillText className="font-bold uppercase tracking-[-0.025em]" paddingY="py-5">{brand}</AutoFillText>

        <div className="flex flex-col gap-4 items-center justify-between md:flex-row">
          <div className="text-sm">{copyright}</div>
          {socialLinks && socialLinks.length > 0 && (
            <div className="flex items-center gap-3 shrink-0">
              {socialLinks.map((link, index) => (
                <SocialLinkItem key={index} icon={link.icon} href={link.href} onClick={link.onClick} />
              ))}
            </div>
          )}
        </div>
      </div>
    </footer>
  );
};

export default FooterMinimal;
