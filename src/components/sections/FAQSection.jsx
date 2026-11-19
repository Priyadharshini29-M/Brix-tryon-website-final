import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Accordion from "../ui/Accordion";

const items = [
  {
    question: "What is virtual try-on for Shopify?",
    answer:
      "Virtual try-on lets shoppers see a product on themselves. They upload or take a photo on your product page and Brix-Tryon shows them wearing it, so they can decide with more confidence.",
  },
  {
    question: "How does Brix-Tryon work?",
    answer:
      "Shoppers click Try On This Look on your product page, accept the privacy notice and upload or take a photo. Brix-Tryon generates a photo of them wearing the product. They enter an email and phone number to unlock the full-size result, then add to cart, buy now, save the image or share it on WhatsApp.",
  },
  {
    question: "How does virtual try-on help conversion?",
    answer:
      "Shoppers who can see a garment on themselves have less to guess about fit and look, so they feel more sure about adding it to the cart. Brix-Tryon also captures an email and phone number for follow-up, and the Analytics page shows try-ons, cart rate and purchase rate so you can measure the effect on your own store.",
  },
  {
    question: "Do shoppers need an account or an app?",
    answer:
      "No. Shoppers click Try On This Look on your product page, accept the privacy notice and upload or take a photo. There is nothing to install and no account to create.",
  },
  {
    question: "Is the shopper's photo stored?",
    answer:
      "A consent notice appears before upload, and the photo is not stored after processing.",
  },
  {
    question: "What does the free plan include?",
    answer:
      "10 try-ons a month, the try-on button on your product pages, button and pop-up styling to match your theme, and try-on and add-to-cart analytics.",
  },
  {
    question: "How much does Brix-Tryon cost?",
    answer:
      "Free is $0 with 10 try-ons a month. Growth is $19 a month (or $190 a year, saving 17%) with 150 try-ons a month and starts with a 7-day free trial. Enterprise has custom pricing for high-volume stores and brands with several stores.",
  },
  {
    question: "What happens if I go over my try-on limit?",
    answer:
      "On Growth you can buy extra try-ons whenever you need them, at $0.09 each. The Free plan has 10 try-ons a month; upgrade to Growth to keep try-on running after that. Enterprise volume is sized to your store.",
  },
  {
    question: "Which products does Brix-Tryon support?",
    answer:
      "Brix-Tryon is built for fashion and apparel: dresses, tops, jackets, suits and more. You can enable try-on by collection or by product.",
  },
  {
    question: "Can I customise how the try-on button looks?",
    answer:
      "Yes. In Widget Settings you can set button text, colours, radius, size, padding and fonts separately for desktop and mobile, with a live preview.",
  },
];

const half = Math.ceil(items.length / 2);
const columns = [items.slice(0, half), items.slice(half)];

export default function FAQSection() {
  return (
    <section id="faq" className="section-space bg-[#F8F7FB]">
      <Container>
        <SectionHeading title="Questions," highlight="answered" />
        <div className="mx-auto mt-5 h-px w-27 bg-brix-pink" />
      </Container>

      <div className="mx-auto mt-12 grid w-full max-w-[1500px] items-start gap-x-6 gap-y-4 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
        {columns.map((col, i) => (
          <Accordion key={i} items={col} />
        ))}
      </div>
    </section>
  );
}
