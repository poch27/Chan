import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import Lightbox from "@/components/Lightbox";

const galleryImages = [
  { src: "/images/earl-grey-matcha.jpg", alt: "Earl grey matcha drink" },
  { src: "/images/strawberry-matcha.jpg", alt: "Strawberry matcha drink" },
  { src: "/images/menu-food-photos.jpg", alt: "Fried chicken and fries comfort food" },
  { src: "/images/salted-maple-cloud.jpg", alt: "Salted maple cloud drink" },
  { src: "/images/salted-matcha-cream.jpg", alt: "Salted matcha cream drink" },
];

export default function Gallery() {
  return (
    <FadeIn>
      <section id="gallery" className="section-standard bg-card/30">
        <div className="container">
          <div className="space-y-12">
            <div className="space-y-3">
              <p className="text-primary font-semibold text-sm tracking-widest uppercase">
                Visual Stories
              </p>
              <h2 className="text-primary">Gallery</h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
              {galleryImages.map((image, idx) => (
                <Lightbox key={idx} src={image.src} alt={image.alt}>
                  <div className="rounded-image h-80 overflow-hidden group cursor-pointer">
                    <Image
                      src={image.src}
                      alt={image.alt}
                      width={600}
                      height={480}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                </Lightbox>
              ))}
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
