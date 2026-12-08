import { useEffect, useRef } from "react";
import { useAuth } from "../context/AuthContext";
export default function GoogleSignIn() {
  const ref = useRef(null);
  const { googleLogin } = useAuth();
  const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
  useEffect(() => {
    if (!clientId) return;
    const render = () => window.google?.accounts?.id?.renderButton(ref.current, { theme: "outline", size: "large", width: 300, text: "continue_with" });
    if (window.google?.accounts?.id) { window.google.accounts.id.initialize({ client_id: clientId, callback: ({ credential }) => googleLogin(credential).catch(e => alert(e.message)) }); render(); return; }
    const script = document.createElement("script"); script.src = "https://accounts.google.com/gsi/client"; script.async = true; script.onload = () => { window.google.accounts.id.initialize({ client_id: clientId, callback: ({ credential }) => googleLogin(credential).catch(e => alert(e.message)) }); render(); }; document.head.appendChild(script);
  }, [clientId]);
  if (!clientId) return <p className="muted small">Google login becomes available after configuring the Google client ID.</p>;
  return <div ref={ref} />;
}
