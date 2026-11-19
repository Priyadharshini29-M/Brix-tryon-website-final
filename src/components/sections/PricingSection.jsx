import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import PricingCard from "../ui/PricingCard";
import { openAccess } from "../../lib/access";

const plans = [
  {
    label: "Free",
    price: "$0",
    period: "/month",
    yearly: "or $190 per year (saves 17%)",
    ctaLabel: "Start Free",
    features: [
      "10 try-ons per month",
      "Try-on button on product pages",
      "Button and pop-up styling to match your theme",
      "Try-on and add-to-cart analytics",
    ],
  },
  {
    label: "Growth Plan",
    price: "$19",
    period: "/month",
    yearly: "or $190 per year (saves 17%)",
    note: "Extra try-ons at $0.09 each",
    popular: true,
    ctaLabel: "Start 7-day free trial",
    features: [
      "150 try-ons per month",
      "7-day free trial",
      "Collect shoppers' email",
      "Purchase and try-on revenue analytics",
      "Brix branding on the widget",
    ],
  },
  {
    label: "Enterprise",
    price: "Custom pricing",
    description: "For high-volume stores and brands with several stores.",
    ctaLabel: "Contact sales",
    features: [
      "Try-on volume sized to your store",
      "Everything in Growth",
      "Collect shoppers' email and phone number",
      "Shoppers can share their results",
      "Remove the Brix logo from widgets",
      "Priority support",
    ],
  },
];

export default function PricingSection() {
  return (
    <section
      id="pricing"
      className="section-space relative overflow-hidden bg-gradient-to-b from-[#C93B83]/10 via-[#C93B83]/[.05] to-white"
    >
      <div className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-[#C93B83]/15 blur-3xl" />
      <Container className="relative">
        <SectionHeading
          eyebrow="Pricing"
          title="Choose Your"
          highlight="Plan"
          description="Start free with 10 try-ons a month, with an upgrade path to Growth and a custom Enterprise option for high-volume stores."
        />
        <div className="mx-auto mt-14 grid max-w-sm gap-5 lg:max-w-7xl lg:grid-cols-3">
          {plans.map((p) => (
            <PricingCard key={p.label} {...p} onCta={openAccess} />
          ))}
        </div>
        <p className="mt-8 text-center text-xs font-medium text-brix-muted">
          Shopify 2.0 native integration · No hidden fees · Cancel anytime
        </p>
      </Container>
    </section>
  );
}
