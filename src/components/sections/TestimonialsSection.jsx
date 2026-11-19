import { Star } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

const reviews = [
  {
    company: "Elther",
    logo: "/assets/img/brands/elther.webp",
    quote:
      "This BRIX TryOn app brings something new to our online store. Customers can interact with clothing products instead of just looking at regular product images it makes the overall experience good.",
  },
  {
    company: "Seedtot",
    logo: "/assets/img/brands/seedtot.webp",
    quote:
      "Return rates dropped by 18%. This app paid for itself within the first week of installation.",
  },
  {
    company: "House Of Ko",
    logo: "/assets/img/brands/house-of-ko.webp",
    quote:
      "The virtual try-on feature gives shoppers a more interactive way to explore our products. It's especially interesting for all outfits where visual presentation matters a lot.",
  },
  {
    company: "Naanal",
    logo: "/assets/img/brands/naanal.webp",
    quote:
      "Loved trying on different outfits virtually! Makes shopping so much easier and fun.",
  },
  {
    company: "Tirls",
    logo: "/assets/img/brands/tirls.webp",
    quote:
      "The app works well overall and the virtual try-on results are quite good for most of our products. Would love to see faster processing in future updates",
  },
  {
    company: "Jifit",
    logo: "/assets/img/brands/jifit.webp",
    white: true,
    quote:
      "A super convenient way to try different styles without actually changing outfits. Love it!",
  },
];

function ReviewCard({ company, logo, white, quote }) {
  return (
    <article className="flex h-full flex-col rounded-[20px] border border-brix-ink/10 bg-white p-6 shadow-[0_18px_30px_-12px_rgba(63,148,236,0.45)]">
      <div className="flex gap-1" aria-label="5 out of 5 stars">
        {[0, 1, 2, 3, 4].map((s) => (
          <Star
            key={s}
            size={16}
            className="fill-brix-yellow text-brix-yellow"
          />
        ))}
      </div>

      <p className="mt-4 flex-1 text-sm leading-7 text-brix-muted">
        &ldquo;{quote}&rdquo;
      </p>

      <div className="mt-5 h-px w-full bg-brix-pink/30" />

      <div className="mt-4 flex items-center justify-center">
        {logo && (
          <img
            src={logo}
            alt={company}
            loading="lazy"
            className={`h-10 w-auto max-w-[140px] object-contain ${
              white ? "brightness-0" : ""
            }`}
          />
        )}
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const loop = [...reviews, ...reviews, ...reviews, ...reviews];

  return (
    <section
      id="customers"
      className="section-space overflow-hidden bg-gradient-to-b from-[#C93B83]/10 via-[#C93B83]/[.06] to-[#C93B83]/10"
    >
      <Container>
        <SectionHeading
          eyebrow="What Merchants Say"
          title="Loved by fashion brands"
        />
      </Container>

      <div className="mt-10 overflow-hidden pb-12 pt-6 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max animate-marquee gap-5 pr-5 hover:[animation-play-state:paused]">
          {loop.map((r, i) => (
            <div
              key={`${r.company}-${i}`}
              className="animate-wave w-80 shrink-0"
              style={{ animationDelay: `-${(i % reviews.length) * 0.7}s` }}
            >
              <ReviewCard {...r} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
