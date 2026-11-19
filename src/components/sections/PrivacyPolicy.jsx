import LegalLayout, {
  Section,
  P,
  SubHeading,
  IconList,
  Callout,
  DataTable,
  ContactCard,
} from "../layout/LegalLayout";
import { LINKS } from "../../data/legalConfig.js";

const SECTIONS = [
  { id: "s1", title: "Who We Are" },
  { id: "s2", title: "Information We Collect" },
  { id: "s3", title: "How Shopper Photos Are Processed" },
  { id: "s4", title: "Leads and Marketing Consent" },
  { id: "s5", title: "AI Studio Content and Model Photos" },
  { id: "s6", title: "How We Use Information" },
  { id: "s7", title: "Who We Share Information With" },
  { id: "s8", title: "Analytics and Cookies" },
  { id: "s9", title: "Children’s Privacy" },
  { id: "s10", title: "Data Retention" },
  { id: "s11", title: "Your Rights" },
  { id: "s12", title: "Where Data Is Processed" },
  { id: "s13", title: "Security" },
  { id: "s14", title: "Uninstall and Deletion Requests" },
  { id: "s15", title: "Changes and Governing Law" },
  { id: "s16", title: "Contact and Grievances" },
];

export default function PrivacyPolicy() {
  return (
    <LegalLayout
      title="Brix-Tryon Privacy Policy"
      updated="October 14, 2026"
      intro="This Privacy Policy explains how Brix-Tryon (“Brix-Tryon”, “we”, “our” or “us”) collects, uses, shares and protects personal data when merchants and shoppers in India use our AI virtual try-on and AI Studio app, on Shopify or on other e-commerce platforms, and when you visit our website. It is written under Indian law. If you are a shopper, please read Sections 3, 4 and 9 first."
      sections={SECTIONS}
      cta={[
        {
          href: LINKS.terms,
          label: "Also read the Terms of Service",
          primary: true,
        },
        { href: LINKS.home, label: "Return to Home" },
      ]}
    >
      <Section n={1} title="Who We Are">
        <P>
          Brix-Tryon is an AI virtual try-on and AI model photo app for
          e-commerce stores in India. It runs as a Shopify app and can also be
          used on other e-commerce platforms and websites that add the
          Brix-Tryon widget. It is operated by Digifyce.
        </P>
        <P>
          <strong>Merchant account data.</strong> For information about
          merchants and their stores, we decide how and why data is used. We act
          as the data fiduciary.
        </P>
        <P>
          <strong>Shopper data in a merchant’s store.</strong> When a shopper
          uses try-on on a merchant’s store, the merchant decides why the data
          is used and is the data fiduciary. We process it on the merchant’s
          behalf as a data processor, under the merchant’s instructions.
        </P>
        <SubHeading>This policy covers</SubHeading>
        <IconList
          items={[
            "Merchants who install Brix-Tryon from the Shopify App Store, and the shoppers on their Shopify stores",
            "Merchants who use Brix-Tryon on other platforms or websites and the shoppers on those stores",
            "Visitors to our website",
          ]}
        />
        <P>
          Where this policy says “store”, “Shopify” or “Shopify app”, it also
          covers the equivalent on another platform. We note where a platform
          makes a difference.
        </P>
      </Section>

      <Section n={2} title="Information We Collect">
        <SubHeading>A. Merchants</SubHeading>
        <IconList
          icon="dot"
          items={[
            "Store name and Shopify domain",
            "Merchant contact details",
            "Store data we access from the merchant’s platform (Shopify or other): products, collections, variants, theme integration and orders for conversion tracking",
            "App and widget configuration",
            "Plan and billing information, handled through Shopify or the merchant’s platform",
            "Usage and credit data",
          ]}
        />
        <SubHeading>B. Shoppers</SubHeading>
        <IconList
          icon="dot"
          items={[
            "The photo the shopper takes or uploads for try-on",
            "Email address and phone number entered to unlock the full-size result, with the marketing-consent choice and a timestamp",
            "Product viewed and selected variant",
            "Device type, browser information and a session identifier",
            "Actions after a try-on: add to cart, buy now, save image, share on WhatsApp, orders attributed",
          ]}
        />
        <SubHeading>C. AI Studio</SubHeading>
        <IconList
          icon="dot"
          items={[
            "Product photos merchants upload: front, back and detail views",
            "Model reference photos merchants upload",
            "Generation settings such as pose, background and aspect ratio",
            "Generated images saved to the Asset Library and Saved Models",
          ]}
        />
      </Section>

      <Section n={3} title="How Shopper Photos Are Processed">
        <P>
          Brix-Tryon uses AI image processing to create a try-on image of the
          shopper wearing the product.
        </P>
        <SubHeading>Our commitments</SubHeading>
        <IconList
          items={[
            "A consent notice is shown before the shopper uploads or takes a photo. The merchant can switch the notice on or off, and we recommend leaving it on.",
            "The photo is used only to create that shopper’s try-on image and is not stored after processing.",
            "Temporary files may exist briefly while the image is processed. They are deleted automatically.",
            "We do not sell shopper photos, use them for advertising, or use them to train AI models without explicit permission.",
            "Merchants see the email, phone number and consent status a shopper enters, not the shopper’s photo.",
          ]}
        />
        <Callout label="In short">
          Shopper photos are not stored after processing.
        </Callout>
        <P>
          To create the image we send the photo to an AI image-processing
          provider acting on our instructions.
        </P>
      </Section>

      <Section n={4} title="Leads and Marketing Consent">
        <P>
          Before the full-size try-on result is shown, a shopper enters an email
          address and phone number and accepts the store’s privacy policy and
          terms.
        </P>
        <IconList
          items={[
            "We pass these details to the merchant. They appear in the merchant’s Captured Leads table with the marketing-consent choice and a timestamp.",
            "The merchant is responsible for contacting shoppers only as their consent allows and in line with applicable marketing, telecom and privacy law.",
            "We do not use shopper email addresses or phone numbers to market to shoppers ourselves.",
            "A shopper can ask the merchant, or us, to correct or delete these details or to withdraw marketing consent (see Section 11).",
          ]}
        />
      </Section>

      <Section n={5} title="AI Studio Content and Model Photos">
        <IconList
          items={[
            "Merchants own the product photos they upload and the images they generate, subject to our Terms of Service.",
            "Generated images and saved models stay in the merchant’s Asset Library until the merchant deletes them or uninstalls the app (see Section 14).",
            "A merchant who uploads a photo of a real person as a model reference must have that person’s written permission, and must not upload photos of children without verifiable parental consent.",
            "Merchants are responsible for labelling AI-generated images where the law requires it.",
            "We do not use merchant uploads or generated images to train AI models without the merchant’s explicit permission.",
          ]}
        />
      </Section>

      <Section n={6} title="How We Use Information">
        <DataTable
          head={["Purpose", "Details and basis under Indian law"]}
          rows={[
            [
              "Provide try-on and AI Studio",
              "Generate try-on and studio images, enable products and collections, run the widget. Basis: the shopper’s consent, given through the merchant’s store.",
            ],
            [
              "Analytics and reporting",
              "Show merchants try-ons, cart rate, purchase rate, revenue, device split and top-performing products. Basis: the merchant’s instructions and our service agreement with them.",
            ],
            [
              "Billing and plans",
              "Apply the merchant’s plan, credits and limits through Shopify billing. Basis: the merchant’s plan and our service agreement with them.",
            ],
            [
              "Support and communication",
              "Answer merchant questions and send service messages. Basis: the merchant’s request, and legitimate use under the DPDP Act.",
            ],
            [
              "Security and legal",
              "Prevent fraud, abuse and misuse, and comply with legal obligations. Basis: legitimate use under Section 7 of the DPDP Act, including compliance with the law.",
            ],
          ]}
        />
      </Section>

      <Section n={7} title="Who We Share Information With">
        <P>We do not sell personal data. We share it only as follows:</P>
        <IconList
          icon="dot"
          items={[
            "Shopify and other e-commerce platforms, to run the app, authenticate merchants and process billing.",
            "The merchant, whose store the shopper is using, for leads and analytics.",
            "Service providers that process data on our instructions: cloud hosting, AI image processing, analytics and customer support tools.",
            "WhatsApp, only when a shopper chooses to share a try-on image. That sharing is governed by WhatsApp’s own privacy policy.",
            "Authorities and advisers, where the law requires it or to protect rights and safety, and a successor in a merger or sale of our business, with notice to affected merchants.",
          ]}
        />
      </Section>

      <Section n={8} title="Analytics and Cookies">
        <P>
          The widget and our website record events and use session identifiers,
          cookies or similar browser storage to work and to report on use:
        </P>
        <IconList
          icon="dot"
          items={[
            "Try-ons started and completed",
            "Add to cart, buy now, save image and WhatsApp share",
            "Device type (mobile, desktop, tablet)",
            "A session cookie on our website that limits the free demo try-on to one per visitor",
          ]}
        />
        <P>
          We use this data to give merchants reports and to keep the service
          working. We do not use it for advertising and do not build advertising
          profiles. You can block cookies in your browser, but the demo and
          parts of the widget may stop working.
        </P>
      </Section>

      <Section n={9} title="Children’s Privacy">
        <P>
          Brix-Tryon is intended for use by adults. Under India’s Digital
          Personal Data Protection Act, 2023, a child is anyone under 18.
        </P>
        <IconList
          icon="info"
          items={[
            "A shopper under 18 must not use try-on unless a parent or lawful guardian uses it for them or gives verifiable consent.",
            "We do not store photos of children or adults. A photo used for try-on is processed only to create the try-on image and is not stored by us.",
            "We do not knowingly collect contact details from children, and we do not track or behaviorally monitor children or show them targeted advertising.",
            "Merchants who sell children’s products must obtain verifiable parental consent before a child’s image is uploaded, or turn try-on off for those products. Merchants remain responsible for lawful use of customer data on their stores.",
            "If you believe a child’s data has been collected without consent, contact us using Section 16 and we will delete it.",
          ]}
        />
      </Section>

      <Section n={10} title="Data Retention">
        <DataTable
          head={["Data", "How long we keep it"]}
          rows={[
            [
              "Shopper photos",
              "Not stored after processing. Temporary files are deleted automatically.",
            ],
            [
              "Captured leads",
              "Kept for the merchant until the merchant deletes them or the app is uninstalled, then deleted within 3 months.",
            ],
            [
              "Analytics events",
              "Kept for 6 months to power reports, then deleted or anonymised.",
            ],
            [
              "AI Studio assets",
              "Kept in the Asset Library until the merchant deletes them or uninstalls the app.",
            ],
            ["Billing and legal records", "Kept as long as the law requires."],
          ]}
        />
      </Section>

      <Section n={11} title="Your Rights">
        <P>
          Under India’s Digital Personal Data Protection Act, 2023, you have the
          right to:
        </P>
        <IconList
          items={[
            "Get a summary of the personal data held about you and who it has been shared with",
            "Ask for your data to be corrected, completed, updated or erased",
            "Withdraw your consent at any time, as easily as you gave it",
            "Have your grievance addressed",
            "Nominate another person to exercise these rights if you die or become unable to",
          ]}
        />
        <P>
          <strong>Shoppers:</strong> the merchant whose store you used is
          responsible for your data, so please ask them first. You can also
          write to us using Section 16 and we will act on the request or pass it
          to the merchant. Merchants: contact us through the app or Section 16.
          Parents and guardians can make a request for a child.
        </P>
        <P>
          We respond within the time Indian law requires. If your grievance is
          not resolved, you may complain to the Data Protection Board of India.
        </P>
      </Section>

      <Section n={12} title="Where Data Is Processed">
        <P>
          Data is processed and stored in India. We transfer personal data
          outside India only where the Digital Personal Data Protection Act,
          2023 allows it, which means not to any country or territory the
          Government of India has restricted.
        </P>
      </Section>

      <Section n={13} title="Security">
        <IconList
          items={[
            "Encrypted connections (HTTPS) and secure API communication",
            "Access controls limited to people who need the data",
            "Automatic cleanup of temporary files",
            "Protected server environments",
          ]}
        />
        <P>
          No online service can promise absolute security. If a personal data
          breach affects you, we will notify the affected merchants, individuals
          and authorities as the law requires.
        </P>
      </Section>

      <Section n={14} title="Uninstall and Deletion Requests">
        <P>When a merchant uninstalls Brix-Tryon:</P>
        <IconList
          items={[
            "Shopify access tokens are revoked.",
            "We delete or anonymise the store’s data, including leads, analytics and AI Studio assets, within the period in Section 10.",
            "We act on Shopify’s customer data request, customer erasure and store erasure notices, and on the equivalent notices from any other platform.",
            "Some billing or legal records may be kept where the law requires it.",
          ]}
        />
      </Section>

      <Section n={15} title="Changes and Governing Law">
        <P>
          We may update this policy. We will change the date at the top and, for
          material changes, notify merchants in the app or by email before the
          change takes effect.
        </P>
        <P>
          This policy follows the Digital Personal Data Protection Act, 2023,
          the Information Technology Act, 2000 and the rules under them, to the
          extent they are in force, and is governed by the laws of India. The
          courts at Coimbatore, India have jurisdiction without limiting any
          right you have under Indian law.
        </P>
      </Section>

      <Section n={16} title="Contact and Grievances">
        <ContactCard>
          <p>Operator: Digifyce</p>
          <p>
            We acknowledge complaints within 24 hours and resolve them within 3
            to 4 days.
          </p>
        </ContactCard>
      </Section>
    </LegalLayout>
  );
}
