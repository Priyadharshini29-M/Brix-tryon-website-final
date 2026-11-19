import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import Modal from "../ui/Modal";
import Input from "../ui/Input";
import Button from "../ui/Button";
import { ACCESS_EVENT } from "../../lib/access";

const AccessModal = () => {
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

  const submit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
      {sent ? (
        <div className="py-8 text-center">
          <CheckCircle2 className="mx-auto text-brix-blue" size={42} />
          <h3 className="mt-4 text-xl font-bold text-brix-ink">
            Access Granted
          </h3>
          <p className="mt-3 text-sm leading-7 text-brix-muted">
            Thanks. A member of our concierge team will follow up with you
            shortly.
          </p>
          <Button className="mt-6" onClick={() => setIsOpen(false)}>
            Close
          </Button>
        </div>
      ) : (
        <form onSubmit={submit} className="space-y-4">
          <h3 className="pr-8 text-xl font-bold text-brix-ink">Get Access</h3>
          <p className="text-sm text-brix-muted">
            Tell us about your store and we will set you up.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="First name" name="firstName" required />
            <Input label="Last name" name="lastName" required />
          </div>
          <Input label="Phone" name="phone" type="tel" required />
          <Input label="Email" name="email" type="email" required />
          <Input label="Company" name="company" required />
          <Input
            label="Shop URL (optional)"
            name="shop"
            placeholder="https://yourstore.com"
          />
          <Button type="submit" className="w-full">
            Get Access
          </Button>
        </form>
      )}
    </Modal>
  );
};

export default AccessModal;
