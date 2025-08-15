import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip);

const totalAmount = 175000;
const savingsAmount = JSON.parse(localStorage.getItem("goalPurchaseAmount"));
const data = {
  labels: ["Current", "Required"],
  datasets: [
    {
      data: [totalAmount, totalAmount - savingsAmount],
      backgroundColor: ["#FACC15", "#E5E7EB"],
      borderWidth: 0,
    },
  ],
};

const options = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: "80%",
  plugins: {
    legend: { display: false },
    tooltip: { enabled: false },
  },
};

const GoalDonutChart = () => {
  return (
    <div className="w-20 h-20">
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default GoalDonutChart;
