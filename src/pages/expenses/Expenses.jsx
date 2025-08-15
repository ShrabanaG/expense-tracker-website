import { useState, useEffect } from "react";
import { FaWallet, FaPlus } from "react-icons/fa";

const Expenses = () => {
  const [totalExpenses, setTotalExpenses] = useState(0);
  const [allCategories, setAllCategories] = useState([]);
  const [isAddExpenseDialogueOpen, setIsAddExpenseDialogueOpen] =
    useState(false);

  const [selectedCategory, setSelectedCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const storedExpense = Number(localStorage.getItem("monthlyExpense")) || 0;
    setTotalExpenses(storedExpense);

    const storedCategory = JSON.parse(localStorage.getItem("categories")) || [];
    setAllCategories(storedCategory);
  }, []);

  const handleSaveExpense = () => {
    if (!selectedCategory || !amount) {
      alert("Please fill in all fields");
      return;
    }

    const newTotal = totalExpenses + Number(amount);
    setTotalExpenses(newTotal);
    localStorage.setItem("monthlyExpense", newTotal);

    const updatedCategories = allCategories.map((cat) =>
      cat.title === selectedCategory
        ? { ...cat, amount: cat.amount + Number(amount) }
        : cat
    );

    setAllCategories(updatedCategories);
    localStorage.setItem("categories", JSON.stringify(updatedCategories));

    setSelectedCategory("");
    setAmount("");
    setNote("");
    setIsAddExpenseDialogueOpen(false);
  };

  return (
    <>
      <div className="flex items-end justify-end p-6">
        <button
          onClick={() => setIsAddExpenseDialogueOpen(true)}
          className="flex flex-row items-center justify-center gap-2 bg-green-100 border border-green-500 p-2 rounded-md cursor-pointer"
        >
          <FaPlus className="text-green-600 text-lg" />
          <span>Add Expenses</span>
        </button>
      </div>

      <div className="max-w-5xl mx-auto p-4">
        <div className="bg-white p-5 rounded-xl shadow-md flex flex-col gap-3 hover:shadow-lg transition-all duration-200">
          <div className="flex items-center gap-3">
            <div className="bg-red-100 p-3 rounded-full">
              <FaWallet className="text-red-500 text-xl" />
            </div>
            <div>
              <h2 className="text-gray-600 text-sm font-medium">
                My Total Expense
              </h2>
              <p className="text-2xl font-bold text-gray-900">
                ₹{totalExpenses.toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          {allCategories.length > 0 && (
            <div className="mt-3">
              <h3 className="text-gray-700 font-semibold mb-2">By Category</h3>
              <ul className="space-y-1">
                {allCategories.map((cat, index) => (
                  <li
                    key={index}
                    className="flex justify-between items-center text-gray-600 text-sm border-b last:border-b-0 pb-1"
                  >
                    <span>{cat.title}</span>
                    <span className="font-medium">
                      ₹{cat.amount.toLocaleString("en-IN")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {isAddExpenseDialogueOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
          <div className="bg-white p-6 rounded-lg w-96 shadow-lg">
            <h2 className="text-lg font-semibold mb-4">Add New Expense</h2>

            <label className="block mb-2 text-sm font-medium">Category</label>
            <select
              className="w-full border rounded p-2 mb-4"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="">Select Category</option>
              {allCategories.map((cat, index) => (
                <option key={index} value={cat.title}>
                  {cat.title}
                </option>
              ))}
            </select>

            {/* Amount Input */}
            <label className="block mb-2 text-sm font-medium">Amount</label>
            <input
              type="number"
              className="w-full border rounded p-2 mb-4"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <label className="block mb-2 text-sm font-medium">Note</label>
            <input
              type="text"
              className="w-full border rounded p-2 mb-4"
              placeholder="Enter note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <button
                className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 cursor-pointer"
                onClick={() => setIsAddExpenseDialogueOpen(false)}
              >
                Cancel
              </button>
              <button
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 cursor-pointer"
                onClick={handleSaveExpense}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Expenses;
