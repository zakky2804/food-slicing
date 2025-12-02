import { PopularMenuData } from "@/assets/data";
import MenuCard from "./MenuCard";

const PopularMenu = () => {
  return (
    <section
      className="mx-auto pt-20 mb-20"
      id="menu"
      style={{ contain: "layout paint", contentVisibility: "auto" }}
    >
      {/* title  */}
      <div className="font-Poppins text-center mb-14">
        <p className="uppercase text-primary font-semibold sm:mb-2 text-sm sm:text-base">
          Our Menu
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold"> The Most Popular? </h2>
      </div>

      {/* product cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {PopularMenuData.map(({ id, name, price, weight, image }) => (
          <MenuCard
            key={id}
            name={name}
            price={price}
            weight={weight}
            image={image}
          />
        ))}
      </div>
    </section>
  );
};

export default PopularMenu;
