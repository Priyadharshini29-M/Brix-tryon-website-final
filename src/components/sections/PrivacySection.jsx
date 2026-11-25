import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  ArrowRight,
  Baby,
  Check,
  EyeOff,
  FileText,
  LockKeyhole,
  Mail,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
  UserCheck,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { openAccess } from "../../lib/access";
import Button from "../ui/Button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};
const view = { once: true, margin: "-80px" };

const glance = [
  "Processed and stored in India",
  "Encrypted connections (HTTPS)",
  "Follows India’s DPDP Act, 2023",
  "Never sold or used for ads",
];

const journey = [
  {
    icon: UserCheck,
    title: "Shopper says yes",
    text: "A consent notice appears before any photo is taken or uploaded.",
  },
  {
    icon: LockKeyhole,
    title: "Sent securely",
    text: "The photo travels over an encrypted connection to be processed.",
  },
  {
    icon: Sparkles,
    title: "Try-on is created",
    text: "A short-lived job renders the garment on the shopper’s photo.",
  },
  {
    icon: Trash2,
    title: "Working copies wiped",
    text: "Temporary files are deleted when the job finishes. Shoppers can delete their photo and looks any time.",
  },
];

const TABS = [
  ["shoppers", "For shoppers"],
  ["merchants", "For merchants"],
];

const audience = {
  shoppers: [
    {
      icon: Sparkles,
      title: "Used only for your look",
      text: "Your photo is used to create your try-on image. It is not sold or used for ads.",
    },
    {
      icon: FileText,
      title: "See, fix or erase",
      text: "Ask the store or Brix to show, correct or erase your data, and withdraw marketing consent whenever you like.",
    },
    {
      icon: Share2,
      title: "Sharing is your choice",
      text: "A look goes to WhatsApp only when you tap share.",
    },
    {
      icon: Baby,
      title: "Parent’s consent under 18",
      text: "Shoppers under 18 need a parent or guardian’s consent to use try-on.",
    },
  ],
  merchants: [
    {
      icon: EyeOff,
      title: "Leads, not photos",
      text: "You see the email, phone number and consent choice a shopper enters, never their photo.",
    },
    {
      icon: ShieldCheck,
      title: "Consent notice is yours",
      text: "You can switch the consent notice on or off for your store. We recommend leaving it on.",
    },
    {
      icon: Mail,
      title: "Marketing, with consent",
      text: "Contact shoppers only as their consent allows and as marketing and telecom laws require.",
    },
    {
      icon: Trash2,
      title: "A clean exit",
      text: "When you uninstall, Shopify access is revoked and your store’s data is deleted or anonymised within the retention periods in our Privacy Policy.",
    },
  ],
};

export default function PrivacySection() {
  const [who, setWho] = useState("shoppers");

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="trust"
        className="section-space relative overflow-hidden bg-[#F8F7FB]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-brix-pink/5 blur-3xl"
        />
        <Container>
          <div className="relative grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                align="left"
                eyebrow="Shopper photos"
                title="Handled"
                highlight="with care."
                description="A shopper trusts your store with a photo of themselves. Here is exactly what happens to it."
              />

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-brix-ink">
                  <LockKeyhole size={16} className="text-brix-pink" />
                  How Brix handles photos
                </div>

                <Button
                  onClick={openAccess}
                  className="rounded-full bg-[#C93B83] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#AD286D]"
                >
                  Get Access
                </Button>
              </div>

              <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {glance.map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2.5 text-xs font-medium text-brix-ink"
                  >
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brix-pink/10 text-brix-pink">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={view}
            >
              <h3 className="text-2xl font-bold tracking-tight text-brix-ink sm:text-3xl">
                What this means for you
              </h3>
              <p className="mt-1 text-sm text-brix-muted">
                Choose who you are to see how your data is handled.
              </p>

              <div
                role="tablist"
                className="mt-5 inline-flex rounded-xl bg-white p-1 text-sm font-semibold shadow-sm"
              >
                {TABS.map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={who === key}
                    onClick={() => setWho(key)}
                    className={`relative rounded-lg px-4 py-2 transition ${
                      who === key
                        ? "text-white"
                        : "text-brix-muted hover:text-brix-ink"
                    }`}
                  >
                    {who === key && (
                      <motion.span
                        layoutId="who-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#C93B83] to-[#bf5c8e] shadow-[0_10px_24px_-10px_rgba(201,59,131,0.7)]"
                      />
                    )}
                    <span className="relative">{label}</span>
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={who}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1"
                >
                  {audience[who].map(({ icon: Icon, title, text }) => (
                    <div
                      key={title}
                      className="flex gap-4 rounded-2xl border border-brix-ink/10 bg-white p-5"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brix-pink/10 text-brix-pink">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h4 className="font-semibold text-brix-ink">{title}</h4>
                        <p className="mt-1.5 text-sm leading-6 text-brix-muted">
                          {text}
                        </p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="mt-16 rounded-[28px] border border-brix-ink/10 bg-white p-6 shadow-[0_30px_80px_-50px_rgba(43,36,64,.35)] sm:p-9"
          >
            <p className="text-xs font-semibold text-brix-pink">
              The journey of a photo
            </p>
            <h3 className="mt-2 max-w-xl text-2xl font-bold tracking-tight text-brix-ink sm:text-3xl">
              From the first tap to deletion, in four steps.
            </h3>

            <ol className="relative mt-10 grid gap-8 md:grid-cols-4 md:gap-5">
              <div
                aria-hidden
                className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 bg-brix-ink/10 md:block"
              >
                <motion.div
                  className="h-full origin-left bg-gradient-to-r from-[#C93B83] to-[#bf5c8e]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={view}
                  transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                />
              </div>

              {journey.map(({ icon: Icon, title, text }, i) => (
                <motion.li
                  key={title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={view}
                  transition={{ duration: 0.5, delay: 0.15 * i }}
                  className="relative flex gap-4 md:block md:text-center"
                >
                  <div className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white text-brix-pink shadow-[0_10px_26px_-12px_rgba(201,59,131,0.6)] ring-1 ring-brix-pink/25 md:mx-auto">
                    <Icon size={22} />
                    <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-brix-pink text-[10px] font-bold text-white">
                      {i + 1}
                    </span>
                  </div>
                  <div className="md:mt-4">
                    <h4 className="font-semibold text-brix-ink">{title}</h4>
                    <p className="mt-1.5 text-sm leading-6 text-brix-muted">
                      {text}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.div>

          <div className="mt-10 flex justify-end">
            <a
              href="#/privacy-policy"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-brix-pink transition hover:text-[#AD286D]"
            >
              Privacy Policy <ArrowRight size={13} />
            </a>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
