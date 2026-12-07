
import { useState } from "react";
import { X } from "lucide-react";

function AddExpense({ onAddExpense, onCancel, editExpense }) {

  const [title, setTitle] = useState(editExpense?.title || "");
  const [amount, setAmount] = useState(editExpense?.amount || "");
  const [category, setCategory] = useState(editExpense?.category || "");
  const [date, setDate] = useState(editExpense?.date || "");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !amount || !category || !date) {
      alert("Please fill all fields");
      return;
    }

    const expenseData = {
      id: editExpense ? editExpense.id : Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      date
    };

    onAddExpense(expenseData);
  };

  return (

    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

      <div className="w-full max-w-lg rounded-2xl bg-white p-7 shadow-2xl">

        <div className="mb-6 flex items-center justify-between">

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              {editExpense ? "Edit Expense" : "Add New Expense"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Enter your expense details below.
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={22} />
          </button>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Amount ($)
            </label>

            <input
              type="number"
              min="0.01"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-slate-800"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Description
            </label>

            <input
              type="text"
              placeholder="Enter expense description..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-slate-800"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-slate-800"
            >
              <option value="">Select Category</option>
              <option value="Food & Dining">Food & Dining</option>
              <option value="Personal Care">Personal Care</option>
              <option value="Travel">Travel</option>
              <option value="Shopping">Shopping</option>
              <option value="Education">Education</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Date
            </label>

            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-xl border border-gray-200 p-3 outline-none focus:border-slate-800"
            />
          </div>

          <div className="flex gap-3 pt-3">

            <button
              type="submit"
              className="flex-1 rounded-xl bg-slate-950 px-5 py-3 font-semibold text-white hover:bg-slate-800"
            >
              {editExpense ? "Update Expense" : "Add Expense"}
            </button>

            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-gray-300 px-5 py-3 font-semibold text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default AddExpense;
