"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/utils/cn"; // contoh path

const Mobile = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (): void => setIsOpen(false);
  return (
    <>
      <button
        className="p-2 bg-card rounded-full sm:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu size={20} />
      </button>

      <div
        className={cn(
          "transition duration-200 absolute top-16 mt-2 left-0 right-0 bg-card shadow-2xl backdrop-blur-xl rounded-2xl py-10",
          isOpen
            ? "opacity-100 scale-100"
            : "opacity-0 scale-125 pointer-events-none"
        )}
        inert={isOpen}
      >
        <div className="flex flex-col gap-y-8 items-center justify-center">
          <Link href="/#home" onClick={handleClick}>
            Home
          </Link>
          <Link href="/#menu" onClick={handleClick}>
            Menu
          </Link>
          <Link href="/#reviews" onClick={handleClick}>
            Reviews
          </Link>
          <Link href="/#ourApp" onClick={handleClick}>
            Our App
          </Link>
          <Link href="/#findUs" onClick={handleClick}>
            Find Us
          </Link>
        </div>
      </div>
    </>
  );
};

export default Mobile;
