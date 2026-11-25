import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import {
  BellRing,
  Camera,
  CheckCheck,
  Mail,
  MessageCircle,
  Search,
  Send,
} from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import { openAccess } from "../lib/access";
import { examples } from "../data/examples";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const view = { once: true, margin: "-80px" };

const TABS = [
  "All",
  "Email & Marketing",
  "WhatsApp",
  "Automations",
  "Support",
  "Advertising",
  "Analytics",
  "SMS",
];

const INTEGRATIONS = [
  {
    name: "Klaviyo",
    tab: "Email & Marketing",
    tag: "Email & Marketing",
    letter: "K",
    color: "#111111",
    recommended: true,
    text: "Stream try-on leads and events into your Klaviyo lists and flows.",
  },
  {
    name: "Brevo",
    tab: "Email & Marketing",
    tag: "Email & Marketing",
    letter: "B",
    color: "#0B9D63",
    recommended: true,
    text: "Add try-on shoppers to a Brevo list for WhatsApp campaigns.",
  },
  {
    name: "Interakt",
    tab: "WhatsApp",
    tag: "WhatsApp",
    letter: "I",
    color: "#1D4ED8",
    recommended: true,
    text: "Start WhatsApp journeys in Interakt the moment a shopper confirms.",
  },
  {
    name: "Zapier, Make & webhooks",
    tab: "Automations",
    tag: "Automations",
    letter: "Z",
    color: "#FF4F00",
    text: "Send every lead to Zapier, Make, n8n, Pabbly or your own server.",
  },
  {
    name: "WATI",
    tab: "WhatsApp",
    tag: "WhatsApp",
    letter: "W",
    color: "#16A34A",
    text: "Add shoppers to WATI with the product and try-on image for broadcasts and flows.",
  },
  {
    name: "ZingBot",
    tab: "WhatsApp",
    tag: "WhatsApp",
    letter: "Z",
    color: "#0EA5E9",
    text: "Add shoppers to ZingBot and start your WhatsApp flow the moment a lead is confirmed.",
  },
  {
    name: "AiSensy",
    tab: "WhatsApp",
    tag: "WhatsApp",
    letter: "A",
    color: "#7C3AED",
    text: "Send your approved WhatsApp template through a live AiSensy campaign.",
  },
  {
    name: "Mailchimp",
    tab: "Email & Marketing",
    tag: "Email & Marketing",
    letter: "M",
    color: "#F2C230",
    soon: true,
    text: "Sync try-on leads and events into your Mailchimp audiences and journeys.",
  },
  {
    name: "Shopify Flow",
    tab: "Automations",
    tag: "Automations",
    letter: "S",
    color: "#5BA58C",
    soon: true,
    text: "Trigger Shopify Flow automations when a shopper confirms after a try-on.",
  },
  {
    name: "Gorgias",
    tab: "Support",
    tag: "Customer Support",
    letter: "G",
    color: "#6B7280",
    soon: true,
    text: "See a shopper's try-on looks inside the same support conversation.",
  },
  {
    name: "Meta (Facebook & Instagram)",
    tab: "Advertising",
    tag: "Advertising",
    letter: "M",
    color: "#3B82F6",
    soon: true,
    text: "Build try-on audiences for retargeting across Facebook and Instagram ads.",
  },
  {
    name: "Google Analytics 4",
    tab: "Analytics",
    tag: "Analytics & Insights",
    letter: "G",
    color: "#F59E0B",
    soon: true,
    text: "Send try-on events to GA4 for funnel and conversion analysis.",
  },
  {
    name: "SMS (Attentive & Postscript)",
    tab: "SMS",
    tag: "SMS marketing",
    letter: "S",
    color: "#9CA3AF",
    soon: true,
    text: "Trigger SMS flows from real try-on activity in your SMS platform.",
  },
];

const LEADS_IMG = "/assets/img/product/brix-leads-dashboard.png";

