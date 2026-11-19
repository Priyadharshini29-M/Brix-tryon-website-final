import { EyeOff, LockKeyhole, ShieldCheck, Trash2 } from "lucide-react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { openAccess } from "../../lib/access";
import Button from "../ui/Button";

const rows = [
  [
    EyeOff,
    "No face scan",
    "Brix Try-on doesn’t scan face geometry or create biometric templates, and never identifies who a shopper is.",
  ],
  [
    Trash2,
    "Theirs to delete",
    "A shopper can delete their photo and looks any time. Otherwise they’re kept 30 days so they can come back to their looks; in store, gone when the session ends.",
  ],
  [
    ShieldCheck,
    "Never used to train AI",
    "Photos, body details and try ons are never used to train models, sold or used for ads.",
  ],
  [
    LockKeyhole,
    "Stays on our pipeline",
    "Each try on renders in a short-lived job on Brix's own pipeline; working copies are wiped when it finishes. Never sent to third-party AI providers.",
  ],
];

export default function PrivacySection() {
  return (
    <section id="trust" className="section-space bg-[#F8F7FB]">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
          <div className="flex flex-col justify-center">
            <SectionHeading
              align="left"
              eyebrow="Shopper photos"
              title="Handled"
              highlight="with care."
              description="A shopper trusts your store with a photo of themselves. Here is exactly what happens to it."
            />

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-3 text-xs font-semibold text-brix-ink">
                <LockKeyhole size={16} className="text-brix-blue" />
                How Brix handles photos
              </div>

              <Button
                onClick={openAccess}
                className="rounded-full bg-[#C93B83] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#AD286D]"
              >
                Get Access
              </Button>
            </div>
          </div>

          <div className="space-y-3">
            {rows.map(([Icon, title, desc]) => (
              <div
                key={title}
                className="flex gap-4 rounded-2xl border border-brix-ink/10 bg-white p-5"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brix-blue/10 text-brix-blue">
                  <Icon size={19} />
                </div>
                <div>
                  <h3 className="font-semibold text-brix-ink">{title}</h3>
                  <p className="mt-2 text-xs leading-6 text-brix-muted">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
