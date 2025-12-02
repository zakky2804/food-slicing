"use client";

import { useEffect, useRef } from "react";
import ReviewCard from "./reviews/ReviewCard";
import { ReviewsData } from "@/assets/data";
import { ChevronLeft, ChevronRight } from "lucide-react";

const Slider = () => {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const width = useRef<number>(0);

  useEffect(() => {
    if (!sliderRef.current) return;
    width.current = sliderRef.current.offsetWidth;
  }, []);

  const scrollSlider = (direction: "left" | "right") => {
    const slider = sliderRef.current;

    if (!slider) return;

    slider.scrollBy({
      left: direction === "left" ? -width.current : width.current,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative w-full max-w-[400px]">
      {/* Slider */}
      <div ref={sliderRef} className="flex gap-x-4 slider scroll-smooth">
        {ReviewsData.map(({ id, name, image, quote }) => (
          <ReviewCard key={id} name={name} image={image} quote={quote} />
        ))}
      </div>

      <div className="mx-auto w-fit">
        <button className="bg-card text-card-foreground rounded-xl p-2 shadow-xl duration-200 hover:bg-primary mr-1">
          <ChevronLeft
            size={20}
            strokeWidth={2}
            onClick={() => scrollSlider("left")}
          />
        </button>
        <button className="bg-card text-card-foreground rounded-xl p-2 shadow-xl duration-200 hover:bg-primary">
          <ChevronRight
            size={20}
            strokeWidth={2}
            onClick={() => scrollSlider("right")}
          />
        </button>
      </div>
    </div>
  );
};

export default Slider;
