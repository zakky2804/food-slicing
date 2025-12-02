import { SocialIconData } from "@/assets/data";
import Image from "next/image";
import Link from "next/link";

const Sosials = () => {
  return (
    <div className="flex gap-x-2 justify-center sm:justify-start intersect-once intersect:motion-translate-y-in-75 motion-duration-1000">
      {SocialIconData.map(({ id, name, icon }) => (
        <Link
          href=""
          prefetch={false}
          scroll={true}
          className="p-2 bg-card rounded-xl shadow-2xl hover:bg-primary duration-200 active:bg-primary "
          key={id}
        >
          <Image
            src={icon}
            width={20}
            priority={true}
            height={20}
            alt={name}
            className="aspect-square"
          />
        </Link>
      ))}
    </div>
  );
};

export default Sosials;
