import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

/* =======================================================
 🟢  STUDENT DASHBOARD FUNCTIONS
======================================================= */

// ✅ Get student dashboard (assignments, results, attendance, quizzes)
export const getStudentDashboard = async (req, res) => {
  try {
    const { studentId } = req.params;

    const student = await prisma.student.findUnique({
      where: { id: parseInt(studentId) },
      include: {
        user: true, // If linked with User model
        assignments: {
          include: { assignment: true },
        },
        results: true,
        attendance: true,
        quizzes: {
          include: { quiz: true },
        },
      },
    });

    if (!student) return res.status(404).json({ message: "Student not found" });

    res.json(student);
  } catch (error) {
    console.error("Error fetching student dashboard:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Submit assignment
export const submitAssignment = async (req, res) => {
  try {
    const { studentId, assignmentId } = req.body;

    const submission = await prisma.assignmentSubmission.create({
      data: { studentId, assignmentId, status: "SUBMITTED" },
    });

    res.status(201).json(submission);
  } catch (error) {
    console.error("Error submitting assignment:", error);
    res.status(500).json({ error: error.message });
  }
};

// ✅ Submit quiz
export const submitQuiz = async (req, res) => {
  try {
    const { quizId, studentId, obtainedMarks } = req.body;

    const quizSubmission = await prisma.quizSubmission.create({
      data: { quizId, studentId, obtainedMarks },
    });

    res.status(201).json(quizSubmission);
  } catch (error) {
    console.error("Error submitting quiz:", error);
    res.status(500).json({ error: error.message });
  }
};

/* =======================================================
 🟢  STUDENT MANAGEMENT CRUD FUNCTIONS
======================================================= */

// ✅ Get All Students
export const getStudents = async (req, res) => {
  try {
    const students = await prisma.student.findMany({
      include: {
        user: true,
        assignments: true,
        results: true,
        attendance: true,
      },
    });
    res.json(students);
  } catch (err) {
    console.error("Error fetching students:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Add New Student
export const addStudent = async (req, res) => {
  try {
    const { name, email } = req.body;
    if (!name || !email)
      return res.status(400).json({ message: "Name and email are required" });

    const newStudent = await prisma.student.create({
      data: { name, email },
    });

    res.status(201).json(newStudent);
  } catch (err) {
    console.error("Error adding student:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update Student
export const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const updatedStudent = await prisma.student.update({
      where: { id: parseInt(id) },
      data: { name, email },
    });

    res.json(updatedStudent);
  } catch (err) {
    console.error("Error updating student:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Delete Student
export const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.student.delete({ where: { id: parseInt(id) } });

    res.json({ message: "Student deleted successfully" });
  } catch (err) {
    console.error("Error deleting student:", err);
    res.status(500).json({ message: "Server error" });
  }
};
