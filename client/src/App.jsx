import { Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Protected from "./components/Protected";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Resume from "./pages/Resume";
import Skills from "./pages/Skills";
import Roadmap from "./pages/Roadmap";
import Assessment from "./pages/Assessment";
import Interview from "./pages/Interview";
function SecureLayout(){return <Protected><Layout/></Protected>}
export default function App(){return <Routes><Route path="/login" element={<Auth mode="login"/>}/><Route path="/register" element={<Auth mode="register"/>}/><Route element={<SecureLayout/>}><Route path="/" element={<Dashboard/>}/><Route path="/resume" element={<Resume/>}/><Route path="/skills" element={<Skills/>}/><Route path="/roadmap" element={<Roadmap/>}/><Route path="/assessment" element={<Assessment/>}/><Route path="/interview" element={<Interview/>}/></Route><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}
