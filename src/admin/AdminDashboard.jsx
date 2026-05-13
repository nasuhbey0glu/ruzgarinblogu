import { Home, LogOut, PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";
import BlogForm from "./BlogForm.jsx";
import BlogList from "./BlogList.jsx";
import HeroSettings from "./HeroSettings.jsx";
import { subscribeToBlogs } from "../firebase/blogService.js";

export default function AdminDashboard({ onLogout }) {
  const [view, setView] = useState("list");
  const [editingBlog, setEditingBlog] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribe = subscribeToBlogs(
      (items) => {
        setBlogs(items);
        setLoading(false);
      },
      () => {
        setError("Blog listesi alınamadı.");
        setLoading(false);
      }
    );
    return unsubscribe;
  }, []);

  function startCreate() {
    setEditingBlog(null);
    setView("form");
  }

  function startEdit(blog) {
    setEditingBlog(blog);
    setView("form");
  }

  function backToList() {
    setEditingBlog(null);
    setView("list");
  }

  function openHeroSettings() {
    setEditingBlog(null);
    setView("hero");
  }

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div>
          <div className="brand admin-brand">
            <span className="brand-mark">R</span>
            <span>Admin</span>
          </div>
          <button className={view === "list" ? "sidebar-link active" : "sidebar-link"} onClick={backToList}>
            Bloglar
          </button>
          <button className={view === "form" && !editingBlog ? "sidebar-link active" : "sidebar-link"} onClick={startCreate}>
            <PlusCircle size={18} />
            Yeni Blog Ekle
          </button>
          <button className={view === "hero" ? "sidebar-link active" : "sidebar-link"} onClick={openHeroSettings}>
            <Home size={18} />
            Kapak Alanı
          </button>
        </div>
        <button className="sidebar-link logout" onClick={onLogout}>
          <LogOut size={18} />
          Çıkış Yap
        </button>
      </aside>

      <main className="admin-content">
        {view === "list" && <BlogList blogs={blogs} loading={loading} error={error} onEdit={startEdit} onCreate={startCreate} />}
        {view === "form" && <BlogForm blog={editingBlog} onDone={backToList} />}
        {view === "hero" && <HeroSettings />}
      </main>
    </div>
  );
}
