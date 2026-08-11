import { Navigate, NavLink, Outlet, Route, Routes, useNavigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import LoginPage from "../pages/auth/LoginPage";
import MemberDashboard from "../pages/member/MemberDashboard";
import DailyTrackerPage from "../pages/member/DailyTrackerPage";
import ProgressHistoryPage from "../pages/member/ProgressHistoryPage";
import AdminDashboard from "../pages/admin/AdminDashboard";
import NotFoundPage from "../pages/NotFoundPage";
import { useEffect } from "react";

function Shell({ role }: { role: "member" | "admin" }) {
  const navigate = useNavigate();
  const logout = useAuthStore(s => s.logout);
  const links = role === "member"
    ? [["/member/dashboard", "Overview"], ["/member/today", "Today's Progress"], ["/member/history", "History"]]
    : [["/admin/dashboard", "Admin Overview"]];
  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark">F</span><span>itLoop</span></div>
      <p className="eyebrow">{role === "member" ? "MEMBER" : "ADMIN"}</p>
      <nav>{links.map(([to, label]) => <NavLink key={to} to={to}>{label}</NavLink>)}</nav>
      <button className="ghost-button logout" onClick={() => { logout(); navigate("/login"); }}>Sign out</button>
    </aside>
    <main className="main-content"><Outlet /></main>
  </div>;
}

function Protected({ role }: { role: "member" | "admin" }) {
  const authRole = useAuthStore(s => s.role);
  const userId = useAuthStore(s => s.userId);
  if (!userId || authRole !== role) return <Navigate to="/login" replace />;
  return <Shell role={role} />;
}

export default function App() {
  return <Routes>
    <Route path="/login" element={<LoginPage />} />
    <Route element={<Protected role="member" />}>
      <Route path="/member/dashboard" element={<MemberDashboard />} />
      <Route path="/member/today" element={<DailyTrackerPage />} />
      <Route path="/member/history" element={<ProgressHistoryPage />} />
    </Route>
    <Route element={<Protected role="admin" />}>
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Route>
    <Route path="/" element={<Navigate to="/member/dashboard" replace />} />
    <Route path="*" element={<NotFoundPage />} />
  </Routes>;
}
