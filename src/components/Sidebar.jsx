import { MdOutlineDashboard } from "react-icons/md";
import { PiCoinsLight } from "react-icons/pi";
import { CiCreditCard1 } from "react-icons/ci";
import { GoGoal, GoArrowSwitch } from "react-icons/go";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const sidebarContent = {
    General: [
      {
        title: "Dashboard",
        path: "/",
        icon: <MdOutlineDashboard color="black" fontSize={15} />,
      },
      {
        title: "All Expense",
        path: "/expenses",
        icon: <GoArrowSwitch color="black" fontSize={15} />,
      },
      {
        title: "Investments",
        path: "/investments",
        icon: <PiCoinsLight color="black" fontSize={15} />,
      },
      {
        title: "Cards",
        path: "/cards",
        icon: <CiCreditCard1 color="black" fontSize={15} />,
      },
      {
        title: "Goals",
        path: "/goals",
        icon: <GoGoal color="black" fontSize={15} />,
      },
    ],
  };

  return (
    <div className="flex flex-col bg-gray-300 text-black/40 w-64 p-4 items-start">
      {Object.entries(sidebarContent).map(([key, content]) => {
        return (
          <div className="mb-6 w-full" key={key}>
            <div className="text-lg border-b border-gray-500 mb-2">{key}</div>
            <div className="flex flex-col gap-2">
              {content.map((each, idx) => {
                const { title, icon, path } = each;
                return (
                  <NavLink
                    key={idx}
                    to={path}
                    className={({ isActive }) =>
                      `flex flex-row items-center gap-2 p-2 rounded-md cursor-pointer
                      ${
                        isActive
                          ? "bg-gray-400 font-semibold"
                          : "hover:bg-gray-200"
                      }`
                    }
                  >
                    <span>{icon}</span>
                    <span className="text-sm text-black">{title}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Sidebar;
