import { useState } from "react";
import { Sparkles, Eye, Camera, ShoppingBag } from "lucide-react";

import Container from "../ui/Container";
import Input from "../ui/Input";

const iconOptions = [
  { name: "None", value: "none", component: null },
  { name: "Eye", value: "eye", component: Eye },
  { name: "Sparkle", value: "sparkle", component: Sparkles },
  { name: "Camera", value: "camera", component: Camera },
  { name: "Bag", value: "bag", component: ShoppingBag },
];

const positions = [
  { label: "Full width", value: "full-width" },
  { label: "Left", value: "left" },
  { label: "Right", value: "right" },
  { label: "Center", value: "center" },
  { label: "Match theme", value: "match-theme" },
];

const hoverOptions = [
  { label: "Lift", value: "lift" },
  { label: "Grow", value: "grow" },
  { label: "Shadow", value: "shadow" },
  { label: "Fade", value: "fade" },
];

const animationOptions = [
  { label: "Shine", value: "shine" },
  { label: "Pulse", value: "pulse" },
  { label: "Bounce", value: "bounce" },
  { label: "None", value: "none" },
];

const Panel = ({ title, text, children }) => (
  <div className="flex min-w-0 flex-col rounded-xl border border-[#C93B83]/15 bg-[#FFF9FC] p-4 shadow-sm transition hover:shadow-md">
    <h3 className="text-base font-bold text-brix-ink">{title}</h3>
    <p className="mt-1 text-xs leading-5 text-brix-muted">{text}</p>
    <div className="mt-4 flex-1">{children}</div>
  </div>
);

