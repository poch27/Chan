import { MapPin, Clock, Navigation } from "lucide-react";
import FadeIn from "@/components/FadeIn";
import { siteConfig } from "@/lib/site-config";

export default function Visit() {
  return (
    <FadeIn>
      <section id="visit" className="section-standard">
        <div className="container max-w-4xl">
          <div className="space-y-12">
            <div className="space-y-4">
              <p className="text-primary font-semibold text-sm tracking-widest uppercase">
                Find Us
              </p>
              <h2 className="text-primary">Visit Us</h2>
            </div>

            <div className="bg-primary rounded-3xl p-8 md:p-12 text-white shadow-lg">
              <div className="grid md:grid-cols-2 gap-10 mb-10">
                {/* Location */}
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-white">
                      Location
                    </h3>
                    <p className="text-lg text-white/80">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex gap-5">
                  <div className="w-12 h-12 rounded-full bg-white/15 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-white">
                      Hours
                    </h3>
                    <p className="text-lg text-white/80">
                      {siteConfig.hours}
                    </p>
                  </div>
                </div>
              </div>

              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 rounded-full font-semibold text-base hover:bg-white/90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                <Navigation className="w-5 h-5" />
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
