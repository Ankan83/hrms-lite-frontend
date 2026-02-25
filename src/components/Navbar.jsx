const Navbar = ({ setPage, currentPage }) => {
  return (
    <div className="navbar">
      <h2 className="navbar-title">HRMS Lite</h2>

      <div className="navbar-links">
        <button
          className={currentPage === "employees" ? "nav-btn active" : "nav-btn"}
          onClick={() => setPage("employees")}
        >
          Employees
        </button>

        <button
          className={
            currentPage === "attendance" ? "nav-btn active" : "nav-btn"
          }
          onClick={() => setPage("attendance")}
        >
          Attendance
        </button>
      </div>
    </div>
  );
};

export default Navbar;
