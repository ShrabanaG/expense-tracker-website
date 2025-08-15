import GoalDonutChart from "./GoalDonutChart";

import { MdOutlineAccountBalanceWallet } from "react-icons/md";
import { FaHandHoldingUsd } from "react-icons/fa";
import { BsGraphUpArrow, BsGraphDownArrow } from "react-icons/bs";
import { GoGoal } from "react-icons/go";

const colorPresets = {
  blue: {
    border: "border-blue-500",
    text: "text-blue-400",
  },
  red: {
    border: "border-red-500",
    text: "text-red-400",
    bg: "bg-red-100",
  },
  green: {
    border: "border-green-400",
    text: "text-green-500",
    bg: "bg-green-100",
  },
};

const ExpenseCards = () => {
  const totalBalance = localStorage.getItem("totalSavings");
  const totalExpense = localStorage.getItem("monthlyExpense");

  const expenseCardsContent = [
    {
      bgColor: "bg-gradient-to-t from-blue-300 to-gray-100",
      title: "Account Balance",
      icon: MdOutlineAccountBalanceWallet,
      iconColors: colorPresets.blue,
      subText: "6% more than last month",
      subTextIcon: BsGraphUpArrow,
      subTextColors: {
        ...colorPresets.green,
      },
      value: totalBalance,
    },
    {
      bgColor: "bg-gradient-to-t from-red-300 to-gray-100",
      title: "My Expense",
      icon: FaHandHoldingUsd,
      iconColors: colorPresets.red,
      subText: "6% less than last month",
      subTextIcon: BsGraphDownArrow,
      subTextColors: {
        ...colorPresets.red,
      },
      value: totalExpense,
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-4 p-6">
      {expenseCardsContent.map((each, idx) => (
        <div
          key={idx}
          className={`p-3 rounded-md flex flex-col space-y-3 ${each.bgColor}`}
        >
          {/* Title + Icon */}
          <div className="flex flex-row gap-2 items-start">
            <span
              className={`${each.iconColors.border} w-5 h-5 rounded-sm flex items-center justify-center`}
            >
              <each.icon className={`text-[16px] ${each.iconColors.text}`} />
            </span>
            <span className="text-black text-sm">{each.title}</span>
          </div>

          {/* Main Value */}
          <div className="text-2xl text-black">
            {each.value && JSON.parse(each.value).toLocaleString("en-IN")}
          </div>

          {/* Sub Text */}
          {each.subText && (
            <div className="flex flex-row gap-2 items-center">
              <span
                className={`${each.subTextColors.bg} ${each.subTextColors.border} w-6 h-6 rounded-sm flex items-center justify-center p-1`}
              >
                <each.subTextIcon
                  className={`text-sm ${each.subTextColors.bg}`}
                />
              </span>
              <span className={`${each.subTextColors.text} text-sm`}>
                {each.subText}
              </span>
            </div>
          )}
        </div>
      ))}
      <div className="bg-gradient-to-t from-yellow-200 to-gray-100 flex flex-col rounded-md p-3 space-y-3">
        <div className="flex flex-row gap-2">
          <span className="bg-yellow-100 border border-yellow-400 p-1 w-6 h-6 flex rounded-sm items-center justify-center">
            <GoGoal className="text-yellow-500" fontSize={15} />
          </span>
          <span className="text-sm text-black">Goal</span>
        </div>
        <div className="flex flex-row items-start justify-between">
          <GoalDonutChart />
          <div>
            <p className="font-semibold text-gray-900">Apple iPhone 17 Pro</p>
            <p className="text-xs text-gray-600">Required: ₹145,000</p>
            <p className="text-xs text-gray-600">Collect: ₹75,000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseCards;
