import { ImagePlus, Save } from "lucide-react";
import { useState } from "react";
import MapPicker from "../components/MapPicker.jsx";
import { createBlog, updateBlog } from "../firebase/blogService.js";
import { uploadImage } from "../firebase/storageService.js";
import ContentBlockEditor from "./ContentBlockEditor.jsx";

const emptyBlog = {
  title: "",
  excerpt: "",
  coverImageUrl: "",
  locationName: "",
  location: { lat: 41.0082, lng: 28.9784 },
  contentBlocks: [],
};

export default function BlogForm({ blog, onDone }) {
  const [form, setForm] = useState(() => ({ ...emptyBlog, ...blog, location: blog?.location || emptyBlog.location }));
  const [blocks, setBlocks] = useState(() => blog?.contentBlocks || []);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function addBlock(type) {
    const value = type === "gallery" ? [] : "";
    setBlocks((current) => [...current, { id: crypto.randomUUID(), type, value }]);
  }

  async function uploadCover(file) {
    if (!file) return;
    setProgress("Kapak görseli yükleniyor...");
    const url = await uploadImage(file, "cover-images", (value) => setProgress(`Kapak görseli yükleniyor: %${value}`));
    updateField("coverImageUrl", url);
    setProgress("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!form.title.trim() || !form.excerpt.trim()) {
      setError("Başlık ve kısa açıklama zorunludur.");
      return;
    }

    setSaving(true);
    const payload = {
      ...form,
      title: form.title.trim(),
      excerpt: form.excerpt.trim(),
      locationName: form.locationName.trim(),
      contentBlocks: blocks,
      createdAt: blog?.createdAt || Date.now(),
    };

    try {
      if (blog?.id) {
        await updateBlog(blog.id, payload);
      } else {
        await createBlog(payload);
      }
      onDone();
    } catch (submitError) {
      setError("Blog kaydedilirken bir sorun oluştu.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="admin-panel-card blog-form" onSubmit={handleSubmit}>
      <div className="admin-heading">
        <div>
          <p className="eyebrow">{blog ? "Blog Düzenle" : "Yeni Blog"}</p>
          <h1>{blog ? "Yazıyı güncelle" : "Yeni gezi yazısı"}</h1>
        </div>
        <button className="primary-button small" disabled={saving} type="submit">
          <Save size={18} />
          {saving ? "Kaydediliyor..." : "Kaydet"}
        </button>
      </div>

      <div className="form-grid">
        <label>
          Blog başlığı
          <input value={form.title} onChange={(event) => updateField("title", event.target.value)} placeholder="Örn. Kapadokya’da gün doğumu" />
        </label>
        <label>
          Konum adı
          <input value={form.locationName} onChange={(event) => updateField("locationName", event.target.value)} placeholder="Örn. Kapadokya, Nevşehir" />
        </label>
      </div>

      <label>
        Kısa açıklama
        <textarea value={form.excerpt} onChange={(event) => updateField("excerpt", event.target.value)} rows={3} />
      </label>

      <div className="cover-upload">
        {form.coverImageUrl ? <img src={form.coverImageUrl} alt="Kapak" /> : <div className="image-placeholder">Kapak görseli</div>}
        <label className="upload-button">
          <ImagePlus size={18} />
          Kapak Görseli Yükle
          <input type="file" accept="image/*" onChange={(event) => uploadCover(event.target.files?.[0])} />
        </label>
      </div>

      <section className="form-section">
        <div className="section-heading compact">
          <h2>Harita konumu</h2>
          <p>
            Seçilen koordinatlar: {Number(form.location?.lat).toFixed(5)}, {Number(form.location?.lng).toFixed(5)}
          </p>
        </div>
        <MapPicker value={form.location} onChange={(location) => updateField("location", location)} />
      </section>

      <section className="form-section">
        <div className="section-heading compact">
          <h2>İçerik blokları</h2>
          <p>Bloklar detay sayfasında buradaki sırayla görünür.</p>
        </div>
        <div className="block-actions">
          <button type="button" className="ghost-button" onClick={() => addBlock("heading")}>Başlık Bloğu</button>
          <button type="button" className="ghost-button" onClick={() => addBlock("paragraph")}>Yazı Bloğu</button>
          <button type="button" className="ghost-button" onClick={() => addBlock("image")}>Görsel Bloğu</button>
          <button type="button" className="ghost-button" onClick={() => addBlock("gallery")}>Galeri Bloğu</button>
        </div>
        <ContentBlockEditor blocks={blocks} setBlocks={setBlocks} progress={progress} setProgress={setProgress} />
      </section>

      {progress && <p className="upload-progress">{progress}</p>}
      {error && <p className="form-error">{error}</p>}
    </form>
  );
}
