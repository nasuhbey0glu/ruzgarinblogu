import { ArrowDown, ArrowUp, ImagePlus, Trash2 } from "lucide-react";
import { uploadImage } from "../firebase/storageService.js";

export default function ContentBlockEditor({ blocks, setBlocks, progress, setProgress }) {
  function updateBlock(id, value) {
    setBlocks(blocks.map((block) => (block.id === id ? { ...block, value } : block)));
  }

  function removeBlock(id) {
    setBlocks(blocks.filter((block) => block.id !== id));
  }

  function moveBlock(index, direction) {
    const nextIndex = index + direction;
    if (nextIndex < 0 || nextIndex >= blocks.length) return;
    const next = [...blocks];
    const [item] = next.splice(index, 1);
    next.splice(nextIndex, 0, item);
    setBlocks(next);
  }

  async function handleImageUpload(block, file) {
    if (!file) return;
    setProgress(`Görsel yükleniyor...`);
    const url = await uploadImage(file, "content-images", (value) => setProgress(`Görsel yükleniyor: %${value}`));
    updateBlock(block.id, url);
    setProgress("");
  }

  async function handleGalleryUpload(block, files) {
    const selectedFiles = Array.from(files || []);
    if (!selectedFiles.length) return;
    const uploaded = [];

    for (let index = 0; index < selectedFiles.length; index += 1) {
      const file = selectedFiles[index];
      const url = await uploadImage(file, "gallery-images", (value) =>
        setProgress(`Galeri yükleniyor: ${index + 1}/${selectedFiles.length} - %${value}`)
      );
      uploaded.push(url);
    }

    updateBlock(block.id, [...(Array.isArray(block.value) ? block.value : []), ...uploaded]);
    setProgress("");
  }

  return (
    <div className="block-editor">
      {blocks.map((block, index) => (
        <div className="block-card" key={block.id}>
          <div className="block-toolbar">
            <strong>{blockLabel(block.type)}</strong>
            <div>
              <button type="button" className="icon-button" onClick={() => moveBlock(index, -1)} aria-label="Yukarı taşı">
                <ArrowUp size={16} />
              </button>
              <button type="button" className="icon-button" onClick={() => moveBlock(index, 1)} aria-label="Aşağı taşı">
                <ArrowDown size={16} />
              </button>
              <button type="button" className="icon-button danger" onClick={() => removeBlock(block.id)} aria-label="Sil">
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {block.type === "heading" && (
            <input value={block.value} onChange={(event) => updateBlock(block.id, event.target.value)} placeholder="Başlık metni" />
          )}

          {block.type === "paragraph" && (
            <textarea
              value={block.value}
              onChange={(event) => updateBlock(block.id, event.target.value)}
              placeholder="Yazı metni"
              rows={5}
            />
          )}

          {block.type === "image" && (
            <div className="upload-area">
              {block.value && <img src={block.value} alt="" />}
              <label className="upload-button">
                <ImagePlus size={18} />
                Görsel Yükle
                <input type="file" accept="image/*" onChange={(event) => handleImageUpload(block, event.target.files?.[0])} />
              </label>
            </div>
          )}

          {block.type === "gallery" && (
            <div className="upload-area">
              {Array.isArray(block.value) && block.value.length > 0 && (
                <div className="mini-gallery">
                  {block.value.map((imageUrl) => (
                    <img key={imageUrl} src={imageUrl} alt="" />
                  ))}
                </div>
              )}
              <label className="upload-button">
                <ImagePlus size={18} />
                Galeri Görselleri Yükle
                <input type="file" accept="image/*" multiple onChange={(event) => handleGalleryUpload(block, event.target.files)} />
              </label>
            </div>
          )}
        </div>
      ))}

      {progress && <p className="upload-progress">{progress}</p>}
    </div>
  );
}

function blockLabel(type) {
  const labels = {
    heading: "Başlık Bloğu",
    paragraph: "Yazı Bloğu",
    image: "Görsel Bloğu",
    gallery: "Galeri Bloğu",
  };
  return labels[type] || "Blok";
}
