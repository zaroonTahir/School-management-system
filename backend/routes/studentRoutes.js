import express from "express";
import {
  getStudentDashboard,
  submitAssignment,
  submitQuiz,
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "../controllers/studentController.js";

const router = express.Router();

// Dashboard routes
router.get("/dashboard/:studentId", getStudentDashboard);
router.post("/assignment/submit", submitAssignment);
router.post("/quiz/submit", submitQuiz);

// Student management routes
router.get("/", getStudents);
router.post("/", addStudent);
router.put("/:id", updateStudent);
router.delete("/:id", deleteStudent);

export default router;
