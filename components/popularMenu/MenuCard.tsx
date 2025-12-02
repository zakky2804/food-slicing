import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import ImageSkeleton from "@/components/ImageSkeleton";

interface MenuCardProps {
  name: string;
  price: number;
  weight: string;
  image: any;
}

const MenuCard = ({ name, price, weight, image }: MenuCardProps) => {
  return (
    <div className="bg-card rounded-xl p-6 shadow-xl group intersect-once intersect:motion-scale-in-75 motion-duration-1000">
      <ImageSkeleton
        image={image}
        alt=""
        height={162}
        width={162}
        imageClass="aspect-square w-36 lg:w-40 mx-auto mb-4 group-hover:scale-110 transition-transform "
        containerClass="aspect-square w-36 lg:w-40 mx-auto mb-4"
      />

      <div className="">
        <h3 className="sm:max-w-20 text-lg font-semibold"> {name}</h3>
        <div className="flex items-center justify-between">
          <p className="text-lg font-semibold"> ${price} </p>
          <button className="bg-primary p-2 rounded-lg cursor-not-allowed">
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;
