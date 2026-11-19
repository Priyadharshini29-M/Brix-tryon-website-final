const Logo = ({ className = "" }) => {
  return (
    <a href="#top" className={`inline-flex items-center ${className}`}>
      <img
        src="/assets/img/logo/brix-logo.png"
        alt="Brix Try-On"
        className="h-10 w-auto object-contain"
      />
    </a>
  );
};

export default Logo;
