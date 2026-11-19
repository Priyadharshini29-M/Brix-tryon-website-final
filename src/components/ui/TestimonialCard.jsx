import Card from "./Card";
import Avatar from "./Avatar";

const TestimonialCard = ({ name, role, company, quote, image }) => {
  return (
    <Card>
      <p className="text-base leading-7 text-[#5C5675]">"{quote}"</p>

      <div className="mt-6 flex items-center gap-3">
        <Avatar src={image} name={name} />
        <div>
          <h4 className="font-semibold text-[#2B2440]">{name}</h4>
          <p className="text-xs text-[#5C5675]">
            {role} {company && `at ${company}`}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default TestimonialCard;
