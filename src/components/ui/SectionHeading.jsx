import Badge from "./Badge";

const SectionHeading = ({
  eyebrow,
  badge,
  title,
  highlight,
  suffix, // optional text after the highlighted part
  description,
  align = "center",
  light = false,
  as: Tag = "h2", // use as="h1" for the hero
  keepTogether = false, // keep title + highlight on one line
  titleClassName = "text-3xl leading-tight sm:text-4xl lg:text-5xl",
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

      <Tag
        className={`${titleClassName} ${light ? "text-white" : "text-brix-ink"}`}
      >
        <span className={keepTogether ? "whitespace-nowrap" : undefined}>
          {title}{" "}
          {highlight && (
            <span className="text-[#c93b83] font-bold italic font-['Playfair_Display']">
              {highlight}
            </span>
          )}
        </span>
        {suffix && <> {suffix}</>}
      </Tag>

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
