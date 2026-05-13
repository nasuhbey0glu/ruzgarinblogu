import { ArrowLeft, CalendarDays, MapPin } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { formatDate } from "../components/BlogCard.jsx";
import ContentRenderer from "../components/ContentRenderer.jsx";
import Footer from "../components/Footer.jsx";
import MapPreview from "../components/MapPreview.jsx";
import Navbar from "../components/Navbar.jsx";
import { getBlogById } from "../firebase/blogService.js";

export default function BlogDetail() {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    getBlogById(id)
      .then((item) => {
        if (!mounted) return;
        setBlog(item);
        setLoading(false);
      })
      .catch(() => {
        if (!mounted) return;
        setError("Blog detayı yüklenirken bir sorun oluştu.");
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [id]);

  return (
    <div>
      <Navbar />
      <main className="detail-page">
        <Link className="back-link" to="/">
          <ArrowLeft size={18} />
          Bloglara dön
        </Link>

        {loading && <div className="state-card">Blog yükleniyor...</div>}
        {error && <div className="state-card error">{error}</div>}
        {!loading && !error && !blog && <div className="state-card">Blog bulunamadı.</div>}

        {blog && (
          <article>
            <header className="detail-header">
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
              <h1>{blog.title}</h1>
              <p>{blog.excerpt}</p>
            </header>

            {blog.coverImageUrl && <img className="detail-cover" src={blog.coverImageUrl} alt={blog.title} />}

            <ContentRenderer blocks={blog.contentBlocks} />

            <section className="location-section">
              <div>
                <p className="eyebrow">Harita</p>
                <h2>{blog.locationName || "Gezi Konumu"}</h2>
              </div>
              <MapPreview location={blog.location} />
            </section>
          </article>
        )}
      </main>
      <Footer />
    </div>
  );
}
