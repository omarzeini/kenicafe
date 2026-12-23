import laverteImg from "../../images/laverte-image.jpg";
import { Star, Wifi, Plug, Volume2 } from "lucide-react";

const CafeCard = () => {
  return (
    <div className="w-[95%] mx-auto rounded-xl flex flex-col gap-1 pb-3 bg-creame">
      <figure className="w-full h-5/10 rounded-t-xl">
        <img
          src={laverteImg}
          className="w-full h-full object-cover rounded-t-xl"
          alt="la verte cafe image"
        />
      </figure>

      <div className="w-full flex justify-between items-center p-4">
        <div className="flex flex-col gap-1 ">
          <p className="font-bold text-brand text-lg">La Verte</p>
          <p className="text-gray-400 font-light text-xs">Centre Ville</p>
        </div>

        <div className="text-lg text-brand-500 font-medium flex justify-center items-center gap-2">
          {" "}
          <Star size={"20"} /> 4.1
        </div>
      </div>

      <hr className="w-[92%] mx-auto text-gray-300 rounded" />

      <div className="w-full p-4 flex gap-12 justify-around items-center">
        <div className="flex gap-2 justify-center items-center text-sm">
          <Wifi color="gray" size={"18"} />
          <span className="text-gray-500">4.0 </span>
        </div>
        <div className="flex gap-2 justify-start items-start text-sm">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 48 48"
          >
            <g
              fill="none"
              stroke="gray"
              stroke-linejoin="round"
              stroke-width="4"
            >
              <path d="M6 14h36v10c-4 8-10 12-18 12S10 32 6 24V14Z" />
              <path
                stroke-linecap="round"
                d="m33 34l-1 10H16l-1-10m7-10h4M16 4v8m16-8v8"
              />
            </g>
          </svg>
          <span className="text-gray-500">5.0 </span>
        </div>
        <div className="flex gap-2 justify-center items-center text-sm">
          <Volume2 color="gray" size={"18"} />
          <span className="text-gray-500">2.9 </span>
        </div>
      </div>

      <div className="w-full flex p-4 gap-4">
        <div className="bg-brand-100 text-brand-dark text-xs p-2 rounded-sm cursor-pointer sm:text-sm">
          Best For Deep Study
        </div>

        <div className="bg-brand-100 text-brand-dark text-xs p-2 rounded-sm cursor-pointer sm:text-sm">
          Remote Work Friendly
        </div>
      </div>
    </div>
  );
};

export default CafeCard;
