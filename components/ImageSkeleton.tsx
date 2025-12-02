"use client";

import { Image, ImageOff } from "lucide-react";
import NextImage from "next/image";
import { useState } from "react";

type ImageSkeletonProps = {
  image: any;
  width: number;
  height: number;
  alt: string;
  sizes?: string;
  imageClass?: string;
  containerClass?: string;
};

const ImageSkeleton = ({
  image,
  alt,
  width,
  height,
  sizes = "",
  imageClass = "",
  containerClass = "",
}: ImageSkeletonProps) => {
  const [isLoad, setIsLoad] = useState(true);
  const [isError, setIsError] = useState(false);

  return (
    <div className={`relative ${containerClass}`}>
      <div
        className={`${
          isLoad ? "animate-pulse opacity-100" : "opacity-0"
        } transition-opacity duration-200 bg-card  absolute inset-0 rounded-2xl flex items-center justify-center`}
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
          alt=""
          className={`${imageClass} opacity-0 ${
            isLoad ? "opacity-0" : "opacity-100"
          } transition-opacity duration-200`}
          onLoad={() => setIsLoad(false)}
          onError={() => {
            setIsLoad(false);
            setIsError(true);
          }}
        />
      )}
    </div>
  );
};

export default ImageSkeleton;
