import { useEffect, useState } from "react";
import API from "../services/api";
import Loader from "../components/Loader";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    employeeId: "",
    fullName: "",
    email: "",
    department: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // ==============================
  // Fetch Employees
  // ==============================
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await API.get("/employees");
      setEmployees(res.data.data);
      setError("");
    } catch {
      setError("Failed to fetch employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // ==============================
  // Handle Input Change
  // ==============================
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  // ==============================
  // Handle Submit
  // ==============================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.employeeId || !form.fullName || !form.email || !form.department) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await API.post("/employees", form);

      setSuccess("Employee added successfully");
      setError("");

      // Reset form
      setForm({
        employeeId: "",
        fullName: "",
        email: "",
        department: "",
      });

      fetchEmployees();

      setTimeout(() => {
        setSuccess("");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to add employee");
      setSuccess("");
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // Handle Delete
  // ==============================
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?",
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);
      await API.delete(`/employees/${id}`);
      setSuccess("Employee deleted successfully");
      setError("");
      fetchEmployees();

      setTimeout(() => {
        setSuccess("");
      }, 2000);
    } catch {
      setError("Failed to delete employee");
      setSuccess("");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="page-title">Employees</h2>

      {/* ============================== */}
      {/* Employee Form */}
      {/* ============================== */}
      <form onSubmit={handleSubmit} className="form-grid">
        <input
          name="employeeId"
          placeholder="Employee ID"
          value={form.employeeId}
          onChange={handleChange}
          required
        />

        <input
          name="fullName"
          placeholder="Full Name"
          value={form.fullName}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />

        <button type="submit" className="primary-btn">
          Add Employee
        </button>
      </form>

      {/* ============================== */}
      {/* UI States */}
      {/* ============================== */}
      {loading && <Loader />}
      {error && <p className="error-text">{error}</p>}
      {success && <p className="success-text">{success}</p>}

      {!loading && employees.length === 0 && <p>No employees found.</p>}

      {/* ============================== */}
      {/* Employee Cards */}
      {/* ============================== */}
      <div className="card-grid">
        {employees.map((emp) => (
          <div key={emp._id} className="card">
            <h4>{emp.fullName}</h4>
            <p>ID: {emp.employeeId}</p>
            <p>Email: {emp.email}</p>
            <p>Department: {emp.department}</p>

            <button
              onClick={() => handleDelete(emp._id)}
              className="delete-btn"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Employees;
