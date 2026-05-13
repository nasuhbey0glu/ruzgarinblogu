import { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard.jsx";
import Footer from "../components/Footer.jsx";
import Navbar from "../components/Navbar.jsx";
import { subscribeToBlogs } from "../firebase/blogService.js";
import { defaultHeroSettings, subscribeToHeroSettings } from "../firebase/siteService.js";

export default function Home() {
  const [blogs, setBlogs] = useState([]);
  const [hero, setHero] = useState(defaultHeroSettings);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const unsubscribeBlogs = subscribeToBlogs(
      (items) => {
        setBlogs(items);
        setLoading(false);
      },
      () => {
        setError("Bloglar yüklenirken bir sorun oluştu.");
        setLoading(false);
      }
    );

    const unsubscribeHero = subscribeToHeroSettings(setHero, () => {
      setHero(defaultHeroSettings);
    });

    return () => {
      unsubscribeBlogs();
      unsubscribeHero();
    };
  }, []);

  const heroImage = hero.imageUrl || blogs[0]?.coverImageUrl;

  return (
    <div>
      <Navbar />
      <main>
        <section className="hero">
          <div className="hero-copy">
            {hero.eyebrow && <p className="eyebrow">{hero.eyebrow}</p>}
            <h1>{hero.title || "Rüzgar’ın Blogu"}</h1>
            {hero.description && <p>{hero.description}</p>}
          </div>
          <div className="hero-visual">
            {heroImage ? <img src={heroImage} alt="Rüzgar’ın blog kapak fotoğrafı" /> : <div>Yeni rotalar yakında</div>}
          </div>
        </section>

        <section className="section">
          <div className="section-heading">
            <p className="eyebrow">Son Yazılar</p>
            <h2>Yeni keşifler</h2>
          </div>

          {loading && <div className="state-card">Bloglar yükleniyor...</div>}
          {error && <div className="state-card error">{error}</div>}
          {!loading && !error && blogs.length === 0 && <div className="state-card">Henüz blog eklenmedi.</div>}

          <div className="blog-grid">
            {blogs.map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
