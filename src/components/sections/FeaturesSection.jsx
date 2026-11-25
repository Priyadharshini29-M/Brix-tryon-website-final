import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { ArrowRight, Shirt, ShoppingBag, UserCheck } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FeatureCard from "../ui/FeatureCard";

const steps = [
  {
    src: "/assets/img/uploads/feature-1.png",
    label: "Tap Try on",
    alt: "A shopper about to tap Try on on a product page on her phone",
  },
  {
    src: "/assets/img/uploads/feature-2.png",
    label: "Capture live",
    alt: "A phone camera capturing a full-length live photo of a shopper",
  },
  {
    src: "/assets/img/uploads/feature-3.png",
    label: "See the look",
    alt: "A phone showing the shopper wearing a blush pink blazer and trousers",
  },
];

const features = [
  [
    "04",
    "Your real garment",
    "Print, texture, seams and buttons come straight from your product photo, placed on the shopper.",
    Shirt,
  ],
  [
    "05",
    "Their body, unchanged",
    "Same height, same shape. Only the clothes change.",
    UserCheck,
  ],
  [
    "06",
    "Size, then buy",
    "The look comes with the size that fits. Shoppers can add to cart, buy now, save it or share it on WhatsApp.",
    ShoppingBag,
  ],
];

function StepImage({ src, alt }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className="flex aspect-[4/5] w-full items-center justify-center bg-gradient-to-br from-brix-pink/15 to-[#bf5c8e]/15 px-4 text-center text-xs text-brix-muted">
      Add public{src}
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
    />
  );
}

export default function FeaturesSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="features" className="section-space bg-[#F8F7FB]">
        <Container>
          <SectionHeading
            eyebrow="How shoppers use it"
            title="From the product page to the look,"
            highlight="in a few taps."
            description="Shoppers see how a garment really sits on them before they buy, using their own photo, uploaded or captured live."
          />

          <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0">
            {steps.map((step, i) => (
              <motion.figure
                key={step.label}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.15, ease: "easeOut" }}
                className="group relative min-w-[78%] snap-center sm:min-w-[60%] md:min-w-0"
              >
                <div className="relative overflow-hidden rounded-3xl border border-brix-ink/10 bg-white shadow-[0_30px_80px_-45px_rgba(43,36,64,.4)]">
                  <StepImage src={step.src} alt={step.alt} />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-brix-ink/55 to-transparent"
                  />
                  <figcaption className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-white/95 py-1.5 pl-1.5 pr-3.5 text-xs font-semibold text-brix-ink shadow-md">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brix-pink text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                    {step.label}
                  </figcaption>
                </div>

                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute -right-[22px] top-1/2 z-10 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white text-brix-pink shadow-[0_10px_26px_-10px_rgba(201,59,131,0.6)] ring-1 ring-brix-pink/20 md:flex"
                  >
                    <ArrowRight size={16} />
                  </span>
                )}
              </motion.figure>
            ))}
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {features.map(([number, title, description, icon]) => (
              <FeatureCard
                key={number}
                number={number}
                title={title}
                description={description}
                icon={icon}
              />
            ))}
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}