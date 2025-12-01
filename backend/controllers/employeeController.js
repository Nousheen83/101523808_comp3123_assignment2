import Employee from "../models/Employee.js";

export const addEmployee = async (req, res) => {
  try {
    const data = req.body;

    if (req.file) {
      data.picture = req.file.filename;
    }

    const emp = await Employee.create(data);
    res.json(emp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getEmployees = async (req, res) => {
  const emps = await Employee.find();
  res.json(emps);
};

export const getEmployeeById = async (req, res) => {
  const emp = await Employee.findById(req.params.id);
  res.json(emp);
};

export const updateEmployee = async (req, res) => {
  try {
    const data = req.body;
    if (req.file) data.picture = req.file.filename;

    const emp = await Employee.findByIdAndUpdate(
      req.params.id,
      data,
      { new: true }
    );

    res.json(emp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteEmployee = async (req, res) => {
  await Employee.findByIdAndDelete(req.params.id);
  res.json({ message: "Employee deleted" });
};

export const searchEmployees = async (req, res) => {
  const { department, position } = req.query;

  const query = {};
  if (department) query.department = department;
  if (position) query.position = position;

  const results = await Employee.find(query);
  res.json(results);
};
