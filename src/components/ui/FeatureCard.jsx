import Card from "./Card";

const FeatureCard = ({ icon: Icon, number, title, description }) => {
  return (
    <Card className="group relative">
      {number && (
        <span className="absolute right-5 top-4 text-xs font-bold tracking-[.2em] text-brix-ink/20">
          {number}
        </span>
      )}

      {Icon && (
        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#3F94EC]/10 text-[#3F94EC] transition group-hover:bg-[#C93B83] group-hover:text-white">
          <Icon size={24} />
        </div>
      )}

      <h3 className="text-lg font-bold text-[#2B2440]">{title}</h3>

      <p className="mt-3 text-sm leading-7 text-[#5C5675]">{description}</p>
    </Card>
  );
};

export default FeatureCard;
