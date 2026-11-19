import Badge from "./Badge";

const SectionHeading = ({
  eyebrow,
  badge,
  title,
  highlight,
  description,
  align = "center",
  light = false,
}) => {
  const pill = eyebrow || badge;

  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    >
      {pill && (
        <div className=" tracking-widest text-transform: uppercase mb-5">
          <Badge color={light ? "light" : "pink"}>{pill}</Badge>
        </div>
      )}

      <h2
        className={`text-3xl leading-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-brix-ink"}`}
      >
        {title}{" "}
        {highlight && (
          <span className="text-[#c93b83] font-bold italic font-['Playfair_Display']">
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-5 text-base leading-7 sm:text-lg ${light ? "text-white/60" : "text-brix-muted"}`}
        >
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
