import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import Lightbox from "@/components/Lightbox";
import { menuItems } from "@/lib/menu-data";

export default function Menu() {
  const hannahs = menuItems.filter((item) => item.group === "hannahs");
  const morgans = menuItems.filter((item) => item.group === "morgans");

  return (
    <FadeIn>
      <section id="menu" className="section-standard">
        <div className="container">
          <div className="space-y-20">
            {/* Hannah's Faves */}
            <div className="space-y-12">
              <div className="space-y-3">
                <p className="text-primary font-semibold text-sm tracking-widest uppercase">
                  Hannah&apos;s Selection
                </p>
                <h2 className="text-primary">Signature Matcha</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
                {hannahs.map((item) => (
                  <div key={item.id} className="product-card space-y-5 bg-card rounded-3xl p-4 pb-6 shadow-sm hover:shadow-md transition-shadow">
                    <Lightbox src={item.image} alt={item.name}>
                      <div className="rounded-image h-72 overflow-hidden group">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={600}
                          height={400}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Lightbox>
                    <div className="space-y-3">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <p className="text-primary font-semibold text-lg">
                        ₱{item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Morgan's Faves */}
            <div className="space-y-12">
              <div className="space-y-3">
                <p className="text-primary font-semibold text-sm tracking-widest uppercase">
                  Morgan&apos;s Selection
                </p>
                <h2 className="text-primary">Comfort Classics</h2>
              </div>

              <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
                {morgans.map((item) => (
                  <div key={item.id} className="product-card space-y-5 bg-card rounded-3xl p-4 pb-6 shadow-sm hover:shadow-md transition-shadow">
                    <Lightbox src={item.image} alt={item.name}>
                      <div className="rounded-image h-72 overflow-hidden group">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={600}
                          height={400}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                    </Lightbox>
                    <div className="space-y-3">
                      <h3>{item.name}</h3>
                      <p>{item.description}</p>
                      <p className="text-primary font-semibold text-lg">
                        ₱{item.price}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
