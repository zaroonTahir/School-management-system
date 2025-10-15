import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Pages
import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import Dashboard from "./features/auth/Dashboard";
import AdminPanel from "./features/auth/AdminPanel";
import ResetPassword from "./pages/ResetPassword";
import StudentDashboard from "./features/auth/StudentDashboard";
import TeacherDashboard from "./features/auth/TeacherDashboard";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/admin" element={<AdminPanel />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/student" element={<StudentDashboard />} />
      <Route path="/teacher" element={<TeacherDashboard />} />
    </Routes>
  );
}

export default App;
