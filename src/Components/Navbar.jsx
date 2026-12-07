
import { Wallet } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-white border-b px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center gap-3">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Wallet className="text-white" size={24} />
        </div>

        <h1 className="text-xl font-bold text-gray-800">
          Expense Tracker
        </h1>
      </div>
    </nav>
  );
}

export default Navbar;
