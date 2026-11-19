import LegalLayout, {
  Section,
  P,
  SubHeading,
  IconList,
  Callout,
  ContactCard,
} from "../layout/LegalLayout";
import { LINKS } from "../../data/legalConfig.js";

const SECTIONS = [
  { id: "s1", title: "Overview" },
  { id: "s2", title: "Eligibility" },
  { id: "s3", title: "Merchant Responsibilities" },
  { id: "s4", title: "AI Try-On Results" },
  { id: "s5", title: "Subscription & Billing" },
  { id: "s6", title: "Usage Limits" },
  { id: "s7", title: "Intellectual Property" },
  { id: "s8", title: "Uploaded Content" },
  { id: "s9", title: "Availability" },
  { id: "s10", title: "Liability" },
  { id: "s11", title: "Indemnification" },
  { id: "s12", title: "Termination" },
  { id: "s13", title: "Modifications" },
  { id: "s14", title: "Governing Law" },
  { id: "s15", title: "Contact" },
];

export default function TermsOfService() {
  return (
    <LegalLayout
      title="Terms of Service"
      updated="May 19, 2026"
      intro="These Terms of Service (“Terms”) govern your access to and use of the Brix-Tryon application and services. By installing or using Brix-Tryon, you agree to these Terms."
      sections={SECTIONS}
      cta={[
        {
          href: LINKS.privacy,
          label: "Also read the Privacy Policy",
          primary: true,
        },
        { href: LINKS.home, label: "Return to Home" },
      ]}
    >
      <Section n={1} title="Overview">
        <P>
          Brix-Tryon provides AI-powered virtual try-on functionality for
          Shopify merchants, including storefront widgets, analytics, variant
          mapping, and related services.
        </P>
      </Section>

      <Section n={2} title="Eligibility">
        <P>You must:</P>
        <IconList
          items={[
            "Be legally capable of entering into agreements",
            "Have a valid Shopify store",
            "Comply with Shopify’s policies and applicable laws",
          ]}
        />
      </Section>

      <Section n={3} title="Merchant Responsibilities">
        <P>Merchants are responsible for:</P>
        <IconList
          items={[
            "Ensuring lawful operation of their stores",
            "Providing accurate product information",
            "Obtaining necessary customer consents",
            "Maintaining compliance with privacy regulations",
            "Properly configuring Brix-Tryon features",
          ]}
        />
        <Callout label="Important">
          Merchants must not use Brix-Tryon for unlawful, deceptive, harmful, or
          abusive purposes.
        </Callout>
      </Section>

      <Section n={4} title="AI Try-On Results">
        <P>
          Brix-Tryon generates AI-enhanced virtual try-on images for
          visualization purposes only.
        </P>
        <SubHeading>Disclaimer</SubHeading>
        <IconList
          icon="info"
          items={[
            "Results may vary depending on uploaded photos and product imagery.",
            "Brix-Tryon does not guarantee exact real-world fit, sizing accuracy, or appearance.",
            "AI-generated outputs are intended for customer experience enhancement only.",
          ]}
        />
      </Section>

      <Section n={5} title="Subscription & Billing">
        <P>Brix-Tryon offers subscription-based pricing plans.</P>
        <SubHeading>Billing Terms</SubHeading>
        <IconList
          items={[
            "Subscription fees are billed through Shopify.",
            "Fees are non-refundable unless required by law.",
            "Additional try-on usage may incur extra charges based on plan limits.",
            "Pricing may change with prior notice.",
            "Failure to pay may result in service suspension.",
          ]}
        />
      </Section>

      <Section n={6} title="Usage Limits">
        <P>
          Each pricing plan includes monthly try-on limits. Excessive abuse,
          automated misuse, or fraudulent activity may result in:
        </P>
        <IconList
          icon="warn"
          items={[
            "Rate limiting",
            "Temporary suspension",
            "Permanent account termination",
          ]}
        />
      </Section>

      <Section n={7} title="Intellectual Property">
        <div className="lg-split">
          <div>
            <h3>Brix-Tryon retains</h3>
            <IconList
              icon="dot"
              items={[
                "Software",
                "Branding",
                "AI systems",
                "Widgets",
                "Dashboard interfaces",
                "Technology infrastructure",
              ]}
            />
          </div>
          <div>
            <h3>Merchants retain</h3>
            <IconList
              icon="dot"
              items={["Products", "Branding", "Store content"]}
            />
          </div>
        </div>
      </Section>

      <Section n={8} title="Customer Uploaded Content">
        <P>
          Customers and merchants are responsible for ensuring uploaded images:
        </P>
        <IconList
          items={[
            "Do not infringe third-party rights",
            "Are lawful and appropriate",
            "Do not contain harmful or illegal material",
          ]}
        />
        <P>
          Brix-Tryon reserves the right to block abusive or prohibited content.
        </P>
      </Section>

      <Section n={9} title="Availability of Service">
        <P>
          We strive to maintain reliable service but do not guarantee
          uninterrupted availability. Service interruptions may occur due to:
        </P>
        <IconList
          icon="clock"
          items={[
            "Maintenance",
            "Third-party failures",
            "Network issues",
            "Infrastructure outages",
          ]}
        />
      </Section>

      <Section n={10} title="Limitation of Liability">
        <P>
          To the maximum extent permitted by law, Brix-Tryon shall not be liable
          for:
        </P>
        <IconList
          icon="minus"
          items={[
            "Lost profits",
            "Business interruption",
            "Data loss",
            "Indirect or consequential damages",
            "Customer disputes related to try-on results",
          ]}
        />
        <P>Use of Brix-Tryon is at the merchant’s own risk.</P>
      </Section>

      <Section n={11} title="Indemnification">
        <P>
          You agree to indemnify and hold Brix-Tryon harmless from claims
          arising from:
        </P>
        <IconList
          items={[
            "Your store operations",
            "Violation of laws",
            "Customer disputes",
            "Misuse of the app",
            "Uploaded content",
          ]}
        />
      </Section>

      <Section n={12} title="Termination">
        <P>We may suspend or terminate access if:</P>
        <IconList
          icon="warn"
          items={[
            "These Terms are violated",
            "Fraudulent activity is detected",
            "Shopify access is revoked",
            "Required payments are not made",
          ]}
        />
        <P>Merchants may uninstall the app at any time.</P>
      </Section>

      <Section n={13} title="Modifications">
        <P>
          We may update these Terms periodically. Continued use of Brix-Tryon
          after updates constitutes acceptance of the revised Terms.
        </P>
      </Section>

      <Section n={14} title="Governing Law">
        <P>
          These Terms shall be governed by applicable laws in the jurisdiction
          where Brix-Tryon operates, unless otherwise required by local law.
        </P>
      </Section>

      <Section n={15} title="Contact Information">
        <ContactCard />
      </Section>
    </LegalLayout>
  );
}
