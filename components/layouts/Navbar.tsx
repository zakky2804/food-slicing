import { UtensilsCrossed } from "lucide-react";
import Link from "next/link";
import Mobile from "./Mobile";

const Navbar = () => {
  return (
    <nav className=" fixed top-0 w-full z-50 backdrop-blur-xl bg-background/70 border-b border-white/10 px-4 sm:px-6">
      <div className="flex items-center justify-between py-6 font-medium text-lg container xl:max-w-5xl mx-auto relative">
        {/* left | Logo */}
        <div className="flex gap-x-2 items-center">
          <UtensilsCrossed size={22} strokeWidth={2} className="" />
          <p className="text-primary font-bold text-xl sm:text-2xl">
            Food Lover
          </p>
        </div>
        <div className="hidden sm:flex gap-x-8">
          <Link href="/#home">Home</Link>
          <Link href="/#menu">Menu</Link>
          <Link href="/#reviews">Reviews</Link>
          <Link href="/#ourApp">Our App</Link>
          <Link href="/#findUs">Find Us</Link>
        </div>
        <Mobile />
      </div>
    </nav>
  );
};

export default Navbar;
