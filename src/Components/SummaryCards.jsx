
import {
  DollarSign,
  CalendarDays,
  TrendingUp,
  PieChart
} from "lucide-react";

function SummaryCards({ expenses = [] }) {
  const totalExpenses = expenses.reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  );
  const today = new Date();

  const currentMonth =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0");


  const monthlyExpenses = expenses
    .filter((item) =>
      item.date && item.date.startsWith(currentMonth)
    )
    .reduce(
      (total, item) => total + Number(item.amount || 0),
      0
    );

  const totalTransactions = expenses.length;

  const totalCategories = new Set(
    expenses.map((item) => item.category).filter(Boolean)
  ).size;

  const cards = [
    {
      title: "Total Expenses",
      value: `$${totalExpenses.toFixed(2)}`,
      icon: DollarSign
    },
    {
      title: "This Month",
      value: `$${monthlyExpenses.toFixed(2)}`,
      icon: CalendarDays
    },
    {
      title: "Total Transactions",
      value: totalTransactions,
      icon: TrendingUp
    },
    {
      title: "Categories",
      value: totalCategories,
      icon: PieChart
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

      {cards.map((card) => {

        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="rounded-2xl border border-gray-200 bg-white p-7 shadow-sm"
          >

            <div className="flex items-center justify-between">

              <h3 className="font-semibold text-gray-800">
                {card.title}
              </h3>

              <Icon size={21} className="text-gray-500" />

            </div>

            <h2 className="mt-8 text-3xl font-bold text-black">
              {card.value}
            </h2>

          </div>
        );
      })}

    </div>
  );
}

export default SummaryCards;
