import ReviewImage from "@/assets/img/review-img.png";
import HeroImage from "../HeroImage";
import Slider from "../Slider";

const Reviews = () => {
  return (
    <section
      className="flex justify-center gap-x-10 lg:gap-x-24 pt-32 pb-10"
      id="reviews"
      style={{ contain: "layout paint", contentVisibility: "auto" }}
    >
      {/* Left | Review Image */}
      <div className="hidden opacity-0 transition-opacity duration-300 delay-500 sm:flex items-center justify-center intersect-once intersect:-motion-translate-x-in-50 motion-duration-300 intersect:opacity-100 intersect:motion-delay-500">
        <div className="relative size-64 lg:size-88 bg-primary rounded-[6rem] justify-self-center">
          <HeroImage
            image={ReviewImage}
            width={890}
            height={1230}
            alt="Review Image"
            imageClass="mask-[linear-gradient(#f1b914_80%,transparent_95%)]"
            containerClass="aspect-890/1230 w-56 lg:w-[18rem] absolute bottom-0 left-0 right-0 mx-auto"
          />
        </div>
      </div>

      {/* Right | content */}
      <div className="opacity-0 transition-opacity duration-500 delay-500 intersect-once intersect:motion-translate-x-in-50 motion-duration-500 motion-delay-500 intersect:opacity-100">
        <div className="font-Poppins mb-10 text-center sm:text-left">
          <p className="uppercase text-primary font-semibold text-sm sm:text-base">
            Our Reviews
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">The Most Popular?</h2>
        </div>

        {/* <div className="flex gap-x-4 slider max-w-[392px]">
          {ReviewsData.map(({ id, name, image, quote }) => (
            <ReviewCard key={id} name={name} image={image} quote={quote} />
          ))}
        </div> */}
        <Slider />
      </div>
    </section>
  );
};

export default Reviews;
