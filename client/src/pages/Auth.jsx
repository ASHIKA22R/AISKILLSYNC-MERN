import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import GoogleSignIn from "../components/GoogleSignIn";
export default function Auth({ mode }) {
 const [form,setForm]=useState({name:"",email:"",password:""}); const [error,setError]=useState(""); const [busy,setBusy]=useState(false);
 const {authenticate}=useAuth(); const nav=useNavigate(); const register=mode==="register";
 async function submit(e){e.preventDefault();setError("");setBusy(true);try{await authenticate(register?"/auth/register":"/auth/login",form);nav("/");}catch(err){setError(err.message);}finally{setBusy(false);}}
 return <div className="auth-wrap"><div className="auth-card"><div className="brand">✦ AI SkillSync</div><h1>{register?"Create your account":"Welcome back"}</h1><p className="muted">Build skills. Close gaps. Become career-ready.</p><form onSubmit={submit}>{register&&<label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></label>}<label>Email<input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input required minLength="8" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})}/></label>{error&&<p className="error">{error}</p>}<button className="primary full" disabled={busy}>{busy?"Please wait…":register?"Create account":"Sign in"}</button></form><div className="separator">OR</div><GoogleSignIn/><p className="small muted">{register?"Already registered? ":"New to SkillSync? "}<Link to={register?"/login":"/register"}>{register?"Sign in":"Create account"}</Link></p></div></div>;
}
