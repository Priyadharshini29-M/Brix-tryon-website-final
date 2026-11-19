import { useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Plus, Ruler, Sparkles, Trash2, Wand2 } from "lucide-react";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import MerchantControls from "../components/sections/MerchantControls";
import { openAccess } from "../lib/access";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};
const view = { once: true, margin: "-80px" };

const PRESETS = {
  dresses: {
    label: "Women's dresses",
    cols: ["Bust", "Waist", "Hip"],
    rows: [
      ["XS", "80", "62", "86"],
      ["S", "84", "66", "90"],
      ["M", "88", "70", "94"],
      ["L", "92", "74", "98"],
      ["XL", "97", "79", "103"],
    ],
  },
  shirts: {
    label: "Men's shirts",
    cols: ["Chest", "Waist", "Shoulder"],
    rows: [
      ["S", "91", "76", "43"],
      ["M", "97", "82", "45"],
      ["L", "102", "87", "47"],
      ["XL", "107", "92", "49"],
    ],
  },
};

const pickPreset = (text) => {
  if (/women|woman|dress|gown|saree|skirt/i.test(text)) return "dresses";
  return /\b(men|man|shirts?|kurta|sherwani|suit)/i.test(text)
    ? "shirts"
    : "dresses";
};

function ChartTable({ chart, loading, animKey }) {
  if (loading) {
    return (
      <div
        className="space-y-2.5"
        aria-busy="true"
        aria-label="Generating size chart"
      >
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="h-9 animate-pulse rounded-lg bg-[#C93B83]/10"
            style={{ animationDelay: `${i * 120}ms` }}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-brix-ink/10">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-brix-ink text-left text-xs text-white">
            <th className="px-4 py-3 font-semibold">Size</th>
            {chart.cols.map((c) => (
              <th key={c} className="px-4 py-3 font-semibold">
                {c} (cm)
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {chart.rows.map((row, r) => (
            <motion.tr
              key={`${animKey}-${r}`}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: r * 0.12, duration: 0.4 }}
              className={`border-t border-brix-ink/10 ${r % 2 ? "bg-[#F8F7FB]" : "bg-white"}`}
            >
              {row.map((cell, c) => (
                <td
                  key={c}
                  className={`px-4 py-3 ${c === 0 ? "font-bold text-brix-pink" : "text-brix-ink"}`}
                >
                  {cell || "—"}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SizeChartSection() {
  const [mode, setMode] = useState("ai");
  const [prompt, setPrompt] = useState(
    "Create a size chart for women's dresses",
  );
  const [chart, setChart] = useState(PRESETS.dresses);
  const [loading, setLoading] = useState(false);
  const [animKey, setAnimKey] = useState(0);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const generate = () => {
    clearTimeout(timer.current);
    setLoading(true);
    timer.current = setTimeout(() => {
      setChart(PRESETS[pickPreset(prompt)]);
      setAnimKey((k) => k + 1);
      setLoading(false);
    }, 1400);
  };

  const setCell = (r, c, v) =>
    setChart((ch) => ({
      ...ch,
      rows: ch.rows.map((row, ri) =>
        ri === r ? row.map((cell, ci) => (ci === c ? v : cell)) : row,
      ),
    }));
  const setCol = (c, v) =>
    setChart((ch) => ({
      ...ch,
      cols: ch.cols.map((x, i) => (i === c ? v : x)),
    }));
  const addRow = () =>
    setChart((ch) => ({ ...ch, rows: [...ch.rows, ["", "", "", ""]] }));
  const removeRow = (r) =>
    setChart((ch) => ({ ...ch, rows: ch.rows.filter((_, i) => i !== r) }));

  const cell =
    "w-full rounded-lg border border-brix-ink/10 bg-white px-2 py-1.5 text-sm text-brix-ink outline-none focus:border-[#C93B83] focus:ring-2 focus:ring-[#C93B83]/10";

  return (
    <section id="size-chart" className="section-space bg-white">
      <Container>
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
        >
          <SectionHeading
            eyebrow="Size chart builder"
            title="Create a neat size chart"
            highlight="with AI or by hand."
            description="Let the AI assistant draft a chart from one sentence, or build it manually row by row. Either way, shoppers get a clean, readable size chart."
          />
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={view}
          className="mt-12 grid gap-6 lg:grid-cols-2"
        >
          <div className="rounded-[28px] border border-[#C93B83]/15 bg-[#FFF9FC] p-6 shadow-[0_24px_60px_-34px_rgba(201,59,131,0.45)]">
            <div
              className="inline-flex rounded-full bg-brix-ink/5 p-1 text-xs font-semibold"
              role="tablist"
            >
              {[
                ["ai", "AI assistant", Wand2],
                ["manual", "Manual", Ruler],
              ].map(([key, label, Icon]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={mode === key}
                  onClick={() => setMode(key)}
                  className={`relative flex items-center gap-1.5 rounded-full px-4 py-2 transition ${
                    mode === key ? "text-white" : "text-brix-muted"
                  }`}
                >
                  {mode === key && (
                    <motion.span
                      layoutId="size-tab"
                      className="absolute inset-0 rounded-full bg-brix-pink"
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    <Icon size={14} /> {label}
                  </span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              {mode === "ai" ? (
                <motion.div
                  key="ai"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5"
                >
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold text-brix-ink/70">
                      Tell the assistant what you sell
                    </span>
                    <textarea
                      value={prompt}
                      onChange={(e) => setPrompt(e.target.value)}
                      rows={3}
                      className="w-full resize-none rounded-xl border border-brix-ink/10 bg-white p-3 text-sm text-brix-ink outline-none focus:border-[#C93B83] focus:ring-2 focus:ring-[#C93B83]/10"
                    />
                  </label>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {Object.values(PRESETS).map((p) => (
                      <button
                        key={p.label}
                        type="button"
                        onClick={() =>
                          setPrompt(
                            `Create a size chart for ${p.label.toLowerCase()}`,
                          )
                        }
                        className="rounded-full border border-[#C93B83]/30 bg-white px-3 py-1.5 text-xs font-semibold text-brix-ink transition hover:border-[#C93B83] hover:text-brix-pink"
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>

                  <Button
                    className="mt-5 w-full"
                    onClick={generate}
                    disabled={loading}
                  >
                    <Sparkles size={16} />
                    {loading ? "Generating…" : "Generate size chart"}
                  </Button>
                  <p className="mt-3 text-[11px] text-brix-muted">
                    Review and edit the draft before publishing. Simulated demo.
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="manual"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5"
                >
                  <div
                    className="grid items-center gap-2 text-[11px] font-semibold text-brix-muted"
                    style={{
                      gridTemplateColumns: `64px repeat(${chart.cols.length}, 1fr) 28px`,
                    }}
                  >
                    <span>Size</span>
                    {chart.cols.map((c, i) => (
                      <input
                        key={i}
                        aria-label={`Column ${i + 1} name`}
                        value={c}
                        onChange={(e) => setCol(i, e.target.value)}
                        className={`${cell} font-semibold`}
                      />
                    ))}
                    <span />
                  </div>

                  <div className="mt-2 max-h-64 space-y-2 overflow-y-auto pr-1">
                    {chart.rows.map((row, r) => (
                      <div
                        key={r}
                        className="grid items-center gap-2"
                        style={{
                          gridTemplateColumns: `64px repeat(${chart.cols.length}, 1fr) 28px`,
                        }}
                      >
                        {row.map((v, c) => (
                          <input
                            key={c}
                            aria-label={`Row ${r + 1} ${c === 0 ? "size" : chart.cols[c - 1]}`}
                            value={v}
                            onChange={(e) => setCell(r, c, e.target.value)}
                            className={cell}
                          />
                        ))}
                        <button
                          type="button"
                          onClick={() => removeRow(r)}
                          aria-label={`Remove row ${r + 1}`}
                          className="text-brix-muted transition hover:text-brix-pink"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    className="mt-4"
                    onClick={addRow}
                  >
                    <Plus size={15} /> Add row
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="rounded-[28px] border border-brix-ink/10 bg-white p-6 shadow-[0_24px_60px_-34px_rgba(63,148,236,0.45)]">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-brix-muted">
                  What shoppers see
                </p>
                <h3 className="mt-1 text-lg font-bold text-brix-ink">
                  Size chart
                </h3>
              </div>
              <span className="rounded-full bg-brix-pink/10 px-3 py-1 text-[11px] font-semibold text-brix-pink">
                {chart.rows.length} sizes
              </span>
            </div>
            <ChartTable
              chart={chart}
              loading={loading}
              animKey={mode === "manual" ? "m" : animKey}
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default function MerchantControlsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden bg-gradient-to-b from-[#C93B83]/10 to-[#F8F7FB] py-14 sm:py-20">
        <motion.div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-24 h-96 w-96 rounded-full bg-[#3F94EC]/15 blur-3xl"
          animate={{ y: [0, 24, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <Container>
          <motion.div variants={fadeUp} initial="hidden" animate="show">
            <SectionHeading
              eyebrow="Merchant controls"
              title="Run the try-on"
              highlight="from one place."
              description="Style the widget, choose which products show try-on, track what shoppers do, and build neat size charts."
            />
          </motion.div>
        </Container>
      </section>

      <MerchantControls />
      <SizeChartSection />

      <section className="bg-white py-10 sm:py-8">
        <Container>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={view}
            className="mx-auto max-w-2xl text-center"
          >
            <h2 className="text-3xl font-bold tracking-tight text-brix-ink">
              Ready to set it up for your store?
            </h2>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button onClick={openAccess}>Get Access</Button>
              <Button variant="outline" href="#pricing">
                See pricing
              </Button>
            </div>
          </motion.div>
        </Container>
      </section>
    </MotionConfig>
  );
}
