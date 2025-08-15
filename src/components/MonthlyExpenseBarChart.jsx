import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

import { FaHandHoldingUsd } from "react-icons/fa";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const MonthlyExpenseBarChart = () => {
  const labels = ["Dec", "Feb", "Mar", "Apr", "May", "Jan"];

  const data = {
    labels,
    datasets: [
      {
        label: "Actual Expenses",
        data: [15000, 25000, 7000, 15000, 25000, 22000],
        backgroundColor: "rgba(66, 133, 244, 1)",
        borderRadius: 20,

        stack: "combined",
      },
      {
        label: "Remaining",
        data: [15000, 5000, 23000, 15000, 5000, 8000],
        backgroundColor: "rgba(66, 133, 244, 0.1)",
        borderRadius: 20,
        stack: "combined",
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: {
        stacked: true,
        grid: { display: false },
      },
      y: {
        stacked: true,
        grid: { display: false },

        ticks: {
          callback: (value) => `${value / 1000}k`,
        },
      },
    },
  };

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-md p-2 shadow-md">
      <div className="flex flex-row items-start gap-2 p-2">
        <span className="bg-red-100 border border-red-500 w-8 h-6 rounded-md p-2 flex items-center justify-center">
          <FaHandHoldingUsd className="text-red-600" fontSize={20} />
        </span>
        <span className="text-[16px] text-black font-bold">
          Monthly Expenses
        </span>
      </div>
      <Bar data={data} options={options} />
    </div>
  );
};

export default MonthlyExpenseBarChart;
