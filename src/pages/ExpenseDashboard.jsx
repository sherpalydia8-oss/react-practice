
import { useState, useEffect } from "react";
import SummaryCards from "../Components/SummaryCards";
import Expenses from "../Components/Expenses";

function ExpenseDashboard() {

  const [expenses, setExpenses] = useState([]);
  useEffect(() => {
    fetch("http://localhost:8000/expense/getAll")
      .then((response) => response.json())
      .then((data) => {
        setExpenses(data.data);
      })
      .catch((error) => {
        console.log("Error fetching expenses:", error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="border-b bg-white px-6 py-5 sm:px-10">
        <div className="mx-auto flex max-w-7xl items-center">
          <h1 className="text-2xl font-bold text-slate-900">
            ExpenseTracker
          </h1>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">
          Dashboard
        </h2>

        <SummaryCards expenses={expenses} />
        <Expenses
          expenses={expenses}
          setExpenses={setExpenses}
        />
      </main>

    </div>
  );
}

export default ExpenseDashboard;
