import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const EmployeeList = () => {
  const [employees, setEmployees] = useState([]);
  const navigate = useNavigate();

  const loadEmployees = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        `${process.env.REACT_APP_BACKEND_URL}/employees`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setEmployees(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteEmp = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    const token = localStorage.getItem("token");
    await axios.delete(
      `${process.env.REACT_APP_BACKEND_URL}/employees/${id}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    loadEmployees();
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  return (
    <div className="container mt-4">
      <h2>Employees</h2>
      <button className="btn btn-success mb-3"
        onClick={() => navigate("/employees/add")}
      >
        Add Employee
      </button>

      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Picture</th><th>Name</th><th>Email</th><th>Dept</th><th>Pos</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(emp => (
            <tr key={emp._id}>
              <td>
                {emp.picture && (
                  <img src={`${process.env.REACT_APP_BACKEND_URL}/uploads/${emp.picture}`}
                    width="50" alt=""
                  />
                )}
              </td>
              <td>{emp.firstName} {emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.department}</td>
              <td>{emp.position}</td>
              <td>
                <button className="btn btn-primary me-2"
                  onClick={() => navigate(`/employees/view/${emp._id}`)}>
                  View
                </button>
                <button className="btn btn-warning me-2"
                  onClick={() => navigate(`/employees/edit/${emp._id}`)}>
                  Edit
                </button>
                <button className="btn btn-danger"
                  onClick={() => deleteEmp(emp._id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="btn btn-info mt-3"
        onClick={() => navigate("/employees/search")}
      >
        Search Employees
      </button>
    </div>
  );
};

export default EmployeeList;
