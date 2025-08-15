import { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Home from "./pages/home/Home";
import Expenses from "./pages/expenses/Expenses";

function App() {
  useEffect(() => {
    localStorage.setItem("totalSavings", 450000);
    const categories = [
      {
        title: "Food",
        amount: 6156,
      },
      {
        title: "Travel",
        amount: 3670,
      },
      {
        title: "Shopping",
        amount: 7234,
      },
      {
        title: "Miscellaneous",
        amount: 3000,
      },
      {
        title: "Bill & Subscription",
        amount: 2163,
      },
      {
        title: "Investment",
        amount: 5000,
      },
    ];
    localStorage.setItem("categories", JSON.stringify(categories));
    localStorage.setItem("monthlyExpense", 45000);
    localStorage.setItem("goalPurchaseAmount", 70000);
  }, []);
  return (
    <Router>
      <div className="flex">
        <Sidebar />
        <div className="flex-1 bg-gray-100">
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/expenses" element={<Expenses />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
