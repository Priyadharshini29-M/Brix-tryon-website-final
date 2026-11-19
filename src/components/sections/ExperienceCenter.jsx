import { Check } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { openAccess } from "../../lib/access";
import { media } from "../../data/assets";

const points = [
  "Photoreal try on, on a wall-mounted screen",
  "A size from the measured body and your size chart",
  "The photo is deleted when the session ends",
];

export default function ExperienceCenter() {
  return (
    <section
      id="experience"
      className="section-space bg-[#F8F7FB] to-white text-white"
    >
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Experience Center · in store"
              title="In your store,"
              highlight="try-on measures the body."
              description="Cameras and AI measure chest, waist, hips, shoulders, sleeve and inseam, then read the fit zone by zone. A generic try on shows how a garment looks. This shows how it fits."
            />
            <ul className="mt-8 space-y-3">
              {points.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-brix-ink/75">
                  <Check
                    size={17}
                    className="mt-0.5 shrink-0 text-brix-yellow"
                  />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button variant="white" href="#fit">
                See Your Fit
              </Button>
              <Button
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
                onClick={openAccess}
              >
                Get Access
              </Button>
            </div>
          </div>
          <figure>
            <img
              src={media.experienceCenter}
              alt="A shopper using a Brix Try-On screen in a fashion store"
              loading="lazy"
              className="h-[500px] w-full rounded-[28px] object-cover"
            />
            <figcaption className="mt-3 text-center text-[10px] text-white/40">
              Representational
            </figcaption>
          </figure>
        </div>
      </Container>
    </section>
  );
}
