import { Phone } from "lucide-react";

const PhoneCard = () => {
  return (
    <div className="flex items-center gap-x-2 bg-card rounded-2xl shadow-xl p-2 w-fit z-30 absolute -left-14 top-40 scale-75 lg:scale-100 intersect-once intersect:-motion-translate-x-in-50 motion-duration-200 motion-delay-1000 intersect:motion-opacity-in-0">
      <div className="p-2 bg-primary text-primary-foreground rounded-xl">
        <Phone size={20} />
      </div>
      <div className="text-sm">
        <p className="font-thin"> Phone number </p>
        <p className="font-medium"> +6281234567890 </p>
      </div>
    </div>
  );
};

export default PhoneCard;
