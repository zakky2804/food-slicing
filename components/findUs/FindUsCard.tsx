import { LucideProps, MapPin } from "lucide-react";

interface FindUsCardProps {
  title: string;
  icon: React.ForwardRefExoticComponent<
    Omit<LucideProps, "ref"> & React.RefAttributes<SVGSVGElement>
  >;
  paragraf: string;
}

const FindUsCard = ({ title, icon: Icon, paragraf }: FindUsCardProps) => {
  return (
    <div className="aspect-4/2">
      <h3 className="font-semibold mb-2 text-base ">
        <Icon size={20} className="inline-block mr-1" color="#f1b914" />
        {title}
      </h3>
      <p className="text-sm">{paragraf}</p>
    </div>
  );
};

export default FindUsCard;
