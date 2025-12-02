"use client";

import { useEffect, useRef, useState } from "react";

export default function LazyMap() {
  const [isVisible, setIsVisible] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect(); // Stop observing setelah visible
        }
      },
      {
        rootMargin: "200px", // Load 200px sebelum terlihat
      }
    );

    if (mapRef.current) {
      observer.observe(mapRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={mapRef}
      className="size-72 lg:size-88 rounded-4xl overflow-hidden shadow-xl"
    >
      {isVisible ? (
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3975.676890252098!2d106.800445!3d-6.597146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69c43b4d2bfa43%3A0x401576d14fed230!2sBogor%2C%20Jawa%20Barat!5e0!3m2!1sen!2sid!4v1700000000000"
          className="w-full h-full border-0"
          loading="lazy"
          allowFullScreen
        ></iframe>
      ) : (
        // Placeholder dengan skeleton atau static image
        <div className="w-full h-full flex items-center justify-center text-gray-500">
          <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
