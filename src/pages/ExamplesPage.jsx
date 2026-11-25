import { useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { Sparkles } from "lucide-react";
import Container from "../components/ui/Container";
import Button from "../components/ui/Button";
import { openAccess } from "../lib/access";
import { CATEGORIES, examples } from "../data/examples";
import SectionHeading from "../components/ui/SectionHeading";

const PAGE_SIZE = 20;

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const inView = { once: true, margin: "-60px" };

// Same reveal order as the Hero: garment, +, shopper, =, fitting, try-on.
const T_GARMENT = 0.1;
const T_PLUS = 0.7;
const T_SHOPPER = 0.9;
const T_EQUALS = 1.5;
const T_FITTING = 1.4;
const T_TRYON = 2.3;

function Img({ src, alt, className = "" }) {
  const [failedSrc, setFailedSrc] = useState(null);
  if (failedSrc === src) {
    return (
      <div
        className={`bg-gradient-to-br from-[#C93B83]/10 to-[#bf5c8e]/15 ${className}`}
        aria-label={alt}
      />
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={`object-cover ${className}`}
    />
  );
}

// Round "+" / "=" badge that pops in like the Hero.
function Op({ children, delay = 0, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-10 ${className}`}
    >
      <motion.span
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={inView}
        transition={{
          delay: reduce ? 0 : delay,
          type: "spring",
          stiffness: 420,
          damping: 18,
        }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C93B83] text-sm font-bold leading-none text-white shadow-md ring-2 ring-white"
      >
        {children}
      </motion.span>
    </span>
  );
}

// One-line "how to read this" legend shown above the cards.
function Legend() {
  const chip =
    "rounded-full border border-[#C93B83]/20 bg-white px-3 py-1 text-xs font-semibold text-[#2B2440]";
  const op =
    "flex h-6 w-6 items-center justify-center rounded-full bg-[#C93B83] text-xs font-bold text-white";
  return (
    <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
      <span className={chip}>Garment</span>
      <span className={op}>+</span>
      <span className={chip}>Shopper photo</span>
      <span className={op}>=</span>
      <span className={`${chip} border-[#C93B83] text-[#C93B83]`}>
        AI try-on
      </span>
    </div>
  );
}

function ExampleCard({ item }) {
  const [active, setActive] = useState(0);
  const look = item.looks[active];
  const reduce = useReducedMotion();
  const t = (n) => (reduce ? 0 : n);
  const from = (v) => (reduce ? false : v);

  return (
    <motion.div
      layout
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={inView}
      exit={{ opacity: 0, scale: 0.94 }}
      whileHover={{ y: -8, rotate: -0.4 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      className="group rounded-3xl bg-gradient-to-br from-[#C93B83]/30 to-[#bf5c8e]/30 p-[1.5px] shadow-[0_18px_44px_-24px_rgba(63,148,236,0.55)] transition-[background,box-shadow] duration-500 hover:from-[#C93B83] hover:to-[#bf5c8e] hover:shadow-[0_28px_60px_-24px_rgba(201,59,131,0.55)]"
    >
      <article className="h-full overflow-hidden rounded-[22px] bg-white p-4 sm:p-5">
        <div className="mb-4 flex items-baseline justify-between gap-3">
          <h3 className="text-base font-bold text-[#2B2440]">{item.title}</h3>
          <p className="shrink-0 text-xs text-[#5C5675]">
            Try on · Size {item.size}
          </p>
        </div>

        {/* Garment  +  Shopper  =  Try on  (reveals in the same order as the Hero) */}
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-[1fr_1fr_1.3fr]">
          <figure>
            <div className="overflow-hidden rounded-2xl bg-[#F3F0F7]">
              <motion.div
                key={`g-${look.tryon}`}
                initial={from({ opacity: 0, scale: 0.94 })}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={inView}
                transition={{
                  delay: t(T_GARMENT),
                  duration: t(0.5),
                  ease: "easeOut",
                }}
              >
                <Img
                  src={item.garment}
                  alt={`${item.title} garment`}
                  className="aspect-[3/4] w-full"
                />
              </motion.div>
            </div>
            <figcaption className="mt-2 text-center text-[11px] font-semibold text-[#5C5675]">
              Garment
            </figcaption>
          </figure>

          <figure className="relative">
            <div className="overflow-hidden rounded-2xl bg-[#F3F0F7]">
              <motion.div
                key={`s-${look.tryon}`}
                initial={from({ y: "-100%", opacity: 0 })}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={inView}
                transition={{
                  delay: t(T_SHOPPER),
                  duration: t(0.65),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Img
                  key={look.shopper}
                  src={look.shopper}
                  alt="Shopper photo"
                  className="aspect-[3/4] w-full"
                />
              </motion.div>
            </div>
            <figcaption className="mt-2 text-center text-[11px] font-semibold text-[#5C5675]">
              Shopper
            </figcaption>
            <Op
              key={`plus-${look.tryon}`}
              delay={T_PLUS}
              className="-left-[24px] top-[calc(50%-14px)]"
            >
              +
            </Op>
          </figure>

          <figure className="relative col-span-2 mx-auto w-full max-w-[240px] sm:col-span-1 sm:max-w-none">
            <div className="relative overflow-hidden rounded-2xl bg-[#F3F0F7] ring-2 ring-[#C93B83]/60 shadow-[0_18px_40px_-20px_rgba(201,59,131,0.6)]">
              <motion.div
                key={`t-${look.tryon}`}
                initial={from({
                  opacity: 0,
                  filter: "blur(14px)",
                  scale: 1.06,
                })}
                whileInView={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                viewport={inView}
                transition={{
                  delay: t(T_TRYON),
                  duration: t(0.7),
                  ease: "easeOut",
                }}
              >
                <Img
                  src={look.tryon}
                  alt={`${item.title} try-on result`}
                  className="aspect-[3/4] w-full transition-transform duration-700 group-hover:scale-105"
                />
              </motion.div>

              {!reduce && (
                <motion.div
                  key={`fit-${look.tryon}`}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: [0, 1, 1, 0] }}
                  viewport={inView}
                  transition={{
                    delay: T_FITTING,
                    duration: T_TRYON - T_FITTING + 0.1,
                    times: [0, 0.2, 0.8, 1],
                  }}
                  className="pointer-events-none absolute inset-0 grid place-items-center overflow-hidden bg-[#F3F0F7]"
                >
                  <motion.div
                    className="absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "220%" }}
                    transition={{ duration: 0.9, repeat: 2, ease: "linear" }}
                  />
                  <span className="relative rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold text-[#C93B83] shadow-sm">
                    Fitting…
                  </span>
                </motion.div>
              )}

              <motion.span
                key={`badge-${look.tryon}`}
                initial={from({ opacity: 0, scale: 0.8 })}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={inView}
                transition={{ delay: t(T_TRYON + 0.5), duration: t(0.3) }}
                className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold text-[#C93B83] shadow-sm"
              >
                <Sparkles size={10} /> AI preview
              </motion.span>
            </div>
            <figcaption className="mt-2 text-center text-[11px] font-bold text-[#C93B83]">
              Try on
            </figcaption>
            <Op
              key={`eq-${look.tryon}`}
              delay={T_EQUALS}
              className="-top-[18px] left-1/2 -translate-x-1/2 sm:-left-[24px] sm:top-[calc(50%-14px)] sm:translate-x-0"
            >
              =
            </Op>
          </figure>
        </div>

        {item.looks.length > 1 && (
          <div className="mt-4 flex items-center gap-3">
            <span className="text-[11px] font-semibold text-[#5C5675]">
              Try a different shopper
            </span>
            <div className="flex items-center gap-2">
              {item.looks.map((l, i) => (
                <button
                  key={l.shopper}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show on shopper ${i + 1}`}
                  aria-pressed={i === active}
                  className={`h-9 w-9 overflow-hidden rounded-full border-2 transition ${
                    i === active
                      ? "border-[#C93B83]"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <Img src={l.shopper} alt="" className="h-full w-full" />
                </button>
              ))}
            </div>
          </div>
        )}
      </article>
    </motion.div>
  );
}

export default function ExamplesPage() {
  const [cat, setCat] = useState("All");
  const [showAll, setShowAll] = useState(false);
  const pageRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: pageRef });
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);

  const filtered = useMemo(
    () =>
      cat === "All" ? examples : examples.filter((e) => e.category === cat),
    [cat],
  );
  const visible = showAll ? filtered : filtered.slice(0, PAGE_SIZE);

  return (
    <MotionConfig
      reducedMotion="user"
      className="bg-[#F8F7FB] to-white text-white"
    >
      <div
        ref={pageRef}
        className="relative overflow-hidden bg-gradient-to-b from-[#C93B83]/12 via-white to-[#C93B83]/10"
      >
        <motion.div
          aria-hidden
          style={{ y: y1 }}
          className="pointer-events-none absolute -left-40 top-20 h-[460px] w-[460px]"
        >
          <motion.div
            className="h-full w-full rounded-full bg-[#C93B83]/20 blur-3xl"
            animate={{ x: [0, 60, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        <motion.div
          aria-hidden
          style={{ y: y2 }}
          className="pointer-events-none absolute -right-40 top-[30%] h-[520px] w-[520px]"
        >
          <motion.div
            className="h-full w-full rounded-full bg-[#bf5c8e]/20 blur-3xl"
            animate={{ x: [0, -70, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
        <motion.div
          aria-hidden
          style={{ y: y1 }}
          className="pointer-events-none absolute -left-20 top-[65%] h-[420px] w-[420px]"
        >
          <motion.div
            className="h-full w-full rounded-full bg-[#bf5c8e]/20 blur-3xl"
            animate={{ x: [0, 50, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>

        <section className="relative py-8 sm:py-10 bg-[#F8F7FB] to-white text-white">
          <Container>
            <motion.div
              variants={stagger}
              initial="hidden"
              animate="show"
              className="mx-auto max-w-3xl text-center"
            >
              <motion.span
                variants={fadeUp}
                className="inline-flex items-center gap-2 rounded-full border border-[#C93B83]/25 bg-white/70 px-4 py-1.5 text-xs font-bold uppercase tracking-[.18em] text-[#C93B83] backdrop-blur"
              >
                <Sparkles size={13} /> Examples
              </motion.span>
              <motion.h1
                variants={fadeUp}
                className="mt-4 text-3xl leading-tight text-[#2B2440] sm:text-4xl lg:text-5xl "
              >
                Real garments. Real people.{" "}
                <SectionHeading highlight="Nothing retouched."></SectionHeading>
              </motion.h1>
            </motion.div>
          </Container>
        </section>

        <section className="relative pb-8 bg-[#F8F7FB] to-white text-white">
          <Container>
            <motion.h2
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="text-center text-xl font-bold text-[#2B2440]"
            >
              All examples
            </motion.h2>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="mx-auto mt-2 max-w-2xl text-center"
            >
              <p className="text-sm leading-7 text-[#5C5675]">
                Every card shows the same three things: the brand’s garment
                photo, the shopper’s own photo, and the try-on made from them.
              </p>
              <Legend />
            </motion.div>

            <motion.div
              variants={stagger}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="-mx-4 mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
              role="tablist"
            >
              {CATEGORIES.map((c) => (
                <motion.button
                  key={c}
                  variants={fadeUp}
                  type="button"
                  role="tab"
                  aria-selected={c === cat}
                  onClick={() => {
                    setCat(c);
                    setShowAll(false);
                  }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative shrink-0 snap-start whitespace-nowrap rounded-full border px-4 py-2 text-sm font-semibold transition ${
                    c === cat
                      ? "border-transparent text-white"
                      : "border-[#2B2440]/15 bg-white/80 text-[#2B2440] hover:border-[#C93B83]/50"
                  }`}
                >
                  {c === cat && (
                    <motion.span
                      layoutId="examples-tab"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#C93B83] to-[#bf5c8e] shadow-[0_10px_24px_-10px_rgba(201,59,131,0.8)]"
                    />
                  )}
                  <span className="relative">{c}</span>
                </motion.button>
              ))}
            </motion.div>

            {/* 2 columns so each card has room for Garment + Shopper = Try on. Use lg:grid-cols-3 for 3. */}
            <motion.div layout className="mt-6 grid gap-6 lg:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {visible.map((item) => (
                  <ExampleCard key={item.slug} item={item} />
                ))}
              </AnimatePresence>
            </motion.div>

            {!showAll && filtered.length > PAGE_SIZE && (
              <div className="mt-6 text-center">
                <Button variant="outline" onClick={() => setShowAll(true)}>
                  Show all {filtered.length} examples
                </Button>
              </div>
            )}

            <motion.p
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="mx-auto mt-8 max-w-2xl text-center text-sm leading-7 text-[#5C5675]"
            >
              The way a product photo is shot can affect results, so try-on is
              enabled only where results hold up.
            </motion.p>
          </Container>
        </section>

        <section className="relative pb-10 pt-4 sm:pb-12">
          <Container>
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={inView}
              className="relative mx-auto max-w-3xl overflow-hidden rounded-[32px] border border-white/60 p-6 text-center shadow-[0_30px_80px_-40px_rgba(201,59,131,0.6)] sm:p-8"
            >
              <motion.div
                aria-hidden
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(120deg,#C93B83,#bf5c8e,#C93B83)",
                  backgroundSize: "300% 300%",
                }}
                animate={{
                  backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              />
              <div className="relative">
                <h2 className="text-3xl font-semibold tracking-tight text-[#2B2440]">
                  Want to see your own products?
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#2B2440]/80">
                  Get a try-on portfolio of your bestsellers and new arrivals,
                  or start a 7-day free trial on Shopify.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <motion.div
                    animate={{
                      boxShadow: [
                        "0 0 0 0 rgba(200, 124, 162, 0.45)",
                        "0 0 0 14px rgba(201,59,131,0)",
                      ],
                    }}
                    transition={{ duration: 1.8, repeat: Infinity }}
                    className="rounded-xl"
                  >
                    <Button onClick={openAccess}>Get Access</Button>
                  </motion.div>
                  <Button
                    variant="outline"
                    className="bg-white/70"
                    href="https://tryon.thebrix.io/app/auth/login"
                  >
                    Client Login
                  </Button>
                </div>
              </div>
            </motion.div>
          </Container>
        </section>
      </div>
    </MotionConfig>
  );
}
