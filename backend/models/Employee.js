import mongoose from "mongoose";

const EmployeeSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  department: { type: String },
  position: { type: String },
  picture: { type: String },   // stored filename
});

export default mongoose.model("Employee", EmployeeSchema);
