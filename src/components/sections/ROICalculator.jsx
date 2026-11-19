import { useMemo, useState } from "react";
import { TrendingUp, ShoppingCart, DollarSign } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

function Field({ label, value, onChange, min, max, step = 1, prefix = "" }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-semibold text-brix-ink/70">
        {label}
      </span>

      <div className="flex items-center rounded-xl border border-brix-ink/10 bg-[#FFF9FC] px-3 transition focus-within:border-[#C93B83] focus-within:ring-2 focus-within:ring-[#C93B83]/10">
        {prefix && (
          <span className="text-sm font-semibold text-brix-muted">
            {prefix}
          </span>
        )}

        <input
          type="number"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full bg-transparent px-2 py-2 text-sm font-semibold text-brix-ink outline-none"
        />
      </div>
    </label>
  );
}

export default function ROICalculator() {
  const [visitors, setVisitors] = useState(20000);
  const [aov, setAov] = useState(60);
  const [rate, setRate] = useState(2);
  const [lift, setLift] = useState(0.5);

  const result = useMemo(() => {
    const orders = (visitors * rate) / 100;
    const next = (visitors * (rate + lift)) / 100;

    return {
      orders,
      revenue: orders * aov,
      next,
      nextRevenue: next * aov,
      extra: (next - orders) * aov,
    };
  }, [visitors, aov, rate, lift]);

  const money = (n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <section id="roi" className="bg-[#FFF9FC] py-12 sm:py-16">
      <Container>
        <SectionHeading
          eyebrow="Plan your opportunity"
          title="Explore what a small"
          highlight="conversion lift could mean."
          description="Adjust the example inputs to model your store. This is a scenario calculator, not a guarantee of results."
        />

        <div className="mt-8 grid items-start gap-5 lg:grid-cols-[1.1fr_.9fr]">
          <figure className="overflow-hidden rounded-3xl border border-brix-ink/10 bg-white shadow-[0_24px_60px_-28px_rgba(63,148,236,0.45)]">
            <div className="flex items-center gap-2 border-b border-brix-ink/10 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-brix-ink/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-brix-ink/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-brix-ink/15" />
              <span className="ml-3 text-[11px] text-brix-muted">
                Brix Try-On · Dashboard
              </span>
            </div>
            <img
              src="/assets/img/product/brix-tryon-dashboard.png"
              alt="Brix Try-On analytics dashboard"
              loading="lazy"
              className="block w-full"
            />
          </figure>

          <div className="overflow-hidden rounded-3xl border border-[#C93B83]/15 bg-white shadow-[0_15px_50px_rgba(43,36,64,0.07)]">
            <div className="p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C93B83]/10 text-[#C93B83]">
                  <ShoppingCart size={18} />
                </div>

                <div>
                  <h3 className="text-base font-bold leading-tight text-brix-ink">
                    Your store assumptions
                  </h3>
                  <p className="text-xs text-brix-muted">
                    Monthly store performance
                  </p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <Field
                  label="Monthly visitors"
                  value={visitors}
                  onChange={setVisitors}
                  min={0}
                  max={10000000}
                />

                <Field
                  label="Average order value"
                  value={aov}
                  onChange={setAov}
                  min={0}
                  max={1000000}
                  prefix="$"
                />

                <Field
                  label="Current conversion rate (%)"
                  value={rate}
                  onChange={setRate}
                  min={0}
                  max={100}
                  step={0.1}
                />

                <Field
                  label="Conversion lift (pp)"
                  value={lift}
                  onChange={setLift}
                  min={0}
                  max={20}
                  step={0.1}
                />
              </div>
            </div>

            <div className="relative overflow-hidden bg-[#FDEAF3] p-5 text-brix-ink">
              <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#C93B83]/15 blur-3xl" />

              <div className="relative">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#C93B83] text-white">
                    <TrendingUp size={18} />
                  </div>

                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[.18em] text-brix-ink/75">
                      Results overview
                    </p>
                    <h3 className="text-base font-bold leading-tight text-brix-ink">
                      Illustrative monthly scenario
                    </h3>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/60 bg-white/70 p-3">
                    <div className="flex items-center gap-1.5 text-brix-muted">
                      <DollarSign size={13} />
                      <p className="text-xs">Current revenue</p>
                    </div>
                    <p className="mt-1.5 text-lg font-bold text-brix-ink">
                      {money(result.revenue)}
                    </p>
                    <p className="text-[11px] text-brix-ink/80">
                      {Math.round(result.orders).toLocaleString()} orders
                    </p>
                  </div>

                  <div className="rounded-xl border border-[#C93B83]/20 bg-[#C93B83]/10 p-3">
                    <div className="flex items-center gap-1.5 text-brix-ink">
                      <TrendingUp size={13} />
                      <p className="text-xs">Scenario revenue</p>
                    </div>
                    <p className="mt-1.5 text-lg font-bold text-brix-ink">
                      {money(result.nextRevenue)}
                    </p>
                    <p className="text-[11px] text-brix-ink/80">
                      {Math.round(result.next).toLocaleString()} orders
                    </p>
                  </div>
                </div>

                <div className="mt-3 rounded-xl border border-[#C93B83] bg-[#C93B83] p-4 text-white shadow-[0_18px_40px_-20px_rgba(201,59,131,0.7)]">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={15} />
                    <p className="text-xs font-medium">
                      Potential revenue difference
                    </p>
                  </div>
                  <p className="mt-1.5 text-2xl font-bold tracking-tight">
                    {money(result.extra)}
                  </p>
                  <p className="text-xs text-white/95">
                    Based on your selected conversion lift
                  </p>
                </div>

                <p className="mt-3 text-[11px] leading-5 text-brix-ink/75">
                  Calculation: visitors × conversion rate × average order value.
                  The lift is an editable assumption only. Actual results depend
                  on store, product, traffic and customer behaviour.
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
