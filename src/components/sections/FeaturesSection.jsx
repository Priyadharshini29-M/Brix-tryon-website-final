import {
  Camera,
  Images,
  LayoutGrid,
  Search,
  Shirt,
  UserCheck,
} from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import FeatureCard from "../ui/FeatureCard";

const features = [
  [
    "01",
    "Catalog scan",
    "Every product is checked first. Try on switches on only where it works.",
    Search,
  ],
  [
    "02",
    "Best photo, every render",
    "Each render starts from your sharpest product photo.",
    Images,
  ],
  [
    "03",
    "Shopper photo checks",
    "Crop, light and one-person checks run before anything is made.",
    Camera,
  ],
  [
    "04",
    "The real garment",
    "Print, texture, seams and buttons come straight from your product photo.",
    Shirt,
  ],
  [
    "05",
    "The body is never reshaped",
    "Same height, same shape. Only the clothes change.",
    UserCheck,
  ],
  [
    "06",
    "Every category",
    "From everyday to bridal, workwear to menswear. Any garment can be enabled; the photo and drape decide.",
    LayoutGrid,
  ],
];

export default function FeaturesSection() {
  return (
    <section id="features" className="section-space bg-[#F8F7FB]">
      <Container>
        <SectionHeading
          eyebrow="Purpose-built"
          title="Built for try on,"
          highlight="and nothing else."
          description="Try-on owns the whole pipeline, from the photo check to the final render. It decides what’s safe to render before your shopper ever sees it."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map(([number, title, description, icon]) => (
            <FeatureCard
              key={number}
              number={number}
              title={title}
              description={description}
              icon={icon}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