function IntegrationCard({ item }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35 }}
      whileHover={item.soon ? undefined : { y: -6 }}
      className={`group relative overflow-hidden rounded-2xl border border-brix-ink/10 bg-white p-5 shadow-[0_10px_30px_-22px_rgba(43,36,64,0.5)] ${
        item.soon
          ? "opacity-80"
          : "hover:border-[#C93B83]/40 hover:shadow-[0_22px_46px_-22px_rgba(63,148,236,0.55)]"
      }`}
    >
      {!item.soon && (
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#C93B83] to-[#bf5c8e] transition-transform duration-500 group-hover:scale-x-100"
        />
      )}
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-md bg-[#F3F1F7] px-2.5 py-1 text-xs font-medium text-brix-ink">
          {item.tag}
        </span>
        {item.soon && (
          <span className="text-xs text-brix-muted">Coming soon</span>
        )}
      </div>
      <div className="mt-4 flex gap-3">
        <span
          aria-hidden
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-base font-bold text-white transition duration-300 group-hover:rotate-6 group-hover:scale-110"
          style={{ background: item.color }}
        >
          {item.letter}
        </span>
        <div>
          <h4 className="text-base font-bold text-brix-ink">{item.name}</h4>
          <p className="mt-1 text-sm leading-6 text-brix-muted">{item.text}</p>
        </div>
      </div>
    </motion.article>
  );
}

function LeadsImage() {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-gradient-to-br from-[#C93B83]/10 to-[#bf5c8e]/15 text-sm text-brix-muted">
      Add public{LEADS_IMG}
    </div>
  ) : (
    <img
      src={LEADS_IMG}
      alt="Brix Try-On leads dashboard: leads, conversion over time, acquisition channel, funnel and top tried-on products"
      loading="lazy"
      onError={() => setFailed(true)}
      className="w-full rounded-2xl border border-brix-ink/10"
    />
  );
}

