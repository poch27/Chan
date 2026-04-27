import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import Lightbox from "@/components/Lightbox";
import TallyEmbed from "@/components/TallyEmbed";
import { siteConfig } from "@/lib/site-config";

export default function OrderPay() {
  return (
    <FadeIn>
      <section id="order-pay" className="section-standard">
        <div className="container">
          <div className="space-y-12">
            <div className="space-y-4">
              <p className="text-primary font-semibold text-sm tracking-widest uppercase">
                How It Works
              </p>
              <h2 className="text-primary">Order &amp; Pay</h2>
              <p className="max-w-2xl">
                Ordering is easy! Follow these simple steps to get your
                favorites.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              <Lightbox src="/images/order-form.jpg" alt="Hannah & Morgan order form">
                <div className="rounded-image overflow-hidden">
                  <Image
                    src="/images/order-form.jpg"
                    alt="Hannah & Morgan order form"
                    width={600}
                    height={800}
                  />
                </div>
              </Lightbox>
              <Lightbox src="/images/quick-payments-qr-code.png" alt="Scan to pay via GCash or Maya">
                <div className="rounded-image overflow-hidden">
                  <Image
                    src="/images/quick-payments-qr-code.png"
                    alt="Scan to pay via GCash or Maya"
                    width={600}
                    height={800}
                  />
                </div>
              </Lightbox>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl">
              {siteConfig.orderSteps.map((step, index) => (
                <div key={index} className="flex flex-col items-center text-center space-y-3 p-6 bg-card rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold text-lg flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-base text-foreground/85">{step}</p>
                </div>
              ))}
            </div>

            {/* Tally Order Form */}
            <div className="space-y-4">
              <h3 className="text-primary">Place Your Order</h3>
              <div className="bg-card rounded-3xl p-6 md:p-8 shadow-sm">
                <TallyEmbed />
              </div>
            </div>
          </div>
        </div>
      </section>
    </FadeIn>
  );
}
