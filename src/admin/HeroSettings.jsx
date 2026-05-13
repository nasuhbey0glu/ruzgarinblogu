import { ImagePlus, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { getHeroSettings, saveHeroSettings } from "../firebase/siteService.js";
import { uploadImage } from "../firebase/storageService.js";

export default function HeroSettings() {
  const [form, setForm] = useState({
    eyebrow: "",
    title: "",
    description: "",
    imageUrl: "",
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    getHeroSettings()
      .then((settings) => {
        if (!mounted) return;
        setForm(settings);
        setLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setMessage("Kapak ayarları yüklenemedi.");
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  async function uploadHeroImage(file) {
    if (!file) return;
    setMessage("");
    setProgress("Kapak fotoğrafı yükleniyor...");
    const url = await uploadImage(file, "hero-images", (value) => setProgress(`Kapak fotoğrafı yükleniyor: %${value}`));
    updateField("imageUrl", url);
    setProgress("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      await saveHeroSettings(form);
      setMessage("Kapak alanı güncellendi.");
    } catch {
      setMessage("Kapak alanı kaydedilemedi.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return <div className="admin-panel-card state-card">Kapak ayarları yükleniyor...</div>;
  }

  return (
    <form className="admin-panel-card blog-form" onSubmit={handleSubmit}>
      <div className="admin-heading">
        <div>
          <p className="eyebrow">Site Girişi</p>
          <h1>Kapak alanı</h1>
        </div>
        <button className="primary-button small" disabled={saving} type="submit">
          <Save size={18} />
          {saving ? "Kaydediliyor..." : "Kaydet"}
        </button>
      </div>

      <div className="form-grid">
        <label>
          Küçük üst metin
          <input value={form.eyebrow} onChange={(event) => updateField("eyebrow", event.target.value)} />
        </label>
        <label>
          Ana başlık
          <input value={form.title} onChange={(event) => updateField("title", event.target.value)} />
        </label>
      </div>

      <label>
        Açıklama metni
        <textarea value={form.description} onChange={(event) => updateField("description", event.target.value)} rows={4} />
      </label>

      <div className="cover-upload hero-admin-preview">
        {form.imageUrl ? <img src={form.imageUrl} alt="Ana kapak" /> : <div className="image-placeholder">Kapak fotoğrafı</div>}
        <label className="upload-button">
          <ImagePlus size={18} />
          Kapak Fotoğrafı Yükle
          <input type="file" accept="image/*" onChange={(event) => uploadHeroImage(event.target.files?.[0])} />
        </label>
      </div>

      {progress && <p className="upload-progress">{progress}</p>}
      {message && <p className={message.includes("güncellendi") ? "upload-progress" : "form-error"}>{message}</p>}
    </form>
  );
}
