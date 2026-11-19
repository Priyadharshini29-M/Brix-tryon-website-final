const Card = ({ children, className = "", ...props }) => {
  return (
    <div
      className={`rounded-[20px] border border-[#2B2440]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
