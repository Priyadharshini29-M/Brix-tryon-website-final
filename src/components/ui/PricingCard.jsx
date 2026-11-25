import { Check } from "lucide-react";
import Button from "./Button";
import Card from "./Card";

const PricingCard = ({
  label,
  price,
  period = "",
  yearly,
  description,
  features = [],
  popular = false,
  ctaLabel,
  ctaHref,
  onCta,
  credits,
}) => {
  return (
    <Card
      className={`flex flex-col overflow-hidden bg-gradient-to-b from-[#C93B83]/15 via-[#C93B83]/[.04] to-transparent ${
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

      {(label === "Growth" || label === "Pro") && (
        <div className="mx-[-24px] mt-[-24px] bg-brix-pink px-6 py-7 text-center text-white">
          <p className="flex items-baseline justify-center gap-2">
            <span className="text-4xl font-bold">{price}</span>
            {period && <span className="text-sm text-white/70">{period}</span>}
          </p>

          {description && (
            <p className="mt-2 text-sm text-white/80">{description}</p>
          )}
        </div>
      )}

      {(label === "Free" || label === "Enterprise") && (
        <div className="mt-5 text-center">
          <p className="text-4xl font-bold text-[#2B2440]">{price}</p>
          {period && <p className="text-sm text-[#5C5675]">{period}</p>}
          {description && (
            <p className="mt-2 text-sm leading-6 text-[#5C5675]">
              {description}
            </p>
          )}
        </div>
      )}

      <div className="my-6 border-b border-[#2B2440]/10 pb-6 text-center">
        <p className="flex items-baseline justify-center gap-2">
          <span className="text-3xl font-bold text-[#2B2440]">{credits}</span>
          <span className="text-lg font-semibold text-[#2B2440]">Credits</span>
          <span className="text-sm text-[#5C5675]">/month</span>
        </p>
      </div>
      <div className="mt-2 min-h-[4.5rem]">
        {yearly && <p className="text-xs text-[#5C5675]">{yearly}</p>}
        {description && (
          <p className="text-sm leading-6 text-[#5C5675]">{description}</p>
        )}
      </div>

      <Button
        href={ctaHref}
        onClick={onCta}
        {...(ctaHref ? { target: "_blank", rel: "noreferrer" } : {})}
        variant="primary"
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
