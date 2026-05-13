import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-header">
      <Link className="site-logo" to="/" aria-label="Ana sayfa">
        Rüzgar’ın Blogu
      </Link>
    </header>
  );
}
