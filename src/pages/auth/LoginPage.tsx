import { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";

export default function LoginPage() {
  const navigate = useNavigate();
  const setSession = useAuthStore(s => s.setSession);
  function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") || "").toLowerCase();
    if (email.includes("admin")) { setSession("admin", "admin"); navigate("/admin/dashboard"); }
    else { setSession("m-001", "member"); navigate("/member/dashboard"); }
  }
  return <div className="login-page"><div className="login-card">
    <div className="brand"><span className="brand-mark">F</span><span>itLoop</span></div>
    <p className="eyebrow">FITNESS JOURNAL</p><h1>Build consistency.<br/>Measure progress.</h1>
    <form onSubmit={login}>
      <label>Email<input name="email" type="email" defaultValue="member@example.com" required placeholder="member@example.com"/></label>
      <button className="primary-button" type="submit">Enter journal</button>
    </form>
    <p className="muted">Use <b>member@example.com</b> or any email containing “admin” for the demo.</p>
  </div></div>;
}
