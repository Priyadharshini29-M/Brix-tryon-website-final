import { useEffect, useRef, useState } from "react";
import { ArrowRight, Star } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Container from "../ui/Container";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import SectionHeading from "../ui/SectionHeading";
import BeforeAfterSlider from "../ui/BeforeAfterSlider";
import { REVIEWS_URL, SHOPIFY_URL } from "../../lib/links";
import { openAccess } from "../../lib/access";
import {
  garments,
  garmentsHis,
  shopperPhoto,
  shopperPhotoHis,
} from "../../data/assets";

const AUTO_MS = 5500;
const IDLE_MS = 6000;

const list = [
  ...garments
    .slice(0, 2)
    .map((item) => ({ ...item, who: "her", uid: `her-${item.id}` })),
  ...garmentsHis
    .slice(0, 2)
    .map((item) => ({ ...item, who: "his", uid: `his-${item.id}` })),
];

const T_GARMENT = 0.1;
const T_PLUS = 0.7;
const T_SHOPPER = 0.9;
const T_EQUALS = 1.5;
const T_FITTING = 1.4;
const T_TRYON = 2.3;

function ShopifyLogo() {
  return (
    <img
      src="/assets/img/logo/shopify-logo.jpg"
      alt="Shopify"
      className="h-auto w-30"
    />
  );
}

