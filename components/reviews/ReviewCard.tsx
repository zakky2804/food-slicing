import Review1Image from "@/assets/img/reviews-img-1.png";
import { Star } from "lucide-react";
import Image, { StaticImageData } from "next/image";
import QuoteIcon from "@/assets/svg/quote.svg";

interface ReviewCardProps {
  name: string;
  quote: string;
  image: StaticImageData;
}

const ReviewCard = ({ name, image, quote }: ReviewCardProps) => {
  return (
    <div className="shrink-0">
      {/* client profile */}
      <div className="flex flex-col sm:flex-row items-center gap-x-2 mb-6">
        <Image
          src={image}
          width={56}
          height={56}
          alt=""
          className="rounded-full"
        />
        <div className="">
          <p className="font-semibold font-Poppins text-base text-center sm:text-left">
            {name}
          </p>
          <div className="flex items-center gap-x-1">
            <Star size={12} fill="#f1b914" color="#f1b914" />
            <Star size={12} fill="#f1b914" color="#f1b914" />
            <Star size={12} fill="#f1b914" color="#f1b914" />
            <Star size={12} fill="#f1b914" color="#f1b914" />
            <Star size={12} fill="#f1b914" color="#f1b914" />
            <p className="font-semibold font-Poppins text-sm"> 5.0 </p>
          </div>
        </div>
      </div>

      {/* client qoute */}
      <div className="relative pl-10 mb-6">
        <Image
          src={QuoteIcon}
          width={32}
          height={32}
          alt=""
          className="absolute -top-2 left-1 text-yellow-500 font-serif leading-none"
        />

        <p className="max-w-88 text-sm">{quote}</p>
        {/* <Image
          src={QuoteIcon}
          width={32}
          height={32}
          alt=""
          className="absolute -bottom-4 right-4 text-yellow-500 font-serif leading-none rotate-180"
        /> */}
      </div>
    </div>
  );
};

export default ReviewCard;
