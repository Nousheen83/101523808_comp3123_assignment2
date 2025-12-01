import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const EditEmployee = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    firstName: "",
    lastName: "",
    email: "",
    department: "",
    position: "",
  });

  const [picture, setPicture] = useState(null);

  useEffect(() => {
    const loadEmployee = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          `${process.env.REACT_APP_BACKEND_URL}/employees/${id}`,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setEmployee(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    loadEmployee();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("firstName", employee.firstName);
      formData.append("lastName", employee.lastName);
      formData.append("email", employee.email);
      formData.append("department", employee.department);
      formData.append("position", employee.position);

      if (picture) formData.append("picture", picture);

      await axios.put(
        `${process.env.REACT_APP_BACKEND_URL}/employees/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      navigate(`/employees/view/${id}`);
    } catch (err) {
      console.error("Update failed:", err);
      alert("Error updating employee.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Edit Employee</h2>

      <form onSubmit={handleSubmit}>
        <div className="row mt-3">
          <div className="col-md-6">
            <label>First Name</label>
            <input
              className="form-control"
              value={employee.firstName}
              onChange={(e) => setEmployee({ ...employee, firstName: e.target.value })}
              required
            />
          </div>

          <div className="col-md-6">
            <label>Last Name</label>
            <input
              className="form-control"
              value={employee.lastName}
              onChange={(e) => setEmployee({ ...employee, lastName: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="row mt-3">
          <div className="col-md-6">
            <label>Email</label>
            <input
              className="form-control"
              value={employee.email}
              onChange={(e) => setEmployee({ ...employee, email: e.target.value })}
              required
            />
          </div>

          <div className="col-md-6">
            <label>Department</label>
            <input
              className="form-control"
              value={employee.department}
              onChange={(e) => setEmployee({ ...employee, department: e.target.value })}
            />
          </div>
        </div>

        <div className="mt-3">
          <label>Position</label>
          <input
            className="form-control"
            value={employee.position}
            onChange={(e) => setEmployee({ ...employee, position: e.target.value })}
          />
        </div>

        <div className="mt-3">
          <label>Upload New Profile Picture</label>
          <input
            type="file"
            accept="image/*"
            className="form-control"
            onChange={(e) => setPicture(e.target.files[0])}
          />
        </div>

        <button className="btn btn-success mt-4" type="submit">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditEmployee;
