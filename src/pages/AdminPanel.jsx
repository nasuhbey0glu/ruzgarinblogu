import { useState } from "react";
import AdminDashboard from "../admin/AdminDashboard.jsx";
import AdminLogin from "../admin/AdminLogin.jsx";

const STORAGE_KEY = "ruzgar_blog_admin_logged_in";

export default function AdminPanel() {
  const [loggedIn, setLoggedIn] = useState(() => sessionStorage.getItem(STORAGE_KEY) === "true");

  function handleLogin() {
    sessionStorage.setItem(STORAGE_KEY, "true");
    setLoggedIn(true);
  }

  function handleLogout() {
    sessionStorage.removeItem(STORAGE_KEY);
    setLoggedIn(false);
  }

  return loggedIn ? <AdminDashboard onLogout={handleLogout} /> : <AdminLogin onLogin={handleLogin} />;
}
