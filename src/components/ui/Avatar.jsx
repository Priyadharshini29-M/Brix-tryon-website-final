const Avatar = ({ src, name, size = "md" }) => {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-11 w-11 text-sm",
    lg: "h-14 w-14 text-lg",
  };

  return (
    <div
      className={`${sizes[size]} flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#F5B301]/20 font-semibold text-[#2B2440]`}
    >
      {src ? (
        <img
          src={src}
          alt={name || "Avatar"}
          className="h-full w-full object-cover"
        />
      ) : (
        name?.charAt(0)?.toUpperCase()
      )}
    </div>
  );
};

export default Avatar;
