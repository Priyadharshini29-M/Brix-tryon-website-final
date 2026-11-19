const ProgressBar = ({ value = 0, color = "pink" }) => {
  const colors = {
    pink: "bg-[#C93B83]",
    blue: "bg-[#3F94EC]",
    yellow: "bg-[#F5B301]",
  };

  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#2B2440]/10">
      <div
        className={`h-full rounded-full transition-all duration-500 ${colors[color]}`}
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
};

export default ProgressBar;
