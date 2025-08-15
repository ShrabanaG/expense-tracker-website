import ExpenseCards from "../../components/ExpenseCards";
import MonthlyExpenseBarChart from "../../components/MonthlyExpenseBarChart";
import CategoryDonutChart from "../../components/CategoryDonutChart";

const Home = () => {
  return (
    <>
      <ExpenseCards />
      <div className="grid grid-cols-2 gap-2 p-4">
        <MonthlyExpenseBarChart />
        <CategoryDonutChart />
      </div>
    </>
  );
};

export default Home;
