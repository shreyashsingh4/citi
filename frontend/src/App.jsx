import { useEffect, useState } from "react";
import "./App.css";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const COLORS = ["#0088FE", "#FF8042", "#00C49F", "#FFBB28"];

function App() {
  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState("login");

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [rating, setRating] = useState("");

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = () => {
    fetch("http://localhost:3001/api/employee-service")
      .then((res) => res.json())
      .then((data) => setEmployees(data));
  };

  const addEmployee = () => {
    fetch("http://localhost:3001/api/employee-service", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, role, rating }),
    }).then(() => {
      fetchEmployees();
      setName("");
      setRole("");
      setRating("");
    });
  };

  // ✅ DELETE FUNCTION ADDED
  const deleteEmployee = (id) => {
    fetch(`http://localhost:3001/api/employee-service/${id}`, {
      method: "DELETE",
    }).then(() => fetchEmployees());
  };

  const total = employees.length;
  const avg =
    total > 0
      ? (
          employees.reduce((sum, e) => sum + e.rating, 0) / total
        ).toFixed(2)
      : 0;

  const roleData = Object.values(
    employees.reduce((acc, e) => {
      acc[e.role] = acc[e.role] || { name: e.role, value: 0 };
      acc[e.role].value++;
      return acc;
    }, {})
  );

  if (page === "login") {
    return (
      <div className="login-wrapper">
        <div className="login-box">
          <h1 className="title white-text">ACME Inc</h1>
          <p className="subtitle">Employee Management Platform</p>

          <input placeholder="Enter Email" className="input" />
          <input
            type="password"
            placeholder="Enter Password"
            className="input"
          />

          <select className="input">
            <option>Employee</option>
            <option>HR</option>
            <option>Manager</option>
          </select>

          <button onClick={() => setPage("dashboard")} className="btn">
            Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="sidebar">
        <h3>ACME</h3>

        <p onClick={() => setPage("dashboard")}>Dashboard</p>
        <p onClick={() => setPage("employees")}>Employees</p>
        <p onClick={() => setPage("analytics")}>Analytics</p>

        <hr />

        <p onClick={() => setPage("profile")}>Profile</p>
        <p onClick={() => setPage("attendance")}>Attendance</p>
        <p onClick={() => setPage("leave")}>Leave Management</p>
        <p onClick={() => setPage("performance")}>Performance Reviews</p>

        <hr />

        <p onClick={() => setPage("training")}>Training</p>
        <p onClick={() => setPage("skills")}>Skills</p>
        <p onClick={() => setPage("projects")}>Projects</p>

        <hr />

        <p onClick={() => setPage("settings")}>Settings</p>
      </div>

      <div className="content">
        <h1 className="main-title">Employee Management Platform</h1>

        {/* DASHBOARD */}
        {page === "dashboard" && (
          <>
            <h2>Dashboard Overview</h2>
            <p>Total: {total}</p>
            <p>Avg Rating: {avg}</p>

            <div className="charts">
              <BarChart width={450} height={300} data={employees}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="rating" fill="#0088FE" />
              </BarChart>

              <PieChart width={320} height={300}>
                <Pie data={employees} dataKey="rating" nameKey="name" outerRadius={100} label>
                  {employees.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </div>
          </>
        )}

        {/* EMPLOYEES */}
        {page === "employees" && (
          <>
            <h2>Add Employee</h2>

            <div className="form">
              <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
              <input placeholder="Role" value={role} onChange={(e) => setRole(e.target.value)} />
              <input placeholder="Rating" value={rating} onChange={(e) => setRating(e.target.value)} />
              <button onClick={addEmployee}>ADD</button>
            </div>

            <h3>Employee Table</h3>
            <table className="table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Rating</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((e, i) => (
                  <tr key={i}>
                    <td>{e.name}</td>
                    <td>{e.role}</td>
                    <td>{e.rating}</td>
                    <td>
                      <button onClick={() => deleteEmployee(e._id)}>
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {/* ANALYTICS */}
        {page === "analytics" && (
          <>
            <h2>Analytics</h2>

            <div className="charts">
              <BarChart width={450} height={300} data={employees}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="rating" fill="#FF8042" />
              </BarChart>

              <PieChart width={320} height={300}>
                <Pie data={roleData} dataKey="value" nameKey="name" outerRadius={100} label>
                  {roleData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </div>
          </>
        )}

        {/* REST OF YOUR ORIGINAL SECTIONS UNTOUCHED */}
        {page === "profile" && (
          <>
            <h2>Profile</h2>
            <p>Name: Shreyash</p>
            <p>Email: shreyash@gmail.com</p>
            <p>Role: Engineer</p>
          </>
        )}

        {page === "attendance" && (
          <>
            <h2>Attendance</h2>
            <table className="table">
              <tbody>
                <tr><td>Today</td><td>Present</td></tr>
                <tr><td>This Month</td><td>22/25 Days</td></tr>
              </tbody>
            </table>
          </>
        )}

        {page === "leave" && (
          <>
            <h2>Leave Management</h2>
            <p>Available Leaves: 8</p>
            <button>Apply Leave</button>
          </>
        )}

        {page === "performance" && (
          <>
            <h2>Performance Reviews</h2>
            <table className="table">
              <tbody>
                {employees.map((e, i) => (
                  <tr key={i}>
                    <td>{e.name}</td>
                    <td>{e.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        )}

        {page === "training" && (
          <>
            <h2>Training Programs</h2>
            <ul>
              <li>React Advanced</li>
              <li>Leadership</li>
            </ul>
          </>
        )}

        {page === "skills" && (
          <>
            <h2>Skills</h2>
            <p>JavaScript, Python, MongoDB</p>
          </>
        )}

        {page === "projects" && (
          <>
            <h2>Projects</h2>
            <p>Employee Portal Revamp</p>
          </>
        )}

        {page === "settings" && (
          <>
            <h2>Settings</h2>
            <select className="input" onChange={(e) => document.body.className = e.target.value}>
              <option value="">Default</option>
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </>
        )}
      </div>
    </div>
  );
}

export default App;