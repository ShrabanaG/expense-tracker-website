import { useState, useEffect } from "react";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

import { FaTag } from "react-icons/fa";

ChartJS.register(ArcElement, Tooltip, Legend);

const CategoryDonutChart = () => {
  const [chartData, setChartData] = useState({
    labels: [],
    datasets: [],
  });
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const storedCategories =
      JSON.parse(localStorage.getItem("categories")) || [];
    console.log(storedCategories);

    if (!storedCategories.length) return;

    const colors = [
      "#3B82F6",
      "#10B981",
      "#A855F7",
      "#F59E0B",
      "#F97316",
      "#06B6D4",
    ];

    setCategories(
      storedCategories.map((each, index) => ({
        ...each,
        color: colors[index],
      }))
    );

    setChartData({
      labels: storedCategories.map((each) => each.title),
      datasets: [
        {
          data: storedCategories.map((each) => each.amount),
          backgroundColor: colors,
          borderWidth: 0,
          borderRadius: 20,
          spacing: 5,
        },
      ],
    });
  }, []);

  const options = {
    cutout: "70%",
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (context) => {
            return `₹${context.raw.toLocaleString("en-IN")}`;
          },
        },
      },
    },
  };

  if (!chartData) {
    return <p className="text-center text-gray-500">No data available</p>;
  }

  return (
    <div className="w-full max-w-lg mx-auto bg-white rounded-md p-2 shadow-md">
      <div className="flex flex-row items-start gap-2 p-2">
        <span className="bg-green-100 border border-green-500 w-8 h-6 rounded-md p-2 flex items-center justify-center">
          <FaTag className="text-green-600" fontSize={20} />
        </span>
        <span className="text-[16px] text-black font-bold">All Categories</span>
      </div>
      <div className="flex flex-row gap-2">
        <div className="w-56">
          <Doughnut data={chartData} options={options} />
        </div>
        <div className="space-y-3">
          {categories &&
            categories.map((cat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-8"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: cat.color }}
                  ></span>
                  <span className="text-gray-700 font-medium">{cat.title}</span>
                </div>
                <span className="text-gray-900 font-semibold">
                  ₹{cat.amount.toLocaleString("en-IN")}
                </span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryDonutChart;
