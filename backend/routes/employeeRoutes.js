import express from "express";
import { upload } from "../middleware/upload.js";
import {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees
} from "../controllers/employeeController.js";
import auth from "../middleware/auth.js";

const router = express.Router();

router.get("/", auth, getEmployees);
router.get("/search", auth, searchEmployees);
router.get("/:id", auth, getEmployeeById);
router.post("/", auth, upload.single("picture"), addEmployee);
router.put("/:id", auth, upload.single("picture"), updateEmployee);
router.delete("/:id", auth, deleteEmployee);

export default router;
