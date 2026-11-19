const Toggle = ({ checked, onChange, label }) => {
  return (
    <label className="flex cursor-pointer items-center gap-3">
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition ${
          checked ? "bg-[#C93B83]" : "bg-[#2B2440]/20"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
      {label && <span className="text-sm text-[#2B2440]">{label}</span>}
    </label>
  );
};

export default Toggle;