function IntegrationsSection() {
  const [view, setView] = useState("integrations");
  const [tab, setTab] = useState("All");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const matches = INTEGRATIONS.filter(
    (i) =>
      (tab === "All" || i.tab === tab) &&
      (!q || `${i.name} ${i.tag} ${i.text}`.toLowerCase().includes(q)),
  );
  const showGroups = tab === "All" && !q;
  const recommended = INTEGRATIONS.filter((i) => i.recommended);
  const more = INTEGRATIONS.filter((i) => !i.recommended);
  const count = (t) =>
    t === "All"
      ? INTEGRATIONS.length
      : INTEGRATIONS.filter((i) => i.tab === t).length;

  const grid = "mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="integrations" className="section-space">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <SectionHeading
            eyebrow="Integrations"
            title="Connect the tools"
            highlight="you already use."
            description="Send every confirmed try-on lead to your WhatsApp and automation tools, and see exactly who tried what in the Leads dashboard."
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="mt-12 overflow-hidden rounded-[28px] border border-brix-ink/10 bg-[#F8F7FB] shadow-[0_30px_80px_-44px_rgba(63,148,236,0.55)]"
        >
          <div className="flex items-center gap-2 border-b border-brix-ink/10 bg-white px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-brix-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-brix-ink/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-brix-ink/15" />
            <span className="ml-3 text-[11px] text-brix-muted">
              Brix Try-On · Integrations
            </span>
          </div>
          <div className="animate-gradient h-0.5 bg-gradient-to-r from-[#C93B83] via-[#bf5c8e] to-[#C93B83]" />

          <div className="p-5 sm:p-8">
            <h3 className="text-2xl font-bold text-brix-ink sm:text-3xl">
              {view === "integrations" ? "Integrations" : "Leads Dashboard"}
            </h3>
            <p className="mt-1 text-sm text-brix-muted">
              {view === "integrations"
                ? "Connect the tools you already use to get more from your virtual try-on."
                : "Every shopper who left their details in the try-on, with the product they tried and their look."}
            </p>

            <div
              className="mt-5 inline-flex rounded-xl bg-white p-1 text-sm font-semibold shadow-sm"
              role="tablist"
            >
              {[
                ["integrations", "Integrations", null],
                ["leads", "Leads", "19"],
              ].map(([key, label, badge]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={view === key}
                  onClick={() => setView(key)}
                  className={`relative flex items-center gap-2 rounded-lg px-4 py-2 transition ${
                    view === key
                      ? "text-white"
                      : "text-brix-muted hover:text-brix-ink"
                  }`}
                >
                  {view === key && (
                    <motion.span
                      layoutId="view-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#C93B83] to-[#bf5c8e] shadow-[0_10px_24px_-10px_rgba(201,59,131,0.7)]"
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    {label}
                    {badge && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] ${view === key ? "bg-white/25" : "bg-brix-ink/10"}`}
                      >
                        {badge}
                      </span>
                    )}
                  </span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {view === "leads" ? (
                <motion.div
                  key="leads"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-6"
                >
                  <LeadsImage />
                  <p className="mt-3 text-[11px] text-brix-muted">
                    Sample data. Representational.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="integrations"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="mt-6 flex flex-col gap-3 border-b border-brix-ink/10 lg:flex-row lg:items-center lg:justify-between">
                    <div
                      className="-mb-px flex gap-5 overflow-x-auto"
                      role="tablist"
                    >
                      {TABS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          role="tab"
                          aria-selected={tab === t}
                          onClick={() => setTab(t)}
                          className={`relative flex shrink-0 items-center gap-1.5 pb-3 text-sm font-medium transition ${
                            tab === t
                              ? "text-brix-ink"
                              : "text-brix-muted hover:text-brix-ink"
                          }`}
                        >
                          {tab === t && (
                            <motion.span
                              layoutId="int-underline"
                              transition={{
                                type: "spring",
                                stiffness: 380,
                                damping: 32,
                              }}
                              className="absolute inset-x-0 -bottom-px h-0.5 rounded-full bg-gradient-to-r from-[#C93B83] to-[#bf5c8e]"
                            />
                          )}
                          {t}
                          <span
                            className={`rounded-full px-1.5 text-[11px] font-semibold ${tab === t ? "bg-gradient-to-r from-[#C93B83] to-[#bf5c8e] text-white" : "text-brix-muted"}`}
                          >
                            {count(t)}
                          </span>
                        </button>
                      ))}
                    </div>

                    <label className="relative mb-3 block lg:w-56">
                      <Search
                        size={15}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-brix-muted"
                      />
                      <input
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search integrations"
                        aria-label="Search integrations"
                        className="w-full rounded-lg border border-brix-ink/10 bg-white py-2 pl-9 pr-3 text-sm text-brix-ink outline-none focus:border-[#C93B83] focus:ring-2 focus:ring-[#C93B83]/10"
                      />
                    </label>
                  </div>

                  {showGroups ? (
                    <>
                      <h4 className="mt-7 text-sm font-bold text-brix-ink">
                        Recommended for you
                      </h4>
                      <div className={grid}>
                        {recommended.map((i) => (
                          <IntegrationCard key={i.name} item={i} />
                        ))}
                      </div>
                      <h4 className="mt-8 text-sm font-bold text-brix-ink">
                        More integrations
                      </h4>
                      <div className={grid}>
                        {more.map((i) => (
                          <IntegrationCard key={i.name} item={i} />
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className={`${grid} mt-7`}>
                      <AnimatePresence mode="popLayout">
                        {matches.map((i) => (
                          <IntegrationCard key={i.name} item={i} />
                        ))}
                      </AnimatePresence>
                      {matches.length === 0 && (
                        <p className="col-span-full py-10 text-center text-sm text-brix-muted">
                          No integrations match your search.
                        </p>
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

const sample = examples.find((e) => e.slug === "evening-gown") ?? examples[0];

const CHANNELS = [
  ["whatsapp", "WhatsApp", MessageCircle],
  ["email", "Email", Mail],
];

const getSteps = (channel) => [
  {
    icon: Camera,
    title: "Shopper tries a look",
    text: "The try-on image is saved with the shopper's session.",
  },
  {
    icon: BellRing,
    title: "30 minutes later",
    text: "ZingBot checks if they still haven't bought.",
  },
  {
    icon: Send,
    title: "Reminder goes out",
    text:
      channel === "whatsapp"
        ? "The try-on image is sent automatically on WhatsApp."
        : "The try-on image is sent automatically by email.",
  },
];

function PreviewImage() {
  const [failed, setFailed] = useState(false);

  return failed ? (
    <div className="h-36 w-1/2 max-w-[160px] rounded-lg bg-gradient-to-br from-[#C93B83]/15 to-[#bf5c8e]/15" />
  ) : (
    <img
      src={sample.looks[0].tryon}
      alt="Try-on look sent in the reminder"
      onError={() => setFailed(true)}
      className="block h-40 w-full max-w-[160px] rounded-lg object-cover object-top"
    />
  );
}

function ReminderPreview({ channel }) {
  const isWhatsApp = channel === "whatsapp";

  return (
    <div className="mx-auto w-full max-w-[310px] overflow-hidden rounded-[32px] border-[5px] border-brix-ink/10 bg-white shadow-[0_30px_80px_-40px_rgba(43,36,64,0.5)]">
      <div className="border-b border-brix-ink/10 px-4 py-3">
        <div className="flex items-center justify-between text-[10px] font-semibold text-brix-muted">
          <span>Try-on saved</span>
          <span>30 min later</span>
        </div>

        <div className="mt-2 h-1 overflow-hidden rounded-full bg-brix-ink/10">
          <motion.div
            key={channel}
            className="h-full rounded-full bg-gradient-to-r from-[#C93B83] to-[#bf5c8e]"
            initial={{ width: 0 }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.6 }}
          />
        </div>
      </div>

      {isWhatsApp ? (
        <div className="bg-[#EDE8DF]">
          <div className="flex items-center gap-3 bg-[#075E54] px-4 py-3 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
              <MessageCircle size={18} />
            </span>
            <div>
              <p className="text-sm font-semibold">Brix Try-On</p>
              <p className="text-[10px] text-white/70">Business account</p>
            </div>
          </div>

          <div className="min-h-[350px] space-y-3 p-3">
            <p className="mx-auto w-fit rounded-md bg-white/80 px-3 py-1 text-[9px] text-brix-muted shadow-sm">
              Today
            </p>

            <motion.div
              key={channel}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.7, duration: 0.5 }}
              className="max-w-[95%] rounded-xl rounded-tl-sm bg-white p-2.5 shadow-sm"
            >
              <div className="mt-2 overflow-hidden rounded-lg">
                <PreviewImage />
              </div>

              <p className="text-[13px] mt-3 font-bold text-brix-ink">
                Hi Sam!! Your next favourite look is waiting!
              </p>

              <p className="mt-1.5 text-[11px] leading-5 text-brix-muted">
                Remember the {sample.title.toLowerCase()} you tried on? Your
                look is ready. Take another look and make it yours!
              </p>

              <p className="mt-1.5 text-[11px] leading-5 text-brix-muted">
                Great looks don't wait. Grab yours before it's gone! ✨
              </p>

              <p className="mt-2 rounded-lg bg-brix-pink py-2.5 text-center text-xs font-bold text-white">
                Grab your Look
              </p>

              <p className="mt-2 flex items-center justify-end gap-1 text-[9px] text-brix-muted">
                Sent automatically
                <CheckCheck size={12} className="text-[#53A8CF]" />
              </p>
            </motion.div>
          </div>
        </div>
      ) : (
        <div className="bg-[#F5F4F8]">
          <div className="flex items-center justify-between border-b border-brix-ink/10 bg-white px-4 py-3">
            <div className="flex items-center gap-2">
              <Mail size={17} className="text-brix-ink" />
              <span className="text-sm font-bold text-brix-ink">Inbox</span>
            </div>
            <span className="text-[10px] text-brix-muted">Email</span>
          </div>

          <motion.div
            key={channel}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 1.7, duration: 0.5 }}
            className="min-h-[350px] bg-white p-3"
          >
            <p className="text-[9px] font-semibold uppercase tracking-wider text-brix-muted">
              New message
            </p>

            <h3 className="mt-2 text-sm font-bold leading-5 text-brix-ink">
              Your try-on is ready. Your look is waiting!
            </h3>

            <div className="mt-3 flex items-center gap-2 border-b border-brix-ink/10 pb-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brix-pink text-xs font-bold text-white">
                Z
              </span>
              <div>
                <p className="text-[11px] font-semibold text-brix-ink">
                  ZingBot
                </p>
                <p className="text-[9px] text-brix-muted">To: You</p>
              </div>
            </div>

            <div className="pt-3">
              <p className="text-[12px] font-bold text-brix-ink">
                Hey, your style is calling!
              </p>

              <p className="mt-2 text-[11px] leading-5 text-brix-muted">
                Still thinking about the {sample.title.toLowerCase()}? Your
                virtual try-on is ready. See how it looks on you and find your
                perfect fit.
              </p>

              <div className="mt-3 overflow-hidden rounded-lg">
                <PreviewImage />
              </div>

              <p className="mt-3 rounded-lg bg-brix-pink py-2.5 text-center text-xs font-bold text-white">
                Grab your order
              </p>

              <p className="mt-3 text-center text-[9px] text-brix-muted">
                Sent automatically by ZingBot
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

function RemindersSection() {
  const [channel, setChannel] = useState("whatsapp");
  const steps = getSteps(channel);

  return (
    <section id="reminders" className="section-space">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <SectionHeading
            eyebrow="Automatic reminders"
            title="WhatsApp or email,"
            highlight="with a reminder after 30 minutes."
          />
          <div className="mt-8 flex justify-center">
            <div
              className="inline-flex rounded-xl bg-white p-1 text-sm font-semibold shadow-sm"
              role="tablist"
              aria-label="Reminder channel"
            >
              {CHANNELS.map(([key, label, Icon]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={channel === key}
                  onClick={() => setChannel(key)}
                  className={`relative flex items-center gap-2 rounded-lg px-4 py-2 transition ${
                    channel === key
                      ? "text-white"
                      : "text-brix-muted hover:text-brix-ink"
                  }`}
                >
                  {channel === key && (
                    <motion.span
                      layoutId="channel-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#C93B83] to-[#bf5c8e] shadow-[0_10px_24px_-10px_rgba(201,59,131,0.7)]"
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <Icon size={15} /> {label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="order-2 lg:order-1"
          >
            <ol className="relative mt-8 space-y-5">
              <motion.span
                aria-hidden
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                className="absolute bottom-6 left-[21px] top-6 w-0.5 origin-top rounded-full bg-gradient-to-b from-[#C93B83] to-[#bf5c8e]"
              />
              {steps.map(({ icon: Icon, title, text }, i) => (
                <motion.li
                  key={title}
                  variants={fadeUp}
                  className="relative flex gap-4 rounded-2xl border border-[#C93B83]/15 bg-white p-4 shadow-[0_14px_36px_-24px_rgba(63,148,236,0.5)]"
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
                    className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C93B83] to-[#bf5c8e] text-white"
                  >
                    <Icon size={19} />
                  </motion.span>
                  <div>
                    <p className="text-xs font-bold text-brix-pink">
                      Step {i + 1}
                    </p>
                    <h3 className="text-base font-bold text-brix-ink">
                      {title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-6 text-brix-muted">
                      {text}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="order-first lg:order-last"
          >
            <div className="relative">
              <div
                aria-hidden
                className="animate-float absolute left-1/2 top-1/2 -z-10 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#C93B83]/30 to-[#bf5c8e]/30 blur-3xl"
              />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <ReminderPreview key={channel} channel={channel} />
              </motion.div>
            </div>
            <p className="mt-4 text-center text-[11px] text-brix-muted">
              Illustrative preview. The reminder uses the shopper's own try-on
              image.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

export default function IntegrationsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-brand-soft relative overflow-hidden">
        <div
          aria-hidden
          className="animate-float pointer-events-none absolute -left-40 top-10 h-[460px] w-[460px] rounded-full bg-[#C93B83]/20 blur-3xl"
        />
        <div
          aria-hidden
          className="animate-float pointer-events-none absolute -right-44 top-[35%] h-[520px] w-[520px] rounded-full bg-[#bf5c8e]/20 blur-3xl [animation-delay:-5s]"
        />
        <div
          aria-hidden
          className="animate-float pointer-events-none absolute -left-24 bottom-10 h-[420px] w-[420px] rounded-full bg-[#bf5c8e]/20 blur-3xl [animation-delay:-9s]"
        />

        <div className="relative">
          <RemindersSection />
          <IntegrationsSection />
          <CtaSection />
        </div>
      </div>
    </MotionConfig>
  );
}

function CtaSection() {
  return (
    <>
      <section className="py-10 sm:py-12">
        <Container>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="animate-gradient mx-auto max-w-3xl rounded-[32px] border border-white/60 bg-gradient-to-r from-[#FBBAD6] via-[#E5C4E8] to-[#B7D5FB] p-8 text-center shadow-[0_30px_80px_-40px_rgba(201,59,131,0.6)] sm:p-10"
          >
            <h2 className="text-3xl font-bold tracking-tight text-brix-ink">
              Ready to connect your tools?
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button onClick={openAccess}>Get Access</Button>
              <Button variant="outline" href="#/merchant-controls">
                Merchant controls
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </>
  );
}