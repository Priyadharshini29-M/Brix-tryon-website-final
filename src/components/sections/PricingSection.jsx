import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import PricingCard from "../ui/PricingCard";
import { openAccess } from "../../lib/access";

const plans = [
  {
    name: "Free Plan",
    label: "Free Plan",
    price: "Free",
    period: "",
    description: "Explore Brix",
    ctaLabel: "Downgrade to Free",
    credits: 10,
    features: [
      "Try-on on product and collection pages",
      "Button and pop-up styling to your theme",
      "Try-on for supported clothing categories",
      "Collect shopper emails and phone numbers",
      "Basic try-on and add-to-cart analytics",
      "View try-on and purchase revenue",
      "Allow shoppers to share try-on results",
    ],
  },
  {
    name: "Growth",
    label: "Growth",
    price: "$9",
    period: "/month",
    yearly: "or $90/year and save 17%",
    description: "More credits, more control",
    ctaLabel: "Switch to Growth",
    credits: 50,
    features: [
      "Try-on on product and collection pages",
      "Button and pop-up styling to your theme",
      "2 credits per Western wear try-on image",
      "5 credits per ethnic wear try-on image",
      "Collect shopper emails and phone numbers",
      "Revenue, Purchase, add-to-cart analytics",
      "Shoppers can share try-on results",
    ],
  },
  {
    name: "Pro",
    label: "Pro",
    price: "$29",
    period: "/month",
    yearly: "or $290/year and save 17%",
    description: "Unlock full features",
    popular: true,
    ctaLabel: "Switch to Pro",
    credits: 170,
    features: [
      "Try-on on product and collection pages",
      "Button and pop-up styling to your theme",
      "2 credits per Western wear try-on image",
      "5 credits per ethnic wear try-on image",
      "Collect shopper emails and phone numbers",
      "Revenue, Purchase, add-to-cart analytics",
      "Shoppers can share try-on results",
    ],
  },
  {
    name: "Enterprise",
    label: "Enterprise",
    price: "Custom",
    period: "",
    description: "For high-volume stores and brands with several stores",
    ctaLabel: "Contact sales",
    credits: "Tailored",
    features: [
      "Try-on volume sized to your store",
      "Every feature, tailored to your needs",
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
        <div className="mx-auto mt-14 grid max-w-sm gap-5 lg:max-w-7xl lg:grid-cols-4">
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
