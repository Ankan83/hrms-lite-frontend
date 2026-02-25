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

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/employees");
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

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
    setSuccess("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.employeeId || !form.fullName || !form.email || !form.department) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await API.post("/api/employees", form);

      setSuccess("Employee added successfully");
      setError("");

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

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?",
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);

      await API.delete(`/api/employees/${id}`);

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

      {loading && <Loader />}
      {error && <p className="error-text">{error}</p>}
      {success && <p className="success-text">{success}</p>}

      {!loading && employees.length === 0 && <p>No employees found.</p>}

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
