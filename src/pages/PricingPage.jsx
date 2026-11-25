import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import {
  BellRing,
  Check,
  Coins,
  Eye,
  Ruler,
  ShoppingBag,
  Sparkles,
  Upload,
} from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import PricingCard from "../components/ui/PricingCard";
import Button from "../components/ui/Button";
import { openAccess } from "../lib/access";

const FREE_CREDITS = 10;
const GROWTH_CREDITS = 150;
const GROWTH_PRICE = 19;
const EXTRA_CREDIT_PRICE = 0.09;
const SLIDER_MAX = 600;

const plans = [
  {
    name: "Free Plan",
    label: "Free Plan",
    price: "Free",
    period: "",
    description: "Explore Brix",
    ctaLabel: "Downgrade to Free",
    credits: 10,
    features: [
      
      "Try-on on product and collection pages",
      "Button and pop-up styling to your theme",
      "Try-on for supported clothing categories",
      "Collect shopper emails and phone numbers",
      "Basic try-on and add-to-cart analytics",
      "View try-on and purchase revenue",
      "Allow shoppers to share try-on results",
    ],
  },
  {
    name: "Growth",
    label: "Growth",
    price: "$9",
    period: "/month",
    yearly: "or $90/year and save 17%",
    description: "More credits, more control",
    note: "Extra try-ons at ₹8.35 each credit",
    ctaLabel: "Switch to Growth",
    credits: 50,
    features: [
      
      "Try-on on product and collection pages",
      "Button and pop-up styling to your theme",
      "2 credits per Western wear try-on image",
      "5 credits per ethnic wear try-on image",
      "Collect shopper emails and phone numbers",
      "Revenue, Purchase, add-to-cart analytics",
      "Shoppers can share try-on results",
    ],
  },
  {
    name: "Pro",
    label: "Pro",
    price: "$29",
    period: "/month",
    yearly: "or $290/year and save 17%",
    description: "Unlock full features",
    note: "Extra try-ons at ₹8.35 each credit",
    popular: true,
    ctaLabel: "Switch to Pro",
    credits: 170,
    features: [
      
      "Try-on on product and collection pages",
      "Button and pop-up styling to your theme",
      "2 credits per Western wear try-on image",
      "5 credits per ethnic wear try-on image",
      "Collect shopper emails and phone numbers",
      "Revenue, Purchase, add-to-cart analytics",
      "Shoppers can share try-on results",
    ],
  },
  {
    name: "Enterprise",
    label: "Enterprise",
    price: "Custom",
    period: "",
    description: "For high-volume stores and brands with several stores",
    ctaLabel: "Contact sales",
    credits: "Tailored",
    features: [
      "Try-on volume sized to your store",
      "Every feature, tailored to your needs",
      "Priority support",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };
const view = { once: true, margin: "-80px" };

const steps = [
  {
    icon: Upload,
    title: "Shopper uploads a photo",
    text: "On your product page they tap Try on and add one photo. No account, no app install.",
  },
  {
    icon: Sparkles,
    title: "Brix creates the try-on",
    text: "The AI dresses the shopper in your garment. That one try-on uses 1 credit from your monthly balance.",
    credit: true,
  },
  {
    icon: ShoppingBag,
    title: "Shopper decides with confidence",
    text: "They see the garment on themselves, then add to cart or leave their details with you.",
  },
];

function HowCreditsWork() {
  return (
    <section className="section-space">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <SectionHeading
            eyebrow="How credits work"
            title="One try-on,"
            highlight="one credit."
            description="A credit is how Brix counts try-ons. Every month your plan gives you a balance of credits. Each try-on a shopper creates uses one."
          />
        </motion.div>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-[1.25fr_1fr]">
          <motion.ol
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="relative space-y-4"
          >
            <motion.span
              aria-hidden
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
              className="absolute bottom-8 left-[21px] top-8 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#C93B83] to-[#2872C9]"
            />
            {steps.map(({ icon: Icon, title, text, credit }, i) => (
              <motion.li
                key={title}
                variants={fadeUp}
                className="relative flex gap-4 rounded-2xl border border-[#C93B83]/15 bg-white p-4 shadow-[0_14px_36px_-24px_rgba(40,114,201,0.5)]"
              >
                <motion.span
                  animate={{
                    boxShadow: [
                      "0 0 0 0 rgba(201,59,131,0.4)",
                      "0 0 0 12px rgba(201,59,131,0)",
                    ],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                  className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C93B83] to-[#2872C9] text-white"
                >
                  <Icon size={19} />
                </motion.span>
                <div>
                  <p className="flex flex-wrap items-center gap-2 text-xs font-bold text-brix-pink">
                    Step {i + 1}
                    {credit && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#C93B83]/10 px-2 py-0.5 text-[10px]">
                        <Coins size={11} /> uses 1 credit
                      </span>
                    )}
                  </p>
                  <h3 className="text-base font-bold text-brix-ink">{title}</h3>
                  <p className="mt-0.5 text-sm leading-6 text-brix-muted">
                    {text}
                  </p>
                </div>
              </motion.li>
            ))}
          </motion.ol>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="relative"
          >
            <div
              aria-hidden
              className="animate-float absolute left-1/2 top-1/2 -z-10 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#C93B83]/30 to-[#2872C9]/30 blur-3xl"
            />
            <div className="rounded-[28px] border border-white/70 bg-white p-6 shadow-[0_30px_80px_-44px_rgba(201,59,131,0.55)]">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase tracking-[.18em] text-brix-muted">
                  Monthly credits
                </p>
                <span className="rounded-full bg-[#2872C9]/10 px-3 py-1 text-[11px] font-semibold text-[#2872C9]">
                  Growth plan
                </span>
              </div>
              <p className="mt-4 text-4xl font-bold text-brix-ink">
                108{" "}
                <span className="text-lg font-semibold text-brix-muted">
                  / {GROWTH_CREDITS}
                </span>
              </p>
              <p className="text-sm text-brix-muted">credits left this month</p>

              <div className="mt-4 h-3 overflow-hidden rounded-full bg-brix-ink/10">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: "72%" }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: "easeOut" }}
                  className="animate-gradient h-full rounded-full bg-gradient-to-r from-[#C93B83] via-[#8B6BD6] to-[#2872C9]"
                />
              </div>
              <div className="mt-2 flex justify-between text-[11px] text-brix-muted">
                <span>42 try-ons created</span>
                <span>Extra credits ${EXTRA_CREDIT_PRICE.toFixed(2)} each</span>
              </div>
              <p className="mt-5 text-[11px] text-brix-muted">
                Illustrative example.
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

function money(n) {
  return `$${n.toFixed(n % 1 === 0 ? 0 : 2)}`;
}

function Estimator() {
  const [tryons, setTryons] = useState(80);

  const onFree = tryons <= FREE_CREDITS;
  const extra = onFree ? 0 : Math.max(0, tryons - GROWTH_CREDITS);
  const cost = onFree ? 0 : GROWTH_PRICE + extra * EXTRA_CREDIT_PRICE;
  const perTryon = tryons > 0 ? cost / tryons : 0;
  const pct = (tryons / SLIDER_MAX) * 100;

  const rows = [
    ["Best-fit plan", onFree ? "Free" : "Growth"],
    ["Credits included", `${onFree ? FREE_CREDITS : GROWTH_CREDITS}`],
    ["Extra credits", `${extra}`],
  ];

  return (
    <section className="section-space">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="mx-auto max-w-4xl overflow-hidden rounded-[32px] border border-white/70 bg-white shadow-[0_30px_80px_-44px_rgba(40,114,201,0.55)]"
        >
          <div className="animate-gradient h-1 bg-gradient-to-r from-[#C93B83] via-[#8B6BD6] to-[#2872C9]" />
          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-brix-pink">
                Estimate your credits
              </p>
              <h3 className="mt-2 text-2xl font-bold text-brix-ink">
                How many try-ons a month?
              </h3>

              <p className="mt-6 text-5xl font-bold text-brix-ink">
                {tryons}
                <span className="ml-2 text-base font-semibold text-brix-muted">
                  try-ons / month
                </span>
              </p>

              <input
                type="range"
                min={0}
                max={SLIDER_MAX}
                step={5}
                value={tryons}
                onChange={(e) => setTryons(Number(e.target.value))}
                aria-label="Try-ons per month"
                className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full accent-[#C93B83]"
                style={{
                  background: `linear-gradient(to right,#C93B83 ${pct}%,rgba(43,36,64,.12) ${pct}%)`,
                }}
              />
              <div className="mt-2 flex justify-between text-[11px] text-brix-muted">
                <span>0</span>
                <span>{SLIDER_MAX}+</span>
              </div>
              <p className="mt-5 text-xs leading-6 text-brix-muted">
                Each try-on uses 1 credit. Free includes {FREE_CREDITS} credits,
                Growth includes {GROWTH_CREDITS} and extra credits are{" "}
                {money(EXTRA_CREDIT_PRICE)} each. Need more volume? Enterprise
                is sized to your store.
              </p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#C93B83]/10 to-[#2872C9]/10 p-5">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-brix-muted">
                Estimated monthly cost
              </p>
              <motion.p
                key={cost}
                initial={{ opacity: 0.4, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-4xl font-bold text-brix-ink"
              >
                {money(cost)}
              </motion.p>
              <p className="mt-1 text-xs text-brix-muted">
                {tryons > 0 && cost > 0
                  ? `About ${money(Number(perTryon.toFixed(2)))} per try-on`
                  : "Nothing to pay on the Free plan"}
              </p>
              <dl className="mt-5 space-y-3 border-t border-brix-ink/10 pt-4 text-sm">
                {rows.map(([k, v]) => (
                  <div key={k} className="flex justify-between">
                    <dt className="text-brix-muted">{k}</dt>
                    <dd className="font-semibold text-brix-ink">{v}</dd>
                  </div>
                ))}
              </dl>
              <Button className="mt-5 w-full" onClick={openAccess}>
                Get Access
              </Button>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

const benefits = [
  {
    icon: Eye,
    title: "They see it on themselves",
    text: "Each credit turns one product photo into a preview on the shopper's own photo, so they stop guessing.",
  },
  {
    icon: Ruler,
    title: "They pick the right size",
    text: "Your size chart sits under the try-on, so the look and the fit are answered in one place.",
  },
  {
    icon: ShoppingBag,
    title: "They buy with fewer doubts",
    text: "Confident shoppers add to cart faster, which means fewer doubts at checkout and fewer returns.",
  },
  {
    icon: BellRing,
    title: "They come back to their look",
    text: "If a shopper leaves, a WhatsApp reminder can bring their saved try-on back to them 30 minutes later.",
  },
];

function Benefits() {
  return (
    <section className="section-space">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <SectionHeading
            eyebrow="Why credits pay off"
            title="What every credit does"
            highlight="for your shoppers."
          />
        </motion.div>
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {benefits.map(({ icon: Icon, title, text }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              whileHover={{ y: -8 }}
              className="group rounded-3xl bg-gradient-to-br from-[#C93B83]/30 to-[#2872C9]/30 p-[1.5px] transition-[background] duration-500 hover:from-[#C93B83] hover:to-[#2872C9]"
            >
              <div className="h-full rounded-[22px] bg-white p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#C93B83] to-[#2872C9] text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                  <Icon size={19} />
                </span>
                <h3 className="mt-4 text-base font-bold text-brix-ink">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-brix-muted">
                  {text}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function Plans() {
  return (
    <section id="plans" className="section-space">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <SectionHeading
            eyebrow="Plans"
            title="Choose Your"
            highlight="Plan"
            description="Start free with 10 credits a month, move to Growth when your traffic grows, or talk to us about Enterprise for high volume."
          />
        </motion.div>
        <div className="mt-12 grid gap-5 lg:grid-cols-4">
          {plans.map((p) => (
            <PricingCard key={p.name} {...p} onCta={openAccess} />
          ))}
        </div>
        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-brix-muted">
          {[
            "Shopify 2.0 native integration",
            "No hidden fees",
            "Cancel anytime",
          ].map((t) => (
            <span key={t} className="inline-flex items-center gap-1.5">
              <Check size={13} className="text-brix-pink" /> {t}
            </span>
          ))}
        </p>
      </Container>
    </section>
  );
}

export default function PricingPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-brand-soft relative overflow-hidden">
        <div
          aria-hidden
          className="animate-float pointer-events-none absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-[#C93B83]/20 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-float pointer-events-none absolute -right-44 top-[40%] h-[520px] w-[520px] rounded-full bg-[#2872C9]/20 blur-3xl [animation-delay:-5s]"
        />
        <div className="relative">
          <Plans />
          <HowCreditsWork />
          <Estimator />
          <Benefits />
        </div>
      </div>
    </MotionConfig>
  );
}
