import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  Sun,
  Moon,
  Bell,
  Home,
  BookOpen,
  BarChart3,
  ClipboardList,
  CheckSquare,
  LogOut,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import { useNavigate } from "react-router-dom";

const API_URL = "http://localhost:4000/api";

export default function StudentDashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [student, setStudent] = useState({});
  const [results, setResults] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const navigate = useNavigate();

  // 🌗 Theme toggle effect
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  // Fetch data
  useEffect(() => {
    fetchStudentData();
    fetchResults();
    fetchNotifications();
    fetchAssignments();
    fetchAttendance();
  }, []);

  const fetchStudentData = async () => {
    try {
      const res = await axios.get(`${API_URL}/students/me`);
      setStudent(res.data);
    } catch (err) {
      console.error("Error fetching student data:", err);
    }
  };

  const fetchResults = async () => {
    try {
      const res = await axios.get(`${API_URL}/students/results`);
      setResults(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`${API_URL}/students/notifications`);
      setNotifications(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAssignments = async () => {
    try {
      const res = await axios.get(`${API_URL}/students/assignments`);
      setAssignments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await axios.get(`${API_URL}/students/attendance`);
      setAttendance(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // 🚪 Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-gray-800 border-r dark:border-gray-700 flex flex-col p-5">
        <h2 className="text-2xl font-bold mb-6 text-blue-600 dark:text-blue-400">
          Student Portal
        </h2>

        <nav className="flex flex-col gap-3 flex-1">
          {[
            { name: "Dashboard", icon: <Home size={18} />, id: "dashboard" },
            { name: "Results", icon: <BarChart3 size={18} />, id: "results" },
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

        {/* 🚪 Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 p-2 bg-red-600 hover:bg-red-700 text-white rounded-lg mt-4"
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold capitalize">{activeTab}</h1>
          <div className="flex items-center gap-4">
            {/* 🌗 Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 bg-gray-200 dark:bg-gray-700 rounded-full"
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Profile Circle */}
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold uppercase">
              {student.name ? student.name[0] : "S"}
            </div>
          </div>
        </header>

        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <SummaryCard title="Total Subjects" value={results.length} color="blue" />
              <SummaryCard title="Average Score" value={calculateAverage(results)} color="green" />
              <SummaryCard title="Notifications" value={notifications.length} color="yellow" />
              <SummaryCard title="Assignments" value={countCompleted(assignments)} color="purple" />
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartCard title="Performance Over Time">
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={results}>
                    <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                    <XAxis dataKey="subject" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </ChartCard>

              <ChartCard title="Attendance Overview">
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={attendance}>
                    <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="present" fill="#10b981" />
                  </BarChart>
                </ResponsiveContainer>
              </ChartCard>
            </div>
          </>
        )}

        {/* Assignments */}
        {activeTab === "assignments" && (
          <TableSection title="Assignments" data={assignments} fields={["title", "dueDate", "score", "completed"]} />
        )}

        {/* Results */}
        {activeTab === "results" && (
          <TableSection title="Results" data={results} fields={["subject", "score", "grade"]} />
        )}

        {/* Attendance */}
        {activeTab === "attendance" && (
          <TableSection title="Attendance" data={attendance} fields={["date", "present"]} />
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

        {/* Quizzes */}
        {activeTab === "quizzes" && (
          <div className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow">
            <h2 className="text-xl font-bold mb-2">Upcoming Quizzes</h2>
            <p className="text-gray-500">No quizzes scheduled yet.</p>
          </div>
        )}
      </main>
    </div>
  );
}

/* ---------------- Components ---------------- */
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

function ChartCard({ title, children }) {
  return (
    <section className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
      <h2 className="text-xl font-bold mb-4">{title}</h2>
      {children}
    </section>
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
          {data.length === 0 && (
            <tr>
              <td colSpan={fields.length} className="text-center p-4 text-gray-500">
                No records found
              </td>
            </tr>
          )}
          {data.map((item, i) => (
            <tr key={i} className="hover:bg-gray-100 dark:hover:bg-gray-700">
              {fields.map((f) => (
                <td key={f} className="p-2 border border-gray-300 dark:border-gray-700">
                  {item[f]?.toString() ?? "-"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

/* ---------------- Helpers ---------------- */
function calculateAverage(results) {
  if (!results || results.length === 0) return 0;
  const total = results.reduce((sum, r) => sum + r.score, 0);
  return (total / results.length).toFixed(2);
}

function countCompleted(items) {
  return items.filter((i) => i.completed).length;
}
