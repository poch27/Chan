import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import Lightbox from "@/components/Lightbox";
import { siteConfig } from "@/lib/site-config";

export default function Hero() {
  return (
    <FadeIn>
      <section id="hero" className="section-hero">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            {/* Left Content */}
            <div className="space-editorial">
              <div className="space-y-6">
                <div className="space-y-3">
                  <p className="text-primary font-semibold text-sm tracking-widest uppercase">
                    Welcome to
                  </p>
                  <h1 className="text-primary">Hannah &amp; Morgan</h1>
                </div>
                <p className="text-3xl md:text-4xl font-light text-foreground/80">
                  Whisk &amp; Fry
                </p>
              </div>

              <div className="space-y-6 pt-4">
                <p className="text-lg text-foreground/70 max-w-md leading-relaxed">
                  {siteConfig.tagline}
                </p>
                <p className="text-base text-foreground/60 max-w-md leading-relaxed">
                  {siteConfig.heroParagraph}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-8">
                <a href="#menu" className="btn-primary">
                  View Menu
                </a>
                <a href="#visit" className="btn-outline">
                  Visit Us
                </a>
              </div>
            </div>

            {/* Right Image */}
            <Lightbox src="/images/earl-grey-matcha.jpg" alt="Signature earl grey matcha drink by Hannah & Morgan">
              <div className="rounded-image h-96 lg:h-full lg:min-h-[600px] overflow-hidden">
                <Image
                  src="/images/earl-grey-matcha.jpg"
                  alt="Signature earl grey matcha drink by Hannah & Morgan"
                  width={600}
                  height={800}
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </Lightbox>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
