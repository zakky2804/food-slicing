import { ChevronRight, UtensilsCrossed } from "lucide-react";

const Footer = () => {
  return (
    <footer
      className="bg-primary/30 pt-20 pb-10 mt-10"
      style={{ contain: "layout paint", contentVisibility: "auto" }}
    >
      <div className="container mx-auto xl:max-w-5xl px-4 sm:px-6">
        {/* content */}
        <div className="flex justify-between mb-20 flex-wrap gap-6">
          {/* brand Identity */}
          <div className="w-full sm:w-fit">
            <div className="flex gap-x-2 items-center mb-2">
              <UtensilsCrossed size={22} strokeWidth={2} />
              <p className="text-primary font-bold text-2xl"> Food Lover </p>
            </div>

            <p className="max-w-56 leading-tight tracking-wider">
              We will fill your tummy with delicious food withfast delivery
            </p>
          </div>

          <div className="w-full sm:w-fit">
            <p className="font-semibold font-Poppins text- mb-2"> Company </p>
            <ul className="">
              <li className="">Why Food?</li>
              <li className="">Partner with us</li>
              <li className="">About us</li>
              <li className="">FAQ</li>
            </ul>
          </div>
          <div className="w-full sm:w-fit">
            <p className="font-semibold font-Poppins text- mb-2"> Supports </p>
            <ul className="">
              <li className="">Account</li>
              <li className="">Support center</li>
              <li className="">Feedback</li>
              <li className="">Contacts</li>
            </ul>
          </div>
          <div className="w-full sm:w-fit">
            <p className="font-semibold font-Poppins text- mb-2">
              Stay Connected
            </p>
            <ul className="">
              <li className="mb-2">
                Questions or feedback? we'd <br /> love to hear from you.
              </li>
              <li className="relative w-fit">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="px-4 py-3 bg-card rounded-xl shadow-2xl w-64 focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <button className="text-background bg-primary rounded-xl p-2 absolute right-1 top-[0.45rem]">
                  <ChevronRight size={20} strokeWidth={3} />
                </button>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-center text-sm ">
          &#169; All Rights Reserved By Fakhri Muzakki
        </p>
      </div>
    </footer>
  );
};

export default Footer;
