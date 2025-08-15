import WelcomeHand from "../assets/waving-hand-min.png";
import { MdOutlineAccessTime } from "react-icons/md";
import { FaUser } from "react-icons/fa";

const Header = () => {
  const current = new Date();

  const currentTime = current.toLocaleTimeString();
  const currentDate = current.toLocaleDateString();
  return (
    <div className="flex flex-col space-y-4 p-6">
      <div className="flex flex-row items-start justify-between">
        <div className="flex flex-col gap-2">
          <div className=" flex flex-row items-center gap-3 justify-center text-xl text-black font-semibold">
            Hi, Guvi
            <span>
              <img src={WelcomeHand} className="w-10 h-10 object-contain" />
            </span>
          </div>
          <div className="text-sm font-light text-black">
            Track your all expenses here
          </div>
        </div>
        <div className="flex flex-row items-center justify-center gap-3 text-sm text-black">
          <span>
            <MdOutlineAccessTime color="black" fontSize={15} />
          </span>
          <span>{currentTime}|</span>
          <span>{currentDate}|IN</span>
        </div>
        <div className="w-10 h-10 rounded-full bg-gray-300 p-3 flex items-center justify-center">
          <div className="text-white text-2xl">G</div>
        </div>
      </div>
    </div>
  );
};

export default Header;
