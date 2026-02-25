import { useState } from "react";
import Navbar from "./components/Navbar";
import Employees from "./pages/Employees";
import Attendance from "./pages/Attendance";

function App() {
  const [page, setPage] = useState("employees");

  return (
    <div className="container">
      <Navbar setPage={setPage} />
      {page === "employees" && <Employees />}
      {page === "attendance" && <Attendance />}
    </div>
  );
}

export default App;
