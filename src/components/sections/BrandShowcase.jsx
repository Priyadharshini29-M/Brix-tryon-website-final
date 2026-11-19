import { Star } from "lucide-react";
import Container from "../ui/Container";
import { SHOPIFY_URL } from "../../lib/links";

const logos = [
  { name: "Elther", src: "/assets/img/brands/elther.webp", height: 60 },
  {
    name: "Jifit",
    src: "/assets/img/brands/jifit.webp",
    height: 70,
    white: true,
  },
  { name: "Naanal", src: "/assets/img/brands/naanal.webp", height: 82 },
  { name: "Seedtot", src: "/assets/img/brands/seedtot.webp", height: 78 },
  { name: "Tirls", src: "/assets/img/brands/tirls.webp", height: 70 },
  {
    name: "House of Ko",
    src: "/assets/img/brands/house-of-ko.webp",
    height: 70,
  },
];

export default function BrandShowcase() {
  const row = [...logos, ...logos, ...logos, ...logos];

  return (
    <section className="border-y border-brix-ink/10 bg-white py-9">
      <Container>
        <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-[10px] font-bold uppercase tracking-[.2em] text-brix-muted/70">
            Fashion brands trying it on with Brix Try-On
          </p>
          <a
            href={SHOPIFY_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-brix-ink"
          >
            <Star size={14} className="fill-brix-yellow text-brix-yellow" />
            5.0 on the Shopify App Store
          </a>
        </div>
      </Container>

      <div className="mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center gap-16 pr-16">
          {row.map((logo, i) => (
            <img
              key={`${logo.name}-${i}`}
              src={logo.src}
              alt={logo.name}
              loading="lazy"
              style={{ height: logo.height }}
              className={`w-auto max-w-none object-contain opacity-60 transition hover:opacity-100 ${
                logo.white ? "brightness-0" : "grayscale hover:grayscale-0"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
