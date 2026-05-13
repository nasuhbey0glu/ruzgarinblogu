import { LockKeyhole } from "lucide-react";
import { useState } from "react";
import { ADMIN_CREDENTIALS } from "../firebase/adminConfig.js";

export default function AdminLogin({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (username.trim() === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
      onLogin();
      return;
    }
    setError("Kullanıcı adı veya şifre hatalı.");
  }

  return (
    <main className="admin-login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <div className="login-icon">
          <LockKeyhole size={24} />
        </div>
        <p className="eyebrow">Admin Panel</p>
        <h1>Rüzgar’ın Blogu</h1>
        <label>
          Kullanıcı adı
          <input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" />
        </label>
        <label>
          Şifre
          <input
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            type="password"
            autoComplete="current-password"
          />
        </label>
        {error && <p className="form-error">{error}</p>}
        <button className="primary-button" type="submit">
          Giriş Yap
        </button>
      </form>
    </main>
  );
}
