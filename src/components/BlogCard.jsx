import { CalendarDays, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function BlogCard({ blog }) {
  return (
    <article className="blog-card">
      <Link to={`/blog/${blog.id}`} className="blog-card-image">
        {blog.coverImageUrl ? (
          <img src={blog.coverImageUrl} alt={blog.title} />
        ) : (
          <div className="image-placeholder">Fotoğraf</div>
        )}
      </Link>
      <div className="blog-card-body">
        <div className="meta-row">
          <span>
            <CalendarDays size={16} />
            {formatDate(blog.createdAt)}
          </span>
          <span>
            <MapPin size={16} />
            {blog.locationName || "Konum yok"}
          </span>
        </div>
        <h2>{blog.title}</h2>
        <p>{blog.excerpt}</p>
        <Link className="read-more" to={`/blog/${blog.id}`}>
          Devamını Oku
        </Link>
      </div>
    </article>
  );
}

export function formatDate(value) {
  if (!value) return "Tarih yok";
  return new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}
