import { Check } from "lucide-react";
import Button from "./Button";
import Card from "./Card";

const PricingCard = ({
  label,
  price,
  period = "",
  yearly,
  description,
  note,
  features = [],
  popular = false,
  ctaLabel,
  ctaHref,
  onCta,
}) => {
  return (
    <Card
      className={`flex flex-col bg-gradient-to-b from-[#C93B83]/15 via-[#C93B83]/[.04] to-transparent ${
        popular
          ? "border-2 border-[#C93B83] shadow-[0_20px_60px_-35px_rgba(201,59,131,.5)]"
          : "border-[#C93B83]/20"
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex w-fit rounded-full border border-[#2B2440]/25 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#C93B83]">
          {label}
        </span>
        {popular && (
          <span className="rounded-full bg-[#C93B83] px-3 py-1 text-[9px] font-bold uppercase tracking-widest text-white">
            Most Popular
          </span>
        )}
      </div>

      <p className="mt-5 flex items-baseline gap-2 whitespace-nowrap">
        <span
          className={`font-bold text-[#2B2440] ${price.startsWith("$") ? "text-4xl" : "text-3xl"}`}
        >
          {price}
        </span>
        {period && <span className="text-sm text-[#5C5675]">{period}</span>}
      </p>
      <div className="mt-2 min-h-[4.5rem]">
        {yearly && <p className="text-xs text-[#5C5675]">{yearly}</p>}
        {description && (
          <p className="text-sm leading-6 text-[#5C5675]">{description}</p>
        )}
        {note && (
          <p className="mt-2 text-xs font-semibold text-[#C93B83]">{note}</p>
        )}
      </div>

      <Button
        href={ctaHref}
        onClick={onCta}
        {...(ctaHref ? { target: "_blank", rel: "noreferrer" } : {})}
        variant={popular ? "primary" : "outline"}
        className="mt-6 w-full"
      >
        {ctaLabel}
      </Button>

      <ul className="mt-7 flex-1 space-y-3 border-t border-[#2B2440]/10 pt-6">
        {features.map((feature) => (
          <li key={feature} className="flex gap-2 text-sm text-[#5C5675]">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#C93B83]/15 text-[#C93B83]">
              <Check size={12} strokeWidth={3} />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </Card>
  );
};

export default PricingCard;
