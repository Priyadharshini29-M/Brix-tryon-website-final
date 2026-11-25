import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Logo from "../ui/Logo";
import Button from "../ui/Button";
// import { LOGIN_URL } from "../../lib/links";
import { openAccess } from "../../lib/access";

const links = [
  { label: "Challenges", href: "#problem" },
  { label: "Merchant solutions", href: "#/merchant-controls" },
  { label: "Integrations", href: "#/integrations" },
  { label: "Pricing", href: "#/pricing" },
  { label: "Our AI Modals", href: "#/examples" },
];

const legalLinks = [
  { label: "Terms of Use", href: "#/terms-of-service" },
  { label: "Privacy Policy", href: "#/privacy-policy" },
];
const legalHashes = legalLinks.map((l) => l.href);

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash);
  useEffect(() => {
    const onHash = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return hash;
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const hash = useHash();

  const onLegalPage = legalHashes.includes(hash);
  const navLinks = onLegalPage ? [...links, ...legalLinks] : links;

  const linkClass = (href) =>
    `text-sm font-medium transition hover:text-[#C93B83] ${
      hash === href ? "text-[#C93B83]" : "text-[#5C5675]"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#2B2440]/10 bg-white/95 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-12">
        <Logo />

        <div className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              aria-current={hash === link.href ? "page" : undefined}
              className={linkClass(link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 lg:flex xl:gap-5">
          <a
            // href={LOGIN_URL}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#2B2440] hover:text-[#C93B83]"
          >
            Client Login
          </a>
          <Button size="sm" onClick={openAccess}>
            Get Access
          </Button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
          className="text-[#2B2440] lg:hidden"
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {isOpen && (
        <div className="max-h-[80vh] overflow-y-auto border-t border-[#2B2440]/10 bg-white px-5 py-5 lg:hidden">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block py-3 text-sm font-medium ${
                hash === link.href ? "text-[#C93B83]" : "text-[#2B2440]"
              }`}
            >
              {link.label}
            </a>
          ))}

          <div className="mt-3 flex flex-col gap-3">
            <Button
              className="w-full"
              onClick={() => {
                setIsOpen(false);
                openAccess();
              }}
            >
              Get Access
            </Button>
            <Button
              variant="outline"
              className="w-full"
              // href={LOGIN_URL}
              target="_blank"
              rel="noreferrer"
            >
              Client Login
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
