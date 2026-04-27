import Image from "next/image";
import { Instagram, Facebook, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram,
  facebook: Facebook,
  email: Mail,
};

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="bg-foreground text-white py-16 md:py-20">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-16 mb-16 pb-16 border-b border-white/10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                width={36}
                height={36}
                alt="Hannah & Morgan logo"
                className="rounded-full"
              />
              <div className="flex flex-col">
                <span className="font-bold text-base">Hannah &amp; Morgan</span>
                <span className="text-xs text-white/70">Whisk &amp; Fry</span>
              </div>
            </div>
            <p className="text-white/70 text-base leading-relaxed">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Location */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base">Location</h4>
            <p className="text-white/70 text-base">{siteConfig.location}</p>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-semibold text-base">Hours</h4>
            <p className="text-white/70 text-base">{siteConfig.hours}</p>
          </div>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6 mb-8">
          {siteConfig.socials
            .filter((social) => social.url !== "")
            .map((social) => {
              const Icon = iconMap[social.platform];
              const isMailto = social.url.startsWith("mailto:");

              return (
                <a
                  key={social.platform}
                  href={social.url}
                  {...(!isMailto && {
                    target: "_blank",
                    rel: "noopener noreferrer",
                  })}
                  aria-label={social.label}
                  className="text-white/70 hover:text-white transition-colors duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
        </div>

        {/* Copyright */}
        <p className="text-center text-white/50 text-sm">
          &copy; {currentYear} Hannah &amp; Morgan. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
