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
      className="flex items-center justify-center size-10 rounded-full primary-button text-primary-cta-text cursor-pointer"
    >
      <Icon className="size-4" strokeWidth={1.5} />
    </a>
  );
};

const FooterMinimal = ({
  brand,
  inquiryText,
  email,
  copyright,
  socialLinks,
}: {
  brand?: string;
  inquiryText?: string;
  email?: string;
  copyright: string;
  socialLinks?: SocialLink[];
}) => {
  return (
    <footer data-section="footer" aria-label="Site footer" className="relative w-full py-20 bg-white">
      <div className="flex flex-col w-content-width mx-auto px-10 py-6 rounded-lg card">
        {(inquiryText || email) ? (
          <div className="py-4 text-left text-[clamp(1.1rem,2vw,1.65rem)] font-medium leading-snug tracking-tight">
            {inquiryText && <span className="opacity-90">{inquiryText} </span>}
            {email && (
              <a
                href={`mailto:${email}`}
                className="underline underline-offset-4 hover:opacity-75 transition-opacity font-semibold text-foreground"
              >
                {email}
              </a>
            )}
          </div>
        ) : brand ? (
          <AutoFillText className="font-semibold" paddingY="py-5">{brand}</AutoFillText>
        ) : null}

        <div className="h-px w-full my-5 bg-foreground/15" />

        <div className="flex flex-col gap-4 items-start md:items-center justify-between md:flex-row">
          <span className="text-sm md:text-base opacity-75 text-foreground">{copyright}</span>
          {socialLinks && socialLinks.length > 0 && (
            <div className="flex items-center gap-3">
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
