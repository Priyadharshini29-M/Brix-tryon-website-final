import { useEffect, useState } from "react";
import { Check, CheckCircle2, Lock, X } from "lucide-react";
import { ACCESS_EVENT } from "../../lib/access";

const LOGO_SRC = "/assets/img/logo/brix-logo.png";

const benefits = [
  "Free plan with 10 try-ons a month",
  "Live on your Shopify store in minutes",
  "No app for shoppers, no account",
  "Leads captured on every try-on",
];

const labelCls =
  "mb-2 block text-[11px] font-semibold uppercase tracking-[.12em] text-[#2B2440]/80";
const inputCls =
  "w-full rounded-xl font-semibold border border-[#C93B83]/25 bg-[#FFF4FA] px-4 py-3.5 text-sm text-[#2B2440] outline-none transition placeholder:text-[#5C5675]/55 focus:border-[#C93B83] focus:ring-2 focus:ring-[#C93B83]/15";

function Field({ label, name, type = "text", placeholder, required = true }) {
  const id = `access-${name}`;
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className={inputCls}
      />
    </div>
  );
}
function BrandLogo() {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <span className="self-center text-3xl font-bold text-[#2B2440]">
        Brix Try On
      </span>
    );
  }
  return (
    <img
      src={LOGO_SRC}
      alt="Brix Try On"
      onError={() => setFailed(true)}
      className="h-12 w-30 self-center object-contain"
    />
  );
}

const Modal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const open = () => {
      setSent(false);
      setIsOpen(true);
    };
    window.addEventListener(ACCESS_EVENT, open);
    return () => window.removeEventListener(ACCESS_EVENT, open);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  if (!isOpen) return null;

  const close = () => setIsOpen(false);

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2B2440]/60 p-4"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="access-title"
        onClick={(e) => e.stopPropagation()}
        className="relative grid max-h-[92vh] w-full max-w-[1000px] overflow-y-auto rounded-[28px] bg-white shadow-2xl md:grid-cols-[37%_1fr]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 bg-white/70 flex h-10 w-10 items-center justify-center rounded-full border border-[#C93B83]/30 text-[#2B2440] transition hover:bg-[#C93B83]/10 hover:text-[#C93B83]"
        >
          <X size={18} />
        </button>

        {/* left panel */}
        <div className="flex flex-col bg-gradient-to-br from-[#FBBAD6] via-[#E5C4E8] to-[#B7D5FB] p-7 md:p-9">
          <BrandLogo />

          <h3 className="mt-8 text-2xl font-semibold leading-tight text-[#2B2440] md:text-[28px]">
            Let shoppers try it on, before they buy.
          </h3>

          <ul className="mt-6 space-y-3.5">
            {benefits.map((b) => (
              <li
                key={b}
                className="flex items-start gap-3 text-sm text-[#2B2440]"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#2B2440] text-white">
                  <Check size={12} strokeWidth={3} />
                </span>
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-start gap-3 rounded-2xl bg-white/60 p-4 text-sm text-[#2B2440] md:mt-auto">
            <Lock size={16} className="mt-0.5 shrink-0 text-[#C93B83]" />
            <p>Your details are only used to contact you about Brix-Tryon.</p>
          </div>
        </div>

        {/* right panel */}
        <div className="relative p-7 md:p-10">
          {sent ? (
            <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="text-[#3F94EC]" size={46} />
              <h3
                id="access-title"
                className="mt-4 text-2xl font-bold text-[#2B2440]"
              >
                Access Granted
              </h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-[#5C5675]">
                Thanks. A member of our team will follow up with you shortly.
              </p>
              <button
                type="button"
                onClick={close}
                className="mt-6 rounded-xl border border-[#C93B83]/40 px-8 py-3 text-xs font-bold uppercase tracking-[.14em] text-[#2B2440] transition hover:bg-[#C93B83]/10"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <h3
                id="access-title"
                className="pr-12 text-2xl font-bold text-[#2B2440] md:text-3xl"
              >
                Get started with Brix-Tryon
              </h3>
              <p className="mt-2 max-w-md text-sm leading-6 text-[#5C5675]">
                Share your details and our team will contact you shortly to get
                your store set up.
              </p>

              <div className="mt-6 grid gap-x-5 gap-y-4 sm:grid-cols-2">
                <Field label="First name" name="firstName" placeholder="Jane" />
                <Field label="Last name" name="lastName" placeholder="Doe" />
                <Field
                  label="Phone number"
                  name="phone"
                  type="tel"
                  placeholder="+91 98765 43210"
                />
                <Field
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="jane@yourstore.com"
                />
                <Field
                  label="Company name"
                  name="company"
                  placeholder="Your store name"
                />
                <Field
                  label="Shop URL (optional)"
                  name="shop"
                  type="url"
                  placeholder="https://yourstore.com"
                  required={false}
                />
              </div>

              <div className="mt-7 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={close}
                  className="rounded-xl border border-[#C93B83]/40 px-8 py-3.5 text-xs font-bold uppercase tracking-[.14em] text-[#2B2440] transition hover:bg-[#C93B83]/10"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-[#2872C9] px-10 py-3.5 text-xs font-bold uppercase tracking-[.14em] text-white shadow-[0_12px_28px_-10px_rgba(40,114,201,0.7)] transition hover:bg-[#1F62B3]"
                >
                  Submit
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Modal;
