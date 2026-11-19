const Badge = ({ children, color, tone, className = "" }) => {
  const colors = {
    pink: "bg-[#C93B83]/10 text-[#C93B83]",
    blue: "bg-[#3F94EC]/10 text-[#3F94EC]",
    yellow: "bg-[#F5B301]/20 text-[#2B2440]",
    dark: "bg-[#2B2440] text-white",
    light: "bg-white/10 text-brix-yellow",
  };

  return (
    <span
      className={`inline-flex rounded-full px-4 py-2 text-xs font-semibold ${colors[color || tone || "pink"]} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
