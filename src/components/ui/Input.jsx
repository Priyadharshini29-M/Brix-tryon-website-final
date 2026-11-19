const Input = ({ label, className = "", ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label className="mb-2 block text-sm font-medium text-[#2B2440]">
          {label}
        </label>
      )}

      <input
        className={`w-full rounded-xl border border-[#2B2440]/15 bg-white px-4 py-3 text-sm text-[#2B2440] outline-none transition placeholder:text-[#5C5675]/60 focus:border-[#3F94EC] focus:ring-2 focus:ring-[#3F94EC]/10 ${className}`}
        {...props}
      />
    </div>
  );
};

export default Input;