export default function MerchantControls() {
  const [label, setLabel] = useState("Try On This Look");
  const [color, setColor] = useState("#C93B83");
  const [radius, setRadius] = useState(12);
  const [selectedIcon, setSelectedIcon] = useState("sparkle");
  const [iconColor, setIconColor] = useState("#FFFFFF");
  const [position, setPosition] = useState("right");
  const [hoverEffect, setHoverEffect] = useState("lift");
  const [animation, setAnimation] = useState("none");

  const SelectedIcon = iconOptions.find(
    (item) => item.value === selectedIcon,
  )?.component;

  const positionClasses = {
    "full-width": "w-full justify-center",
    left: "w-fit justify-start",
    right: "w-fit justify-end ml-auto",
    center: "w-full justify-center",
    "match-theme": "w-full justify-end",
  };

  const hoverClasses = {
    lift: "hover:-translate-y-1",
    grow: "hover:scale-105",
    shadow: "hover:shadow-xl",
    fade: "hover:opacity-70",
  };

  const animationClasses = {
    shine: "widget-shine",
    pulse: "animate-pulse",
    bounce: "animate-bounce",
    none: "",
  };

  const previewPosition = position === "full-width" ? "w-full" : "w-fit";

  return (
    <section
      id="controls"
      className="bg-gradient-to-b from-[#C93B83]/10 via-[#C93B83]/[.05] to-white py-7 sm:py-9 lg:py-10"
    >
      <style>{`
        @keyframes widgetShine {
          0% { background-position: 200% center; }
          100% { background-position: -200% center; }
        }

        .widget-shine {
          background-image: linear-gradient(
            110deg,
            var(--widget-color) 35%,
            rgba(255,255,255,0.65) 50%,
            var(--widget-color) 65%
          );
          background-size: 200% 100%;
          animation: widgetShine 2.5s linear infinite;
        }
      `}</style>

      <Container>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          <Panel
            title="Widget settings"
            text="Adjust button text, colours and corner radius."
          >
            <div className="space-y-4">
              <Input
                label="Button text"
                value={label}
                maxLength={24}
                onChange={(e) => setLabel(e.target.value)}
              />

              <div>
                <p className="mb-2 text-sm font-medium text-brix-ink">
                  Button colour
                </p>

                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    className="h-9 w-10 cursor-pointer rounded-lg border-0 bg-transparent"
                  />

                  <span className="text-xs text-brix-muted">
                    {color.toUpperCase()}
                  </span>
                </div>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-brix-ink">
                  Corner radius · {radius}px
                </span>

                <input
                  type="range"
                  min="0"
                  max="28"
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full accent-[#C93B83]"
                />
              </label>
            </div>
          </Panel>

          <Panel
            title="Icon customization"
            text="Choose an icon and customize its colour."
          >
            <div>
              <p className="mb-2 text-sm font-medium text-brix-ink">
                Select icon
              </p>

              <div className="grid grid-cols-3 gap-2">
                {iconOptions.map(({ name, value, component: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setSelectedIcon(value)}
                    className={`flex flex-col items-center gap-1.5 rounded-lg border p-2 transition ${
                      selectedIcon === value
                        ? "border-[#C93B83] bg-[#C93B83]/5 text-[#C93B83]"
                        : "border-brix-ink/10 text-brix-ink/60 hover:border-[#C93B83]/40"
                    }`}
                  >
                    {Icon ? (
                      <Icon size={19} />
                    ) : (
                      <span className="text-lg font-medium">—</span>
                    )}

                    <span className="text-xs font-medium">{name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <p className="mb-2 text-sm font-medium text-brix-ink">
                Icon colour
              </p>

              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={iconColor}
                  onChange={(e) => setIconColor(e.target.value)}
                  className="h-9 w-10 cursor-pointer rounded-lg border-0 bg-transparent"
                />

                <span className="text-xs text-brix-muted">
                  {iconColor.toUpperCase()}
                </span>
              </div>
            </div>
          </Panel>

          <Panel
            title="Position & interactions"
            text="Control widget placement, hover behaviour and animation."
          >
            <div className="space-y-3">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-brix-ink">
                  Widget position
                </label>

                <select
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="w-full rounded-lg border border-brix-ink/10 bg-white px-3 py-2 text-sm text-brix-ink outline-none transition focus:border-[#C93B83]"
                >
                  {positions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-brix-ink">
                  Hover effect
                </label>

                <select
                  value={hoverEffect}
                  onChange={(e) => setHoverEffect(e.target.value)}
                  className="w-full rounded-lg border border-brix-ink/10 bg-white px-3 py-2 text-sm text-brix-ink outline-none transition focus:border-[#C93B83]"
                >
                  {hoverOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-brix-ink">
                  Animation
                </label>

                <select
                  value={animation}
                  onChange={(e) => setAnimation(e.target.value)}
                  className="w-full rounded-lg border border-brix-ink/10 bg-white px-3 py-2 text-sm text-brix-ink outline-none transition focus:border-[#C93B83]"
                >
                  {animationOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </Panel>
        </div>

        <div className="mx-auto mt-6 max-w-3xl rounded-xl border border-brix-ink/10 bg-white p-4 shadow-sm sm:p-5">
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#C93B83]">
              Live preview
            </p>
          </div>

          <div className="mt-4 rounded-xl border border-dashed border-brix-ink/15 bg-[#F8F7FB] p-3 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[10px] font-semibold text-brix-muted">
                STOREFRONT PREVIEW
              </span>

              <span className="rounded-full bg-white px-3 py-1 text-[10px] font-medium text-brix-muted">
                Demo
              </span>
            </div>

            <div className={`flex ${positionClasses[position]}`}>
              <button
                type="button"
                className={`
                  relative flex items-center justify-center gap-2
                  overflow-hidden px-5 py-3
                  text-sm font-bold text-white
                  shadow-md transition-all duration-300
                  ${hoverClasses[hoverEffect]}
                  ${animationClasses[animation]}
                  ${previewPosition}
                `}
                style={{
                  backgroundColor: color,
                  borderRadius: `${radius}px`,
                  "--widget-color": color,
                }}
              >
                {SelectedIcon && (
                  <SelectedIcon size={18} color={iconColor} strokeWidth={2} />
                )}

                {label || "Try On"}
              </button>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap justify-center gap-x-3 gap-y-1 text-[11px] text-brix-muted">
            <span>
              Position: {positions.find((p) => p.value === position)?.label}
            </span>

            <span>·</span>

            <span>
              Hover: {hoverOptions.find((h) => h.value === hoverEffect)?.label}
            </span>

            <span>·</span>

            <span>
              Animation:{" "}
              {animationOptions.find((a) => a.value === animation)?.label}
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
