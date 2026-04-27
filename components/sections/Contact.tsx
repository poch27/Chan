import { Instagram, Facebook, Mail } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import FadeIn from "@/components/FadeIn";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  instagram: Instagram,
  facebook: Facebook,
  email: Mail,
};

export default function Contact() {
  return (
    <FadeIn>
      <section id="contact" className="section-standard bg-card/30">
        <div className="container max-w-3xl text-center">
          <div className="space-y-12">
            <div className="space-y-4">
              <p className="text-primary font-semibold text-sm tracking-widest uppercase">
                Connect
              </p>
              <h2 className="text-primary">Stay in Touch</h2>
            </div>

            <p className="text-lg text-foreground/70 leading-relaxed">
              Follow us for updates on new pop-ups, special menu items, and
              behind-the-scenes moments. Have a collaboration idea? We&apos;d
              love to hear from you!
            </p>

            <div className="flex justify-center gap-6">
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
                      className="w-14 h-14 rounded-full bg-primary text-white hover:bg-primary/90 transition-all duration-300 flex items-center justify-center hover:shadow-lg hover:-translate-y-1"
                    >
                      <Icon className="w-6 h-6" />
                    </a>
                  );
                })}
            </div>

            <p className="text-sm text-foreground/50">
              For inquiries, collaborations, or pop-up events, reach out to us
              anytime.
            </p>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
