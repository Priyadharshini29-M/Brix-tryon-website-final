import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const Accordion = ({ items = [] }) => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = activeIndex === index;

        return (
          <div
            key={index}
            className="rounded-2xl border border-[#C93B83]/40 bg-white px-5 py-4 shadow-[0_10px_30px_-8px_rgba(63,148,236,0.4)]"
          >
            <button
              onClick={() => setActiveIndex(isOpen ? null : index)}
              className="flex w-full items-center justify-between gap-4 text-left"
            >
              <span
                className={`text-[15px] transition-colors ${
                  isOpen ? "text-[#C93B83]" : "text-[#2B2440]"
                }`}
              >
                {item.question}
              </span>

              {isOpen ? (
                <Minus className="shrink-0 text-[#C93B83]" size={20} />
              ) : (
                <Plus className="shrink-0 text-[#C93B83]" size={20} />
              )}
            </button>

            {isOpen && (
              <p className="mt-4 pr-8 text-[13px] leading-7 text-[#5C5675]">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
