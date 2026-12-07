import { Routes, Route, Navigate } from "react-router-dom";

import Movies from "./Components/Movies";
import InstaNavbar from "./Components/Instanavbar";
import ExpenseDashboard from "./pages/ExpenseDashboard";
import Todo from "./Components/Todo";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/expenses" />} />
      <Route path="/movies" element={<Movies />} />
      <Route path="/instagram" element={<InstaNavbar />} />
      <Route path="/expenses" element={<ExpenseDashboard />} />
      <Route path="/Todo" element={<Todo />} />
    </Routes>
  );
}

export default App;