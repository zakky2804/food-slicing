import { ServicesData } from "@/assets/data";
import ServiceCard from "./ServiceCard";

const Services = () => {
  return (
    <section
      className="max-w-4xl mx-auto py-10"
      style={{ contain: "layout paint", contentVisibility: "auto" }}
    >
      {/* title  */}
      <div className="font-Poppins text-center mb-14">
        <p className="uppercase text-primary font-semibold sm:mb-2 text-sm sm:text-base">
          Our Services
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold"> How Does It Work? </h2>
      </div>

      {/* Service Cards */}
      <div className="flex flex-wrap gap-10 lg:gap-x-32 justify-center">
        {ServicesData.map(({ id, name, description, image, delay }) => (
          <ServiceCard
            key={id}
            name={name}
            description={description}
            image={image}
            delay={delay}
          />
        ))}
      </div>
    </section>
  );
};

export default Services;
