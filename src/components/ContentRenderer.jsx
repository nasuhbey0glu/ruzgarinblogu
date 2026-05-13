export default function ContentRenderer({ blocks = [] }) {
  if (!blocks.length) {
    return <p className="muted">Bu yazı için henüz içerik bloğu eklenmemiş.</p>;
  }

  return (
    <div className="content-renderer">
      {blocks.map((block) => {
        if (block.type === "heading") {
          return <h2 key={block.id}>{block.value}</h2>;
        }

        if (block.type === "paragraph") {
          return (
            <p key={block.id} className="blog-paragraph">
              {block.value}
            </p>
          );
        }

        if (block.type === "image") {
          return block.value ? <img key={block.id} className="content-image" src={block.value} alt="" /> : null;
        }

        if (block.type === "gallery") {
          const images = Array.isArray(block.value) ? block.value : [];
          return (
            <div key={block.id} className="gallery-grid">
              {images.map((imageUrl) => (
                <img key={imageUrl} src={imageUrl} alt="" />
              ))}
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}
