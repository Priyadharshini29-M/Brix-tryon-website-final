import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

const questions = [
  {
    gif: "/assets/img/motion/v2.gif",
    title: "“How will it look on me?”",
    text: "58% of shoppers order more than they plan to keep, and send the rest back. Brix-Tryon shows your real garment on the shopper’s own photo, so they see the look before they buy.",
  },
  {
    gif: "/assets/img/motion/v1.gif",
    title: "“Which size?”",
    text: "42% of shoppers have returned items because they ordered extra sizes or colours to be safe. Among Gen Z, it’s 69%. Brix-Tryon suggests the size that fits, so shoppers don’t need to order extra sizes to be safe.",
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problem"
      className="section-space bg-gradient-to-b from-[#C93B83]/10 via-[#C93B83]/[.05] to-white"
    >
      <Container>
        <SectionHeading
          eyebrow="The problem"
          title="Every return starts"
          highlight="with a guess."
          description="Online shoppers send back 18–30% of the clothing they buy, and most of it comes back for size and fit. A photo of a model can’t answer the two questions a shopper actually has: how will it look on me, and which size?"
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {questions.map((q) => (
            <Card key={q.title} className="overflow-hidden p-0">
              <img
                src={q.gif}
                alt={q.title.replace(/[“”]/g, "")}
                loading="lazy"
                className="block h-auto w-full bg-[#F3F0F7] object-contain"
              />
              <div className="p-7">
                <h3 className="text-lg font-semibold text-brix-ink">
                  {q.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-brix-muted">
                  {q.text}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
