import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

// Put your three clips in public/assets/img/motion/ and set the file names here.
// .mp4 / .webm play as a looping video, anything else (.gif, .webp) shows as an image.
const cards = [
  {
    media: "/assets/img/motion/v1.mp4",
    label: "Try-on",
    title: "Decide in one look",
    text: "Shoppers upload one photo and see your real garment on themselves, right on the product page, with no account or install. The look and the size are answered in one place, so the decision is quick and the doubts at the cart are fewer.",
  },
  {
    media: "/assets/img/motion/v2.mp4",
    label: "Analytics",
    title: "See how far it goes",
    text: "Track how many shoppers tried on, which products they tried, and who added to cart or left their details. You see how far each shopper came, from the first try-on to the purchase, and how much your customers actually use it.",
  },
  {
    media: "/assets/img/motion/v3.mp4",
    label: "Integrations",
    title: "Connect in minutes",
    text: "Install the Shopify app and the try-on is live on your product pages in about five minutes. Then send every confirmed lead to your WhatsApp, email and automation tools such as Klaviyo, Interakt or Zapier.",
  },
];

const isVideo = (src) => /\.(mp4|webm|mov)$/i.test(src);

function Media({ src, alt }) {
  const cls = "block h-auto w-full bg-[#F3F0F7] object-contain";
  return isVideo(src) ? (
    <video
      src={src}
      aria-label={alt}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      className={cls}
    />
  ) : (
    <img src={src} alt={alt} loading="lazy" className={cls} />
  );
}

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="section-space bg-gradient-to-b from-[#C93B83]/10 via-[#C93B83]/[.05] to-white"
    >
      <Container>
        <SectionHeading
          eyebrow="How it works"
          title="See it, track it,"
          highlight="connect it."
          description="A photo of a model can't answer the questions a shopper has. Brix-Tryon shows the look on them, tells you how it performs, and plugs into the tools you already use."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {cards.map((c) => (
            <Card key={c.title} className="flex flex-col overflow-hidden p-0">
              <Media src={c.media} alt={c.title} />
              <div className="flex flex-1 flex-col p-7">
                <span className="w-fit rounded-full bg-[#C93B83]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#C93B83]">
                  {c.label}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-brix-ink">
                  {c.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-brix-muted">
                  {c.text}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}