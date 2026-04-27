import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { siteConfig } from "@/lib/site-config";

export default function About() {
  return (
    <FadeIn>
      <section id="about" className="section-standard bg-secondary/50">
        <div className="container max-w-4xl">
          <div className="md:grid md:grid-cols-[1fr_auto] md:gap-16 md:items-start">
            <div className="space-editorial">
              <div className="space-y-4">
                <p className="text-primary font-semibold text-sm tracking-widest uppercase">
                  Our Story
                </p>
                <h2 className="text-primary">Crafted with Care</h2>
              </div>

              <div className="space-y-8">
                {siteConfig.about.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-lg leading-relaxed text-foreground/75"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Supporting image — visible on md+ only */}
            <div className="hidden md:block rounded-image w-64 lg:w-72 flex-shrink-0 mt-12">
              <Image
                src="/images/menu-food-photos.jpg"
                alt="Hannah & Morgan menu featuring matcha drinks and comfort food"
                width={400}
                height={600}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
