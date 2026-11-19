import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  ShoppingBag,
  SlidersHorizontal,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

const guides = [
  {
    icon: ShoppingBag,
    category: "Strategy",
    title: "Reduce fashion returns with virtual try-on",
    excerpt:
      "Explains how showing the fit before purchase can reduce size-related returns, and where to place the widget.",
    date: "Oct 8, 2026",
    read: "7 min",
  },
  {
    icon: SlidersHorizontal,
    category: "Setup",
    title: "Mapping variant images for accurate try-ons",
    excerpt:
      "A step-by-step guide to matching each colour and size with the correct product image.",
    date: "Oct 6, 2026",
    read: "8 min",
  },
  {
    icon: ChartNoAxesCombined,
    category: "Analytics",
    title: "Try-on analytics: what to track first",
    excerpt:
      "Covers which try-on signals predict add-to-cart and how to read them on the dashboard.",
    date: "Oct 4, 2026",
    read: "6 min",
  },
];

export default function GuidesSection() {
  return (
    <section id="guides" className="section-space">
      <Container>
        <div className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading align="left" title="Guides &" highlight="resources" />
          <a
            href="#guides"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-brix-pink"
          >
            View all articles
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {guides.map(
            ({ icon: Icon, category, title, excerpt, date, read }) => (
              <a key={title} href="#" className="block">
                <Card className="group flex h-full flex-col p-5 hover:border-brix-blue hover:shadow-[0_24px_50px_-24px_rgba(201,59,131,0.35)]">
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brix-blue/10 text-brix-blue transition group-hover:bg-brix-pink group-hover:text-white">
                      <Icon size={18} />
                    </div>
                    <span className="rounded-full bg-brix-pink/10 px-3 py-1 text-[11px] font-semibold text-brix-pink">
                      {category}
                    </span>
                  </div>

                  <h3 className="mt-4 text-base font-bold leading-snug text-brix-ink transition-colors group-hover:text-brix-pink">
                    {title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-6 text-brix-muted">
                    {excerpt}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-brix-ink/10 pt-3 text-xs text-brix-muted">
                    <span>
                      {date} · {read}
                    </span>
                    <ArrowUpRight
                      size={18}
                      className="text-brix-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brix-pink"
                    />
                  </div>
                </Card>
              </a>
            ),
          )}
        </div>
      </Container>
    </section>
  );
}
