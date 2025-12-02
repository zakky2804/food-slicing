import Image from "@/assets/img/home-img.png";
import QuoteComponent from "./QuoteComponent";
import PhoneCard from "./PhoneCard";
import Sosials from "./Sosials";
import HeroImage from "../HeroImage";

const Hero = () => {
  return (
    <section
      className="flex flex-col-reverse sm:flex-row items-center justify-center min-[414px]:gap-y-8 pt-20 min-[414px]:pt-0 sm:justify-between sm:px-10 min-h-dvh sm:min-h-0 xl:min-h-screen sm:pt-52 xl:pt-20 "
      id="home"
    >
      {/* Left | Content  */}
      <div className="sm:w-1/2 space-y-6 text-center sm:text-left">
        <h1 className="text-4xl lg:text-6xl font-semibold intersect-once intersect:motion-translate-y-in-75 motion-duration-1000 motion-delay-200 intersect:motion-opacity-in-0">
          Enjoy Your <br /> Delicius <span className="text-primary">Food</span>
        </h1>
        <p className="text-sm lg:text-base intersect-once intersect:motion-translate-y-in-75 motion-duration-1000 intersect:motion-opacity-in-0  motion-delay-200">
          We'll delight your stomach with a variety of delicius home-delivered
          food, delivered quickly and without delay
        </p>
        <button className="px-5 py-3 rounded-lg bg-primary text-primary-foreground font-Poppins font-medium hover:bg-primary-hover duration-200 intersect-once intersect:motion-translate-y-in-75 motion-duration-1000 intersect:motion-opacity-in-0  motion-delay-200">
          Order Now
        </button>

        <Sosials />
      </div>

      {/* Right | Hero Image */}
      <div className="flex items-center justify-end min-[414px]:justify-center">
        <div className="relative size-72 lg:size-96 bg-primary rounded-[6rem] justify-self-center intersect-once  intersect:opacity-100 scale-75  min-[414px]:scale-100">
          <HeroImage
            image={Image}
            width={800}
            priority={true}
            height={1280}
            alt="Hero Image"
            imageClass="mask-[linear-gradient(#f1b914_80%,transparent_95%)]"
            containerClass="aspect-800/1280 w-52 lg:w-72 absolute bottom-0 left-0 right-0 mx-auto"
          />

          <PhoneCard />
          <QuoteComponent />
        </div>
      </div>
    </section>
  );
};

export default Hero;
