import { ClipboardClock, MapPin, Phone } from "lucide-react";
import FindUsCard from "./FindUsCard";
import MapBogor from "./MapBogor";

const FindUs = () => {
  return (
    <section
      className="pt-20 pb-20"
      id="findUs"
      style={{ contain: "layout paint", contentVisibility: "auto" }}
    >
      {/* title  */}
      <div className="font-Poppins text-center mb-14">
        <p className="uppercase text-primary font-semibold sm:mb-2 text-sm sm:text-base">
          Our Location
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold"> Find Us On The Map </h2>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-x-16">
        {/* Left | Map Location */}
        <div className="intersect-once intersect:motion-translate-x-in-75 motion-duration-1000 motion-delay-500 intersect:motion-opacity-in-0">
          <MapBogor />
        </div>

        {/* cards */}
        <div className="grid grid-cols-2 text-center gap-x-4 gap-y-4 h-fit max-w-sm intersect-once intersect:-motion-translate-x-in-75 motion-duration-1000 motion-delay-500 intersect:motion-opacity-in-0">
          <FindUsCard
            title="Location"
            paragraf="Lima - Sun City - Peru Av. Moon #4321"
            icon={MapPin}
          />
          <FindUsCard
            title="Schedule"
            paragraf="Monday - Sunday 24/7"
            icon={ClipboardClock}
          />
          <FindUsCard title="Phones" paragraf="+6281234567890" icon={Phone} />
        </div>
      </div>
    </section>
  );
};

export default FindUs;
