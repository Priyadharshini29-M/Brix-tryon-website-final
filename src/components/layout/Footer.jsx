import { useState } from "react";
import { ArrowRight } from "lucide-react";
import Logo from "../ui/Logo";
import Input from "../ui/Input";
import { openAccess } from "../../lib/access";

const columns = [
  {
    title: "Explore",
    links: [
      ["Fit & size chart", "#fit"],
      ["Pricing", "#/pricing"],
      ["Examples", "#/examples"],
      ["Merchant controls", "#/merchant-controls"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Guides & resources", "#guides"],
      ["ROI calculator", "#roi"],
      ["Integrations", "#/merchant-controls"],
      ["FAQ", "#faq"],
    ],
  },
];

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const subscribe = (e) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="px-5 py-14 text-brix-ink bg-gradient-to-b from-[#C93B83]/15 via-[#C93B83]/5 to-white lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.3fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-7 text-brix-ink/65">
            AI virtual try-on for Shopify fashion stores. Shoppers upload one
            photo and see your clothes on themselves.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-bold uppercase tracking-widest text-brix-ink/50">
              {col.title}
            </p>

            <ul className="mt-4 space-y-3">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="text-sm text-brix-ink/70 transition-colors hover:text-[#C93B83]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brix-ink/50">
            Try-On Insights
          </p>

          <p className="mt-4 text-sm leading-6 text-brix-ink/65">
            Get tips on conversion, returns and try-on analytics.
          </p>

          {subscribed ? (
            <p className="mt-4 text-sm font-semibold text-[#C93B83]">
              Thanks for subscribing.
            </p>
          ) : (
            <form onSubmit={subscribe} className="mt-4 flex gap-2">
              <Input
                type="email"
                required
                placeholder="you@store.com"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="!border-[#C93B83]/20 !bg-white/80 !text-brix-ink placeholder:!text-brix-ink/40"
              />

              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#C93B83] text-white transition hover:bg-[#AD286D]"
              >
                <ArrowRight size={18} />
              </button>
            </form>
          )}

          <div className="mt-6 flex gap-4 text-sm">
            <button
              onClick={openAccess}
              className="font-semibold text-[#C93B83] transition hover:text-[#AD286D]"
            >
              Get Access
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex max-w-7xl flex-wrap tracking-wider items-center justify-between gap-3 border-t border-brix-ink/10 pt-6 text-xs text-brix-ink/50">
        <p>© {new Date().getFullYear()} The BRIX-TRYON. DIGIFYCE.</p>

        <div className="flex gap-5">
          <a
            href="#/terms-of-service"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#C93B83]"
          >
            Terms of Use
          </a>

          <a
            href="#/privacy-policy"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-[#C93B83]"
          >
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
