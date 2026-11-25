import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { examples } from "../../data/examples";

export default function TryOnGallery() {
  const row = [...examples, ...examples];

  return (
    <section
      id="gallery"
      className="section-space overflow-hidden bg-gradient-to-b from-[#C93B83]/10 via-[#C93B83]/[.05] to-white"
    >
      <Container>
  <SectionHeading
    eyebrow="Every garment"
    title="Trained on every kind of garment,"
    highlight="so every look fits right."
    description="Brix Try-On’s AI is trained on a wide range of garments, so it understands the hemline, the drape and the fit. The preview on the shopper’s own photo shows how the garment really sits."
  />
</Container>

      <div className="mt-14 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4 pr-4 hover:[animation-play-state:paused]">
          {row.map((item, i) => (
            <figure
              key={`${item.slug}-${i}`}
              className="relative w-56 shrink-0 overflow-hidden rounded-[22px] sm:w-64"
            >
              <img
                src={item.looks[0].tryon}
                alt={`${item.title} try on example`}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brix-ink/70 via-transparent to-transparent" />
              <figcaption className="absolute bottom-4 left-4 right-4">
                <p className="text-sm font-semibold text-white">{item.title}</p>
                <p className="mt-0.5 text-[11px] text-white/80">
                  Try on · Size {item.size}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <Button variant="outline" href="#/examples">
          See all examples
        </Button>
        <p className="text-[10px] text-brix-muted">
          Representational AI previews.
        </p>
      </div>
    </section>
  );
}
