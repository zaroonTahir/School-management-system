import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Home,
  Users,
  ClipboardList,
  CheckSquare,
  Bell,
  BookOpen,
  PlusCircle,
  X,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:4000/api";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [teacher, setTeacher] = useState({});
  const [students, setStudents] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [quizzes, setQuizzes] = useState([]);

  // Modals
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [showAttendanceModal, setShowAttendanceModal] = useState(false);

  const [formData, setFormData] = useState({ title: "", date: "", details: "" });

  // Theme toggle
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Fetch data
  useEffect(() => {
    fetchTeacherData();
    fetchStudents();
    fetchAssignments();
    fetchAttendance();
    fetchNotifications();
    fetchQuizzes();
  }, []);

  const fetchTeacherData = async () => {
    try {
      const res = await axios.get(`${API_URL}/teachers/me`);
      setTeacher(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${API_URL}/teachers/students`);
      setStudents(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAssignments = async () => {
    try {
      const res = await axios.get(`${API_URL}/teachers/assignments`);
      setAssignments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(`${API_URL}/teachers/attendance`);
      setAttendance(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`${API_URL}/teachers/notifications`);
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchQuizzes = async () => {
    try {
      const res = await axios.get(`${API_URL}/teachers/quizzes`);
      setQuizzes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // =======================
  // FORM SUBMISSION HANDLERS
  // =======================
  const handleAddAssignment = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/teachers/assignments`, formData);
      setShowAssignmentModal(false);
      fetchAssignments();
      alert("✅ Assignment added successfully!");
    } catch {
      alert("❌ Failed to add assignment.");
    }
  };

  const handleAddQuiz = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/teachers/quizzes`, formData);
      setShowQuizModal(false);
      fetchQuizzes();
      alert("✅ Quiz added successfully!");
    } catch {
      alert("❌ Failed to add quiz.");
    }
  };

  const handleAddAttendance = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/teachers/attendance`, formData);
      setShowAttendanceModal(false);
      fetchAttendance();
      alert("✅ Attendance marked successfully!");
    } catch {
      alert("❌ Failed to mark attendance.");
    }
  };

  // Logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const openModal = (type) => {
    setFormData({ title: "", date: "", details: "" });
    if (type === "assignment") setShowAssignmentModal(true);
    if (type === "quiz") setShowQuizModal(true);
    if (type === "attendance") setShowAttendanceModal(true);
  };

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700 flex flex-col p-5">
        <h2 className="text-2xl font-bold mb-6 text-blue-600 dark:text-blue-400">
          Teacher Portal
        </h2>
        <nav className="flex flex-col gap-3 flex-1">
          {[
            { name: "Dashboard", icon: <Home size={18} />, id: "dashboard" },
            { name: "Students", icon: <Users size={18} />, id: "students" },
            { name: "Assignments", icon: <ClipboardList size={18} />, id: "assignments" },
            { name: "Attendance", icon: <CheckSquare size={18} />, id: "attendance" },
            { name: "Quizzes", icon: <BookOpen size={18} />, id: "quizzes" },
            { name: "Notifications", icon: <Bell size={18} />, id: "notifications" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-left transition 
                ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "hover:bg-gray-200 dark:hover:bg-gray-700"
                }`}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg w-full justify-center mt-6"
        >
          <LogOut size={18} /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 bg-gray-200 dark:bg-gray-700 rounded-lg"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Profile */}
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold uppercase">
              {teacher.name ? teacher.name[0] : "T"}
            </div>
          </div>
        </header>

        {/* Dashboard Overview */}
        {activeTab === "dashboard" && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <SummaryCard title="Total Students" value={students.length} color="blue" />
            <SummaryCard title="Assignments Given" value={assignments.length} color="purple" />
            <SummaryCard title="Quizzes Conducted" value={quizzes.length} color="green" />
            <SummaryCard title="Attendance Records" value={attendance.length} color="yellow" />
          </section>
        )}

        {/* Students */}
        {activeTab === "students" && (
          <TableSection title="Students" data={students} fields={["name", "email", "class"]} />
        )}

        {/* Assignments */}
        {activeTab === "assignments" && (
          <DataTab
            title="Assignments"
            data={assignments}
            fields={["title", "date", "details"]}
            openModal={() => openModal("assignment")}
            buttonColor="bg-blue-600"
            buttonText="Add Assignment"
          />
        )}

        {/* Quizzes */}
        {activeTab === "quizzes" && (
          <DataTab
            title="Quizzes"
            data={quizzes}
            fields={["title", "date", "details"]}
            openModal={() => openModal("quiz")}
            buttonColor="bg-green-600"
            buttonText="Add Quiz"
          />
        )}

        {/* Attendance */}
        {activeTab === "attendance" && (
          <DataTab
            title="Attendance"
            data={attendance}
            fields={["date", "details"]}
            openModal={() => openModal("attendance")}
            buttonColor="bg-yellow-600"
            buttonText="Mark Attendance"
          />
        )}

        {/* Notifications */}
        {activeTab === "notifications" && (
          <ul className="space-y-3">
            {notifications.length === 0 && <li>No notifications</li>}
            {notifications.map((n) => (
              <li key={n.id} className="p-3 bg-gray-200 dark:bg-gray-700 rounded-lg flex justify-between">
                <span>{n.message}</span>
                <span className="text-gray-500 text-sm">{n.date}</span>
              </li>
            ))}
          </ul>
        )}
      </main>

      {/* ---------- Modals ---------- */}
      {showAssignmentModal && (
        <Modal
          title="Add Assignment"
          formData={formData}
          setFormData={setFormData}
          onClose={() => setShowAssignmentModal(false)}
          onSubmit={handleAddAssignment}
        />
      )}
      {showQuizModal && (
        <Modal
          title="Add Quiz"
          formData={formData}
          setFormData={setFormData}
          onClose={() => setShowQuizModal(false)}
          onSubmit={handleAddQuiz}
        />
      )}
      {showAttendanceModal && (
        <Modal
          title="Mark Attendance"
          formData={formData}
          setFormData={setFormData}
          onClose={() => setShowAttendanceModal(false)}
          onSubmit={handleAddAttendance}
        />
      )}
    </div>
  );
}

/* ---------- Helper Components ---------- */
function SummaryCard({ title, value, color }) {
  const colors = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    yellow: "bg-yellow-500",
    purple: "bg-purple-500",
  };
  return (
    <div className={`${colors[color]} text-white rounded-2xl shadow p-6 text-center`}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

function TableSection({ title, data, fields }) {
  return (
    <section className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow mb-6">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      <table className="w-full border-collapse border border-gray-300 dark:border-gray-700">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700">
            {fields.map((f) => (
              <th key={f} className="p-2 border border-gray-300 dark:border-gray-700 uppercase">
                {f}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={fields.length} className="text-center p-4 text-gray-500">
                No records found
              </td>
            </tr>
          ) : (
            data.map((item, i) => (
              <tr key={i} className="hover:bg-gray-100 dark:hover:bg-gray-700">
                {fields.map((f) => (
                  <td key={f} className="p-2 border border-gray-300 dark:border-gray-700">
                    {item[f] ?? "-"}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </section>
  );
}

function DataTab({ title, data, fields, openModal, buttonColor, buttonText }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">{title}</h2>
        <button
          onClick={openModal}
          className={`flex items-center gap-2 ${buttonColor} hover:opacity-90 text-white px-4 py-2 rounded-lg`}
        >
          <PlusCircle size={18} /> {buttonText}
        </button>
      </div>
      <TableSection title={title} data={data} fields={fields} />
    </div>
  );
}

/* ---------- Modal ---------- */
function Modal({ title, onClose, onSubmit, formData, setFormData }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 w-96 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500"
        >
          <X size={20} />
        </button>
        <h2 className="text-2xl font-bold mb-4 text-blue-600">{title}</h2>
        <form onSubmit={onSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
          />
          <input
            type="date"
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            value={formData.date}
            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            required
          />
          <textarea
            placeholder="Details"
            className="w-full border rounded-lg p-2 focus:ring-2 focus:ring-blue-400"
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            rows={3}
          ></textarea>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}
