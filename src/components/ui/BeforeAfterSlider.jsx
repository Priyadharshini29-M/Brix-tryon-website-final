import { useState } from "react";

const BeforeAfterSlider = ({
  beforeImage,
  afterImage,
  beforeLabel = "Photo",
  afterLabel = "Try on",
  className = "aspect-[4/3]",
}) => {
  const [position, setPosition] = useState(50);

  return (
    <div className={`relative overflow-hidden rounded-[20px] ${className}`}>
      <img
        src={beforeImage}
        alt={beforeLabel}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      />

      <div
        className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow"
        style={{ left: `${position}%` }}
      />

      <span className="absolute left-2 top-2 rounded-full bg-brix-pink px-2.5 py-1 text-[10px] font-semibold text-white">
        {afterLabel}
      </span>
      <span className="absolute right-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-brix-ink">
        {beforeLabel}
      </span>

      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label="Compare photo and try on"
        className="absolute bottom-3 left-3 right-3 w-[calc(100%-1.5rem)] accent-[#C93B83]"
      />
    </div>
  );
};

export default BeforeAfterSlider;
