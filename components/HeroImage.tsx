"use client";

import { Image, ImageOff } from "lucide-react";
import NextImage from "next/image";
import { useState } from "react";

type HeroImageProps = {
  image: any;
  width: number;
  height: number;
  alt: string;
  priority?: boolean;
  sizes?: string;
  imageClass?: string;
  containerClass?: string;
};

const HeroImage = ({
  image,
  alt,
  width,
  height,
  priority = false,
  sizes = "",
  imageClass = "",
  containerClass = "",
}: HeroImageProps) => {
  const [isLoad, setIsLoad] = useState(true);
  const [isError, setIsError] = useState(false);

  return (
    <div className={containerClass}>
      <div className={`relative `}>
        <div
          className={`${
            isLoad ? "animate-pulse opacity-100" : "opacity-0"
          } transition-opacity duration-200  absolute inset-0 rounded-2xl flex items-center justify-center`}
        >
          <Image size={32} />
        </div>

        {isError ? (
          <div
            className={`${
              isLoad ? "opacity-100" : "opacity-0"
            } transition-opacity duration-200 bg-card  absolute inset-0 rounded-2xl shadow-2xl flex items-center justify-center `}
          >
            <ImageOff size={32} />
          </div>
        ) : (
          <NextImage
            src={image}
            width={width}
            height={height}
            priority={priority}
            alt={alt}
            className={`${imageClass}  opacity-0 ${
              isLoad ? "opacity-0" : "opacity-100 "
            } transition-opacity duration-200`}
            onLoad={() => setIsLoad(false)}
            onError={() => {
              setIsLoad(false);
              setIsError(true);
            }}
          />
        )}
      </div>
    </div>
  );
};

export default HeroImage;
