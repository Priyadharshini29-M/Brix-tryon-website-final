import { ArrowRight, Check, Ruler, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { media } from "../../data/assets";

const SIZES = ["XS", "S", "M", "L", "XL"];

const points = [
  {
    icon: Sparkles,
    title: "Build it in minutes",
    text: "Draft a size chart with the AI assistant from one sentence, or create it by hand, row by row.",
  },
  {
    icon: Ruler,
    title: "Neat for every shopper",
    text: "Shoppers get a clean, readable chart that matches your garments and measurements.",
  },
  {
    icon: Check,
    title: "Right size under the try-on",
    text: "Brix Try-On matches a few quick answers to your chart and shows the suggested size beside the look.",
  },
];

export default function FitSection() {
  return (
    <section
      id="fit"
      className="section-space bg-gradient-to-b from-[#C93B83]/10 via-[#C93B83]/[.05] to-white"
    >
      <Container>
        <SectionHeading
          eyebrow="Size chart · fit guidance"
          title="See it on you."
          highlight="Know your size."
          description="A clear size chart turns a good-looking try-on into a confident purchase, and fewer size-related returns."
        />

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
          >
            <ul className="space-y-4">
              {points.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brix-pink/10 text-brix-pink">
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-brix-ink">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-brix-muted">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="#/merchant-controls">
                Create your size chart <ArrowRight size={16} />
              </Button>
              <Button variant="outline" href="#faq">
                How sizes are suggested
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-[26px] border border-brix-ink/10 bg-[#F8F7FB] p-5 sm:p-6"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="relative overflow-hidden rounded-2xl bg-white">
                <img
                  src={media.storeTryon}
                  alt="Try-on result with a suggested size"
                  loading="lazy"
                  className="aspect-[3/4] w-full object-cover"
                />
                <span className="absolute bottom-3 left-3 rounded-full bg-brix-ink px-3 py-1 text-[11px] font-semibold text-white">
                  Try on · Size S
                </span>
              </div>

              <div className="flex flex-col justify-center">
                <p className="text-xs text-brix-muted">
                  Suggested from your size chart
                </p>
                <div className="mt-3 flex gap-1.5">
                  {SIZES.map((s) => (
                    <span
                      key={s}
                      className={`flex h-10 flex-1 items-center justify-center rounded-lg text-xs font-bold ${
                        s === "S"
                          ? "bg-brix-pink text-white"
                          : "bg-white text-brix-muted"
                      }`}
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[11px] text-brix-muted">
                  Representational example.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
