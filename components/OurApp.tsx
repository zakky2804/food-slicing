import Image from "next/image";
import AppImage from "@/assets/img/app-img.png";
import HeroImage from "./HeroImage";

const OurApp = () => {
  return (
    <section
      className="pt-28 pb-10"
      id="ourApp"
      style={{ contain: "layout paint", contentVisibility: "auto" }}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 px-4 gap-x-0 pt-20 max-w-4xl mx-auto sm:px-20 bg-primary/30 rounded-4xl overflow-hidden">
        {/* Left | content */}
        <div className="pb-20 flex flex-col text-center sm:text-left intersect-once intersect:-motion-translate-y-in-75 motion-duration-1000 motion-delay-500 intersect:motion-opacity-in-0">
          <p className="uppercase text-primary font-semibold mb-2 font-Poppins ">
            Our App
          </p>
          <h2 className="text-2xl lg:text-4xl font-bold font-Poppins mb-2 leading-snug">
            Simple Way To <br /> Order Your Food
          </h2>
          <p className="mb-8 sm:max-w-80 text-sm">
            Discover restaurants and food anywhere, anytime, and have your order
            delivered to your door quickly.
          </p>
          <button className="px-4 py-2 lg:px-6 lg:py-3 w-fit rounded-lg bg-primary text-primary-foreground font-Poppins font-medium hover:bg-primary-hover duration-200 mx-auto sm:mx-0">
            Get The App
          </button>
        </div>

        {/* Right | App Image */}
        <div className="relative w-full flex justify-end intersect-once intersect:motion-translate-y-in-75 motion-duration-1000 motion-delay-500 intersect:motion-opacity-in-0">
          <HeroImage
            image={AppImage}
            width={752}
            height={1496}
            alt="Mobile App Image"
            imageClass="rounded-3xl"
            containerClass="aspect-752/1496 w-52 lg:w-[18rem] absolute top-0  shadow-2xl opacity-80"
          />
        </div>
      </div>
    </section>
  );
};

export default OurApp;
