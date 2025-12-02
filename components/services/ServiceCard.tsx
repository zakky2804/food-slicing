import Image from "next/image";
import ImageSkeleton from "../ImageSkeleton";

interface ServiceCardProps {
  name: string;
  description: string;
  image: any;
  delay?: string;
}

const ServiceCard = ({
  name,
  description,
  image,
  delay = "",
}: ServiceCardProps) => {
  return (
    <div
      className={`max-w-48 transition-transform duration-300 intersect-once scale-50 intersect:scale-100 `}
    >
      <ImageSkeleton
        image={image}
        alt=""
        height={150}
        width={150}
        imageClass="aspect-square object-cover"
        containerClass="mb-4 mx-auto w-[150px] aspect-square "
      />
      <div className="text-center">
        <h3 className="text-lg font-semibold"> {name} </h3>
        <p className="leading-tight"> {description} </p>
      </div>
    </div>
  );
};

export default ServiceCard;
