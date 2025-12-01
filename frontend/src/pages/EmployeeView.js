import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EmployeeView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `${process.env.REACT_APP_BACKEND_URL}/employees/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        );
        setEmployee(res.data);
      } catch (err) {
        console.error("Error fetching employee:", err);
      }
    };

    fetchEmployee();
  }, [id]);

  if (!employee) return <h3>Loading...</h3>;

  return (
    <div className="container mt-4">
      <h2>Employee Details</h2>
      <div className="card p-3 mt-3">
        {employee.picture && (
          <img
            src={`${process.env.REACT_APP_BACKEND_URL}/${employee.picture}`}
            alt="Employee"
            width="150"
            className="rounded mb-3"
          />
        )}

        <p><strong>Name:</strong> {employee.firstName} {employee.lastName}</p>
        <p><strong>Email:</strong> {employee.email}</p>
        <p><strong>Department:</strong> {employee.department}</p>
        <p><strong>Position:</strong> {employee.position}</p>

        <button
          className="btn btn-primary mt-3"
          onClick={() => navigate(`/employees/edit/${employee._id}`)}
        >
          Edit Employee
        </button>

        <button
          className="btn btn-secondary mt-3 ms-3"
          onClick={() => navigate("/employees")}
        >
          Back to List
        </button>
      </div>
    </div>
  );
};

export default EmployeeView;
