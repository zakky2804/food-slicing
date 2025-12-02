import QuoteIcon from "@/assets/svg/quote.svg";
import Image from "next/image";
import React from "react";

export default function QuoteComponent() {
  return (
    <div className="absolute -bottom-4 right-0 lg:right-6 scale-75 lg:scale-100 intersect-once intersect:motion-translate-y-in-50 motion-opacity-in-0 motion-duration-700 motion-delay-1000">
      <div className="relative bg-card rounded-3xl shadow-xl py-4 px-4 w-fit">
        {/* Opening Quote */}
        <Image
          src={QuoteIcon}
          width={24}
          height={24}
          alt=""
          className="absolute top-2 left-3 text-yellow-500 font-serif leading-none"
        />

        {/* Quote Text */}
        <div className=" px-4">
          <p className="text-gray-800 text-center text-sm max-w-44 leading-tight">
            Fast delivery and friendly staff. The food was good and very tasty
            10/10.
          </p>
        </div>

        {/* Closing Quote */}
        <Image
          src={QuoteIcon}
          width={24}
          height={24}
          alt=""
          className="absolute bottom-2 right-4 text-yellow-500 font-serif leading-none rotate-180"
        />
      </div>
    </div>
  );
}

// // Versi dengan props untuk reusable
// export function QuoteCard({ quote, className = "" }) {
//   return (
//     <div className={`relative bg-white rounded-3xl shadow-xl p-8 max-w-md ${className}`}>
//       {/* Opening Quote */}
//       <div className="absolute -top-2 left-6 text-6xl text-yellow-500 font-serif leading-none">
//         "
//       </div>

//       {/* Quote Text */}
//       <div className="pt-4 pb-2 px-4">
//         <p className="text-gray-800 text-center leading-relaxed">
//           {quote}
//         </p>
//       </div>

//       {/* Closing Quote */}
//       <div className="absolute -bottom-2 right-6 text-6xl text-yellow-500 font-serif leading-none">
//         "
//       </div>
//     </div>
//   );
// }
