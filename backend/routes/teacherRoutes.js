import express from "express";
import {
  getTeachers,
  addTeacher,
  updateTeacher,
  deleteTeacher,
  getAllStudents,
  createAssignment,
  markAttendance,
  addResult,
  createQuiz,
} from "../controllers/teacherController.js";

const router = express.Router();

// 👨‍🏫 Teacher Management
router.get("/", getTeachers);
router.post("/", addTeacher);
router.put("/:id", updateTeacher);
router.delete("/:id", deleteTeacher);

// 📘 Teacher Actions
router.get("/students", getAllStudents);
router.post("/assignments", createAssignment);
router.post("/attendance", markAttendance);
router.post("/results", addResult);
router.post("/quizzes", createQuiz);

export default router;
