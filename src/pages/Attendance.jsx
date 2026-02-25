import { useEffect, useState } from "react";
import API from "../services/api";
import Loader from "../components/Loader";

const Attendance = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==============================
  // Fetch Employees
  // ==============================
  const fetchEmployees = async () => {
    try {
      const res = await API.get("/employees");
      setEmployees(res.data.data);
    } catch {
      setError("Failed to load employees");
    }
  };

  // ==============================
  // Fetch Attendance
  // ==============================
  const fetchAttendance = async (id) => {
    if (!id) {
      setRecords([]);
      return;
    }

    try {
      setLoading(true);
      const res = await API.get(`/attendance/${id}`);
      setRecords(res.data.data);
    } catch {
      setError("Failed to load attendance records");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // ==============================
  // Handle Submit
  // ==============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedEmployee || !date) {
      setError("Please select employee and date");
      return;
    }

    try {
      await API.post("/attendance", {
        employeeId: selectedEmployee,
        date,
        status,
      });

      setSuccess("Attendance marked successfully");
      setError("");

      // Refresh attendance list
      fetchAttendance(selectedEmployee);

      // Clear only date (better UX)
      setDate("");

      setTimeout(() => {
        setSuccess("");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Error marking attendance");
      setSuccess("");

      // 🔥 Refresh list so user sees existing record
      fetchAttendance(selectedEmployee);
    }
  };

  return (
    <div>
      <h2 className="page-title">Attendance</h2>

      {/* ============================== */}
      {/* Attendance Form */}
      {/* ============================== */}
      <form onSubmit={handleSubmit} className="form-grid">
        <select
          value={selectedEmployee}
          onChange={(e) => {
            const value = e.target.value;
            setSelectedEmployee(value);
            setError("");
            setSuccess("");
            fetchAttendance(value);
          }}
        >
          <option value="">Select Employee</option>
          {employees.map((emp) => (
            <option key={emp._id} value={emp._id}>
              {emp.fullName}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>

        <button type="submit" className="primary-btn">
          Mark Attendance
        </button>
      </form>

      {/* ============================== */}
      {/* UI States */}
      {/* ============================== */}

      {loading && <Loader />}

      {error && <p className="error-text">{error}</p>}
      {success && <p className="success-text">{success}</p>}

      {!loading && records.length === 0 && selectedEmployee && !error && (
        <p>No attendance records found.</p>
      )}

      {/* ============================== */}
      {/* Attendance Records */}
      {/* ============================== */}
      <div className="card-grid">
        {records.map((rec) => (
          <div key={rec._id} className="card">
            <p>Date: {new Date(rec.date).toLocaleDateString()}</p>
            <p>Status: {rec.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Attendance;
