import React, { useEffect, useState } from "react";
import {
  Sun,
  Moon,
  Edit2,
  Trash2,
  Save,
  Search,
  Users,
  User,
  LayoutDashboard,
  LogOut,
  Menu,
  PlusCircle,
  X,
} from "lucide-react";
import { API } from "../../api";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "" });
  const [editingItem, setEditingItem] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const savedMode = localStorage.getItem("darkMode") === "true";
    setDarkMode(savedMode);
  }, []);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [studentsRes, teachersRes] = await Promise.all([
        API.get("/students"),
        API.get("/teachers"),
      ]);
      setStudents(studentsRes.data);
      setTeachers(teachersRes.data);
    } catch (err) {
      toast.error("Failed to fetch data");
      console.error(err);
    }
    setLoading(false);
  };

  const handleAdd = async () => {
    if (!formData.name || !formData.email || (activeTab === "teachers" && !formData.subject)) {
      toast.warning("Please fill all required fields");
      return;
    }
    try {
      if (activeTab === "students") {
        const res = await API.post("/students", { name: formData.name, email: formData.email });
        setStudents(prev => [...prev, res.data]);
        toast.success("Student added successfully!");
      } else {
        const res = await API.post("/teachers", formData);
        setTeachers(prev => [...prev, res.data]);
        toast.success("Teacher added successfully!");
      }
      setFormData({ name: "", email: "", subject: "" });
      setShowModal(false);
    } catch (err) {
      toast.error("Failed to add item");
      console.error(err);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowModal(true);
    if (activeTab === "students") setFormData({ name: item.name, email: item.email });
    else setFormData({ name: item.name, email: item.email, subject: item.subject });
  };

  const handleSave = async () => {
    try {
      if (activeTab === "students") {
        const res = await API.put(`/students/${editingItem.id}`, formData);
        setStudents(prev => prev.map(s => (s.id === editingItem.id ? res.data : s)));
        toast.success("Student updated successfully!");
      } else {
        const res = await API.put(`/teachers/${editingItem.id}`, formData);
        setTeachers(prev => prev.map(t => (t.id === editingItem.id ? res.data : t)));
        toast.success("Teacher updated successfully!");
      }
      setEditingItem(null);
      setFormData({ name: "", email: "", subject: "" });
      setShowModal(false);
    } catch (err) {
      toast.error("Failed to save changes");
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      if (activeTab === "students") {
        await API.delete(`/students/${id}`);
        setStudents(prev => prev.filter(s => s.id !== id));
        toast.success("Student deleted!");
      } else {
        await API.delete(`/teachers/${id}`);
        setTeachers(prev => prev.filter(t => t.id !== id));
        toast.success("Teacher deleted!");
      }
    } catch (err) {
      toast.error("Failed to delete");
      console.error(err);
    }
  };

  const filteredStudents = students.filter(
    s => s.name.toLowerCase().includes(search.toLowerCase()) || s.email.toLowerCase().includes(search.toLowerCase())
  );
  const filteredTeachers = teachers.filter(
    t => t.name.toLowerCase().includes(search.toLowerCase()) || t.email.toLowerCase().includes(search.toLowerCase())
  );

  const navItems = [
    { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { id: "students", icon: Users, label: "Students" },
    { id: "teachers", icon: User, label: "Teachers" },
  ];

  return (
    <div className={darkMode ? "dark" : ""}>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 transition-all">

        {/* Sidebar */}
        <aside
          className={`${
            sidebarOpen ? "w-64" : "w-20"
          } bg-white dark:bg-gray-800 border-r dark:border-gray-700 flex flex-col transition-all duration-300`}
        >
          <div className="flex items-center justify-between p-4 border-b dark:border-gray-700">
            <h2 className={`font-bold text-xl ${!sidebarOpen && "hidden"}`}>Admin</h2>
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700">
              <Menu size={20} />
            </button>
          </div>

          <nav className="flex-1 mt-4">
            {navItems.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex items-center gap-3 px-4 py-3 w-full text-left hover:bg-blue-100 dark:hover:bg-gray-700 rounded-md mb-1 transition ${
                  activeTab === id ? "bg-blue-600 text-white" : ""
                }`}
              >
                <Icon size={20} />
                {sidebarOpen && <span>{label}</span>}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t dark:border-gray-700">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="flex items-center gap-2 px-3 py-2 w-full rounded-md bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
              {sidebarOpen && <span>Toggle Theme</span>}
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 flex flex-col">
          <header className="sticky top-0 z-10 flex justify-between items-center p-4 bg-white dark:bg-gray-800 border-b dark:border-gray-700">
            <h1 className="text-2xl font-bold capitalize">{activeTab}</h1>
            <button className="flex items-center gap-2 bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 transition">
              <LogOut size={18} /> Logout
            </button>
          </header>

          <div className="p-6 overflow-auto">
            {loading ? (
              <p className="text-center mt-10">Loading...</p>
            ) : (
              <>
                {activeTab === "dashboard" && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <SummaryCard title="Total Students" value={students.length} color="blue" />
                    <SummaryCard title="Total Teachers" value={teachers.length} color="green" />
                    <SummaryCard title="Total Users" value={students.length + teachers.length} color="purple" />
                  </div>
                )}

                {activeTab === "students" && (
                  <DataTable
                    title="Students"
                    data={filteredStudents}
                    fields={["name", "email"]}
                    search={search}
                    setSearch={setSearch}
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                    openAddModal={() => setShowModal(true)}
                  />
                )}
                {activeTab === "teachers" && (
                  <DataTable
                    title="Teachers"
                    data={filteredTeachers}
                    fields={["name", "email", "subject"]}
                    search={search}
                    setSearch={setSearch}
                    handleEdit={handleEdit}
                    handleDelete={handleDelete}
                    openAddModal={() => setShowModal(true)}
                  />
                )}
              </>
            )}
          </div>
        </main>
      </div>

      {/* Modal Popup for Add/Edit */}
      {showModal && (
        <Modal
          title={editingItem ? `Edit ${activeTab.slice(0, -1)}` : `Add ${activeTab.slice(0, -1)}`}
          formData={formData}
          setFormData={setFormData}
          activeTab={activeTab}
          onClose={() => {
            setShowModal(false);
            setEditingItem(null);
            setFormData({ name: "", email: "", subject: "" });
          }}
          onSubmit={editingItem ? handleSave : handleAdd}
        />
      )}
    </div>
  );
}

/* --------------------------- Reusable Components --------------------------- */
function SummaryCard({ title, value, color }) {
  const colors = {
    blue: "bg-blue-500",
    green: "bg-green-500",
    purple: "bg-purple-500",
  };
  return (
    <div className={`${colors[color]} text-white rounded-xl shadow-md p-6 text-center`}>
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

function DataTable({
  title,
  data,
  fields,
  search,
  setSearch,
  handleEdit,
  handleDelete,
  openAddModal,
}) {
  return (
    <div className="mt-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow">
      <div className="flex justify-between items-center mb-4 flex-wrap gap-2">
        <h2 className="text-2xl font-bold">{title}</h2>
        <div className="flex items-center gap-2">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search..."
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            onClick={openAddModal}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            <PlusCircle size={18} /> Add
          </button>
        </div>
      </div>

      <table className="w-full border-collapse border border-gray-300 dark:border-gray-700 text-sm">
        <thead>
          <tr className="bg-gray-200 dark:bg-gray-700">
            {fields.map((f) => (
              <th key={f} className="p-2 border border-gray-300 dark:border-gray-700 text-left">
                {f.toUpperCase()}
              </th>
            ))}
            <th className="p-2 border border-gray-300 dark:border-gray-700 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={fields.length + 1} className="text-center p-4 text-gray-500">
                No records found
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr key={item.id} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition">
                {fields.map((f) => (
                  <td key={f} className="p-2 border border-gray-300 dark:border-gray-700">
                    {item[f]}
                  </td>
                ))}
                <td className="p-2 flex gap-2 justify-center border border-gray-300 dark:border-gray-700">
                  <button onClick={() => handleEdit(item)} className="text-blue-500 hover:text-blue-700">
                    <Edit2 size={16} />
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-500 hover:text-red-700">
                    <Trash2 size={16} />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/* --------------------------- Modal Component --------------------------- */
function Modal({ title, formData, setFormData, activeTab, onClose, onSubmit }) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/60 z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-xl w-full max-w-md relative">
        <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-4">{title}</h2>

        <div className="flex flex-col gap-3">
          <input
            type="text"
            placeholder="Name"
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
          />
          <input
            type="email"
            placeholder="Email"
            className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
          />
          {activeTab === "teachers" && (
            <input
              type="text"
              placeholder="Subject"
              className="p-2 border rounded dark:bg-gray-700 dark:border-gray-600"
              value={formData.subject}
              onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
            />
          )}
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button onClick={onClose} className="px-4 py-2 rounded-md bg-gray-300 dark:bg-gray-700 hover:bg-gray-400 dark:hover:bg-gray-600">
            Cancel
          </button>
          <button onClick={onSubmit} className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700">
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
