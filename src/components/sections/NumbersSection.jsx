import { useEffect, useRef, useState } from "react";
import {
  MotionConfig,
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import Container from "../ui/Container";

const stats = [
  { value: 1, label: "photo is all a shopper needs to try on a look" },
  { value: 10, label: "free try-ons every month" },
  { value: 5, label: "minutes to install and go live" },
  { value: 3, label: "plans: Free, Growth and Enterprise" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.15 } } };

function CountUp({ to, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView || reduce) return undefined;
    const controls = animate(0, to, {
      duration: 2,
      delay,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
      onComplete: () => setDone(true),
    });
    return () => controls.stop();
  }, [inView, reduce, to, delay]);

  return (
    <motion.span
      ref={ref}
      animate={done ? { scale: [1.12, 1] } : { scale: 1 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="inline-block tabular-nums"
    >
      {reduce ? to : n}
    </motion.span>
  );
}

export default function NumbersSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section
        id="numbers"
        className="relative overflow-hidden bg-[#FFE8F1] py-8 sm:py-10"
      >
        {" "}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 -top-24 h-[460px] w-[460px] rounded-full border border-[#C93B83]/10"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-60 -top-44 h-[680px] w-[680px] rounded-full border border-[#C93B83]/[.07]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 bottom-0 h-72 w-72 rounded-full bg-white/50 blur-3xl"
        />
        <Container>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-[11px] font-medium uppercase tracking-[.35em] text-[#C93B83]">
              Brix-Tryon in numbers
            </p>
            <h2 className="mt-2 text-3xl font-medium tracking-tight text-brix-ink sm:text-4xl">
              What you get on day one
            </h2>
            <p className="mt-3 text-sm leading-7 text-brix-muted sm:text-base">
              The facts about the app. We will publish merchant results here
              once we have real ones to share.
            </p>
          </motion.div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
            className="mt-8 grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4 lg:gap-8"
          >
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                variants={fadeUp}
                className="flex flex-col items-center"
              >
                <p className="bg-gradient-to-b from-[#EC6AA6] to-[#D4529A] bg-clip-text text-5xl font-extrabold leading-none text-transparent sm:text-6xl">
                  <CountUp to={value} delay={i * 0.15} />
                </p>
                <p className="mt-3 max-w-[16rem] text-sm leading-6 text-brix-muted">
                  {label}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </Container>
      </section>
    </MotionConfig>
  );
}
