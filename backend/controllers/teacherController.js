import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

/* ============================================================
   🧑‍🏫 TEACHER MANAGEMENT (CRUD)
   ============================================================ */

// 🟢 Get All Teachers
export const getTeachers = async (req, res) => {
  try {
    const teachers = await prisma.teacher.findMany({
      include: { user: true, assignments: true, results: true, attendance: true, quizzes: true },
    });
    res.json(teachers);
  } catch (err) {
    console.error("Error fetching teachers:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🟢 Add New Teacher
export const addTeacher = async (req, res) => {
  try {
    const { name, subject, userId } = req.body;

    if (!name || !subject || !userId)
      return res.status(400).json({ message: "Name, subject, and userId required" });

    const newTeacher = await prisma.teacher.create({
      data: { name, subject, userId },
    });

    res.status(201).json(newTeacher);
  } catch (err) {
    console.error("Error adding teacher:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🟢 Update Teacher
export const updateTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, subject } = req.body;

    const updatedTeacher = await prisma.teacher.update({
      where: { id: parseInt(id) },
      data: { name, subject },
    });

    res.json(updatedTeacher);
  } catch (err) {
    console.error("Error updating teacher:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// 🟢 Delete Teacher
export const deleteTeacher = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.teacher.delete({ where: { id: parseInt(id) } });
    res.json({ message: "Teacher deleted successfully" });
  } catch (err) {
    console.error("Error deleting teacher:", err);
    res.status(500).json({ message: "Server error" });
  }
};

/* ============================================================
   🧑‍🏫 TEACHER ACTIONS (Assignments, Results, Attendance, Quizzes)
   ============================================================ */

// ✅ Get all students (for teacher view)
export const getAllStudents = async (req, res) => {
  try {
    const students = await prisma.student.findMany({
      include: { user: true },
    });
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Create Assignment
export const createAssignment = async (req, res) => {
  try {
    const { title, description, dueDate, className, teacherId } = req.body;

    const assignment = await prisma.assignment.create({
      data: { title, description, dueDate: new Date(dueDate), className, teacherId },
    });

    res.status(201).json(assignment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Add Attendance
export const markAttendance = async (req, res) => {
  try {
    const { studentId, teacherId, status, date } = req.body;

    const attendance = await prisma.attendance.create({
      data: {
        studentId,
        teacherId,
        status,
        date: new Date(date),
      },
    });

    res.status(201).json(attendance);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Add Result
export const addResult = async (req, res) => {
  try {
    const { studentId, teacherId, subject, marks, totalMarks } = req.body;

    const result = await prisma.result.create({
      data: { studentId, teacherId, subject, marks, totalMarks },
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ✅ Create Quiz
export const createQuiz = async (req, res) => {
  try {
    const { title, description, date, totalMarks, teacherId } = req.body;

    const quiz = await prisma.quiz.create({
      data: {
        title,
        description,
        date: new Date(date),
        totalMarks,
        teacherId,
      },
    });

    res.status(201).json(quiz);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
