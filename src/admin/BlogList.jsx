import { Edit3, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { formatDate } from "../components/BlogCard.jsx";
import { deleteBlog } from "../firebase/blogService.js";

export default function BlogList({ blogs, loading, error, onEdit, onCreate }) {
  const [deletingId, setDeletingId] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);

  async function confirmDelete() {
    if (!pendingDelete) return;
    setDeletingId(pendingDelete.id);
    await deleteBlog(pendingDelete.id);
    setDeletingId("");
    setPendingDelete(null);
  }

  return (
    <section className="admin-panel-card">
      <div className="admin-heading">
        <div>
          <p className="eyebrow">İçerik Yönetimi</p>
          <h1>Bloglar</h1>
        </div>
        <button className="primary-button small" onClick={onCreate}>
          <Plus size={18} />
          Yeni Blog
        </button>
      </div>

      {loading && <div className="state-card">Bloglar yükleniyor...</div>}
      {error && <div className="state-card error">{error}</div>}
      {!loading && !error && blogs.length === 0 && <div className="state-card">Henüz blog eklenmedi.</div>}

      {blogs.length > 0 && (
        <div className="admin-table">
          {blogs.map((blog) => (
            <div className="admin-row" key={blog.id}>
              <div className="admin-row-title">
                {blog.coverImageUrl && <img src={blog.coverImageUrl} alt="" />}
                <div>
                  <strong>{blog.title}</strong>
                  <span>{formatDate(blog.createdAt)} · {blog.locationName || "Konum yok"}</span>
                </div>
              </div>
              <div className="row-actions">
                <button className="ghost-button" onClick={() => onEdit(blog)}>
                  <Edit3 size={16} />
                  Düzenle
                </button>
                <button className="danger-button" disabled={deletingId === blog.id} onClick={() => setPendingDelete(blog)}>
                  <Trash2 size={16} />
                  Sil
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {pendingDelete && (
        <div className="modal-backdrop">
          <div className="confirm-modal">
            <h2>Blog silinsin mi?</h2>
            <p>{pendingDelete.title} kalıcı olarak silinecek.</p>
            <div className="modal-actions">
              <button className="ghost-button" onClick={() => setPendingDelete(null)}>
                Vazgeç
              </button>
              <button className="danger-button solid" onClick={confirmDelete}>
                Sil
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
