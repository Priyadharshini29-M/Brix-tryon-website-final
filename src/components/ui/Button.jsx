const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  href,
  ...props
}) => {
  const variants = {
    primary: "bg-[#C93B83] text-white hover:bg-[#AD286D]",
    pink: "bg-[#C93B83] text-white hover:bg-[#AD286D]",
    secondary: "bg-[#3F94EC] text-white hover:bg-[#287ACF]",
    outline: "border border-[#2B2440]/20 text-[#2B2440] hover:bg-[#2B2440]/5",
    dark: "bg-[#2B2440] text-white hover:bg-[#3B3255]",
    white: "bg-white text-[#2B2440] hover:bg-white/90",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const cls = `inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a href={href} className={cls} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  );
};

export default Button;