function Img({ src, fallback, alt, className }) {
  const [failed, setFailed] = useState(false);
  return (
    <img
      src={failed && fallback ? fallback : src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}

function Op({ children, delay, className = "" }) {
  const reduce = useReducedMotion();
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute top-1/2 z-20 -translate-y-1/2 ${className}`}
    >
      <motion.span
        initial={reduce ? false : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          delay: reduce ? 0 : delay,
          type: "spring",
          stiffness: 420,
          damping: 18,
        }}
        className="grid h-[22px] w-[22px] place-items-center rounded-full bg-brix-pink text-[13px] font-bold leading-none text-white shadow-md"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function HeroSection() {
  const [selected, setSelected] = useState(0);
  const [compare, setCompare] = useState(false);
  const [hisShopperOk, setHisShopperOk] = useState(true);
  const [paused, setPaused] = useState(false);

  const resumeTimer = useRef(null);
  const reduce = useReducedMotion();

  const g = list[selected] ?? list[0];
  const shopper =
    g.who === "her"
      ? shopperPhoto
      : hisShopperOk
        ? shopperPhotoHis
        : shopperPhoto;

  const seqKey = g.uid;
  const t = (s) => (reduce ? 0 : s);
  const from = (v) => (reduce ? false : v);

  useEffect(() => {
    const probe = new Image();
    probe.onerror = () => setHisShopperOk(false);
    probe.src = shopperPhotoHis;
  }, []);

  useEffect(() => {
    if (paused || compare) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      setSelected((i) => (i + 1) % list.length);
    }, AUTO_MS);
    return () => clearInterval(id);
  }, [paused, compare, list.length]);

  useEffect(() => () => clearTimeout(resumeTimer.current), []);

  const touch = () => {
    setPaused(true);
    clearTimeout(resumeTimer.current);
    resumeTimer.current = setTimeout(() => setPaused(false), IDLE_MS);
  };

  const pick = (i) => {
    touch();
    setSelected(i);
    setCompare(false);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden bg-[#FBFAFD] bg-gradient-to-b from-[#C93B83]/10 via-[#C93B83]/[.05] to-white pb-20 pt-14 lg:pb-28 lg:pt-20"
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-brix-pink/5 blur-3xl" />
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <a
              href={REVIEWS_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-brix-ink/10 bg-white px-4 py-2 text-xs font-semibold text-brix-ink shadow-sm transition hover:border-brix-pink"
            >
              <Star size={14} className="fill-brix-yellow text-brix-yellow" />
              5.0 on the Shopify App Store
            </a>
            <div className="mt-4">
              <Badge tone="blue">Why Brix Try-On?</Badge>
            </div>
            <div className="mt-7 max-w-xl">
              <SectionHeading
                as="h1"
                align="left"
                title="AI virtual"
                highlight="try-on"
                suffix="for Shopify fashion stores."
                keepTogether
                titleClassName="text-[32px] leading-[1.12] tracking-[-.04em] min-[380px]:text-[40px] sm:text-6xl"
              />
            </div>

            <p className="mt-6 max-w-lg text-sm leading-8 text-brix-muted sm:text-base">
              Convert your traffic into smart leads. Shoppers upload one photo
              and see your clothes on themselves, right on the product page,
              with no account or install. Browsers turn into confident buyers:
              fewer doubts at the cart, fewer returns, more orders.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={openAccess}>
                Install Now <ArrowRight size={17} />
              </Button>
            </div>

            <div className="mt-9">
              <p className="text-[10px] font-bold uppercase tracking-[.18em] text-brix-muted/70">
                Live on
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={SHOPIFY_URL}
                  aria-label="Shopify"
                  className="flex items-center px-4 py-2 text-xs font-semibold text-brix-ink transition hover:border-brix-pink hover:text-brix-pink"
                >
                  <ShopifyLogo />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
          >
            <div className="overflow-hidden rounded-[28px] border border-brix-ink/10 bg-white p-4 shadow-[0_30px_90px_-45px_rgba(43,36,64,.35)] sm:p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="truncate text-sm font-semibold text-brix-ink">
                  {g.name}
                </p>
              </div>

              <p className="mb-2 text-[10px] font-bold uppercase tracking-[.18em] text-brix-muted">
                Pick a garment · tap to try on
              </p>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {list.map((item, i) => (
                  <button
                    key={item.uid}
                    onClick={() => pick(i)}
                    aria-label={item.name}
                    className={`h-20 w-16 shrink-0 overflow-hidden rounded-xl border-2 transition ${selected === i ? "border-brix-pink" : "border-transparent opacity-70 hover:opacity-100"}`}
                  >
                    <Img
                      key={item.garment}
                      src={item.garment}
                      fallback={item.tryon}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                <figure>
                  <div className="relative">
                    <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-[#F3F0F7]">
                      <motion.div
                        key={seqKey}
                        initial={from({ opacity: 0, scale: 0.94 })}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: t(T_GARMENT),
                          duration: t(0.5),
                          ease: "easeOut",
                        }}
                        className="h-full w-full"
                      >
                        <Img
                          key={seqKey}
                          src={g.garment}
                          fallback={g.tryon}
                          alt={`${g.name} on the brand's product photo`}
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    </div>
                  </div>
                  <figcaption className="mt-2 text-center text-[11px] font-semibold text-brix-muted">
                    Garment
                  </figcaption>
                </figure>

                <figure>
                  <div className="relative">
                    <div className="aspect-[3/4] overflow-hidden rounded-2xl bg-[#F3F0F7]">
                      <motion.div
                        key={seqKey}
                        initial={from({ y: "-100%", opacity: 0 })}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                          delay: t(T_SHOPPER),
                          duration: t(0.65),
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="h-full w-full"
                      >
                        <img
                          src={shopper}
                          alt="Shopper photo"
                          className="h-full w-full object-cover"
                        />
                      </motion.div>
                    </div>
                    <Op
                      key={`plus-${seqKey}`}
                      delay={T_PLUS}
                      className="-left-[15px] sm:-left-[17px]"
                    >
                      +
                    </Op>
                  </div>
                  <figcaption className="mt-2 text-center text-[11px] font-semibold text-brix-muted">
                    Shopper
                  </figcaption>
                </figure>

                <figure>
                  <div className="relative">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#F3F0F7]">
                      <motion.img
                        key={`tryon-${seqKey}`}
                        src={g.tryon}
                        alt={`${g.name} on the shopper, AI-generated preview`}
                        initial={from({
                          opacity: 0,
                          filter: "blur(14px)",
                          scale: 1.06,
                        })}
                        animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                        transition={{
                          delay: t(T_TRYON),
                          duration: t(0.7),
                          ease: "easeOut",
                        }}
                        className="h-full w-full object-cover"
                      />

                      {!reduce && (
                        <motion.div
                          key={`fit-${seqKey}`}
                          aria-hidden="true"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: [0, 1, 1, 0] }}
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
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          <span className="relative rounded-full bg-white/90 px-3 py-1 text-[10px] font-semibold text-brix-pink shadow-sm">
                            Fitting…
                          </span>
                        </motion.div>
                      )}

                      {!compare && (
                        <>
                          <motion.span
                            key={`badge-${seqKey}`}
                            initial={from({ opacity: 0, scale: 0.8 })}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              delay: t(T_TRYON + 0.5),
                              duration: t(0.3),
                            }}
                            className="absolute left-1.5 top-1.5 rounded-full bg-brix-pink px-1.5 py-0.5 text-[9px] font-semibold leading-none text-white"
                          >
                            AI preview
                          </motion.span>
                          <motion.span
                            key={`size-${seqKey}`}
                            initial={from({ opacity: 0, scale: 0.8 })}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              delay: t(T_TRYON + 0.65),
                              duration: t(0.3),
                            }}
                            className="absolute bottom-2 right-2 rounded-full bg-brix-ink px-3 py-1 text-[11px] font-semibold text-white"
                          >
                            Size M
                          </motion.span>
                        </>
                      )}

                      {compare && (
                        <div className="absolute inset-0 z-10 bg-[#F3F0F7]">
                          <BeforeAfterSlider
                            beforeImage={shopper}
                            afterImage={g.tryon}
                            className="h-full w-full rounded-none"
                          />
                        </div>
                      )}
                    </div>
                    <Op
                      key={`eq-${seqKey}`}
                      delay={T_EQUALS}
                      className="-left-[15px] sm:-left-[17px]"
                    >
                      =
                    </Op>
                  </div>
                  <figcaption className="mt-2 text-center text-[11px] font-semibold text-brix-muted">
                    Try on
                  </figcaption>
                </figure>
              </div>

              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="text-[10px] text-brix-muted">
                  Sample garments and shopper. Representational.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    touch();
                    setCompare((c) => !c);
                  }}
                >
                  {compare ? "Back to try on" : "Compare"}
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
