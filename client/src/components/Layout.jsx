import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const links = [["/","Overview"],["/resume","Resume Analyzer"],["/skills","Skill Gap"],["/roadmap","Learning Roadmap"],["/assessment","Assessment"],["/interview","Mock Interview"]];
export default function Layout() {
 const { user, logout } = useAuth(); const nav = useNavigate();
 return <div className="app-shell"><aside className="sidebar"><div className="brand">✦ SkillSync</div><p className="muted small">AI CAREER WORKSPACE</p><nav>{links.map(([to,label])=><NavLink end={to==="/"} key={to} to={to}>{label}</NavLink>)}</nav><div className="side-bottom"><span className="small">{user?.name}</span><button className="ghost full" onClick={()=>{logout();nav("/login");}}>Sign out</button></div></aside><main className="main"><header className="topbar"><span>Career Development Platform</span><span className="pill">AI-powered</span></header><Outlet/></main></div>;
}
