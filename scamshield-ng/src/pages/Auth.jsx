import { useState } from "react";

const iStyle = {
  width:"100%", padding:"13px 16px",
  background:"rgba(0,0,0,0.45)",
  border:"1px solid rgba(255,255,255,0.1)",
  borderRadius:"11px", color:"#e2e8f0",
  fontSize:"0.92rem", outline:"none",
  fontFamily:"'Space Grotesk',sans-serif",
  transition:"border-color 0.2s",
};

export default function Auth({ navigate, login }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = async () => {
    setError("");
    if (!form.email || !form.password) return setError("Please fill in all fields.");
    if (mode === "signup" && !form.name) return setError("Please enter your full name.");
    if (form.password.length < 6) return setError("Password must be at least 6 characters.");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1600));
    login({ name: mode === "signup" ? form.name : form.email.split("@")[0], email: form.email, plan:"free", scansUsed:0, scansLimit:10, joined: new Date().toLocaleDateString("en-NG") });
    setLoading(false);
  };

  return (
    <div style={{ minHeight:"100vh", background:"#020508", fontFamily:"'Space Grotesk',sans-serif", color:"#e2e8f0", display:"flex", flexDirection:"column" }}>
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", background:"radial-gradient(ellipse 70% 55% at 50% 0%, rgba(0,255,136,0.06) 0%, transparent 60%)" }} />
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(0,255,136,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.02) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />

      <nav style={{ padding:"0 40px", height:"66px", display:"flex", alignItems:"center", justifyContent:"space-between", position:"relative", zIndex:1, borderBottom:"1px solid rgba(255,255,255,0.06)", background:"rgba(2,5,8,0.85)", backdropFilter:"blur(20px)" }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px", cursor:"pointer" }} onClick={() => navigate("landing")}>
          <div style={{ width:"34px", height:"34px", borderRadius:"9px", background:"linear-gradient(135deg,#00ff88,#0070ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"15px" }}>🛡️</div>
          <span style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:"0.98rem", background:"linear-gradient(90deg,#00ff88,#00ccff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>ScamShield NG</span>
        </div>
        <button onClick={() => navigate("landing")} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.38)", cursor:"pointer", fontSize:"0.87rem", fontFamily:"'Space Grotesk',sans-serif" }}>← Back to Home</button>
      </nav>

      <div style={{ flex:1, display:"flex", alignItems:"center", justifyContent:"center", padding:"40px 20px", position:"relative", zIndex:1 }}>
        <div className="auth-card" style={{
          width:"100%", maxWidth:"430px",
          background:"linear-gradient(135deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))",
          border:"1px solid rgba(255,255,255,0.1)", borderRadius:"24px", padding:"40px",
          boxShadow:"0 40px 80px rgba(0,0,0,0.55),0 0 0 1px rgba(0,255,136,0.05)",
          backdropFilter:"blur(24px)",
        }}>
          <div style={{ textAlign:"center", marginBottom:"32px" }}>
            <div style={{ width:"56px", height:"56px", borderRadius:"16px", background:"linear-gradient(135deg,#00ff88,#0070ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"24px", margin:"0 auto 14px", boxShadow:"0 0 32px rgba(0,255,136,0.42)" }}>🛡️</div>
            <h2 style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"1.35rem", fontWeight:700, color:"#e2e8f0", marginBottom:"6px" }}>{mode === "login" ? "Welcome Back" : "Create Account"}</h2>
            <p style={{ color:"rgba(255,255,255,0.33)", fontSize:"0.85rem" }}>{mode === "login" ? "Login to ScamShield NG" : "Start protecting yourself for free"}</p>
          </div>

          <div style={{ display:"flex", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:"10px", padding:"4px", marginBottom:"28px" }}>
            {["login","signup"].map(m => (
              <button key={m} onClick={() => { setMode(m); setError(""); }} style={{
                flex:1, padding:"10px", border:"none", borderRadius:"8px", cursor:"pointer",
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.88rem", fontWeight:mode===m?600:400,
                background:mode===m?"linear-gradient(135deg,rgba(0,255,136,0.2),rgba(0,204,255,0.15))":"transparent",
                color:mode===m?"#00ff88":"rgba(255,255,255,0.32)", transition:"all 0.2s",
              }}>{m === "login" ? "Login" : "Sign Up"}</button>
            ))}
          </div>

          <div style={{ display:"flex", flexDirection:"column", gap:"14px", marginBottom:"18px" }}>
            {mode === "signup" && (
              <div>
                <label style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.38)", letterSpacing:"1.5px", fontFamily:"'JetBrains Mono',monospace", display:"block", marginBottom:"6px" }}>FULL NAME</label>
                <input type="text" placeholder="e.g. Nzeribe Divine" value={form.name} onChange={set("name")} style={iStyle}
                  onFocus={e=>e.target.style.borderColor="rgba(0,255,136,0.5)"}
                  onBlur={e=>e.target.style.borderColor="rgba(255,255,255,0.1)"} />
              </div>
            )}
            <div>
              <label style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.38)", letterSpacing:"1.5px", fontFamily:"'JetBrains Mono',monospace", display:"block", marginBottom:"6px" }}>EMAIL ADDRESS</label>
              <input type="email" placeholder="your@email.com" value={form.email} onChange={set("email")} style={iStyle}
                onFocus={e=>e.target.style.borderColor="rgba(0,255,136,0.5)"}
                onBlur={e=>e.target.style.borderColor="rgba(255,255,255,0.1)"} />
            </div>
            <div>
              <label style={{ fontSize:"0.72rem", color:"rgba(255,255,255,0.38)", letterSpacing:"1.5px", fontFamily:"'JetBrains Mono',monospace", display:"block", marginBottom:"6px" }}>PASSWORD</label>
              <input type="password" placeholder="Min. 6 characters" value={form.password} onChange={set("password")} style={iStyle}
                onFocus={e=>e.target.style.borderColor="rgba(0,255,136,0.5)"}
                onBlur={e=>e.target.style.borderColor="rgba(255,255,255,0.1)"}
                onKeyDown={e=>e.key==="Enter"&&submit()} />
            </div>
          </div>

          {error && <div style={{ padding:"10px 14px", background:"rgba(255,45,85,0.1)", border:"1px solid rgba(255,45,85,0.3)", borderRadius:"9px", color:"#ff2d55", fontSize:"0.82rem", marginBottom:"16px" }}>⚠ {error}</div>}

          <button onClick={submit} disabled={loading} style={{
            width:"100%", padding:"16px", border:"none", borderRadius:"12px",
            cursor:loading?"not-allowed":"pointer",
            fontFamily:"'Orbitron',sans-serif", fontSize:"0.9rem", fontWeight:700, letterSpacing:"1.5px",
            background:loading?"rgba(255,255,255,0.06)":"linear-gradient(135deg,#00ff88,#00ccff)",
            color:loading?"rgba(255,255,255,0.25)":"#000",
            boxShadow:loading?"none":"0 0 28px rgba(0,255,136,0.38)",
            transition:"all 0.3s",
            display:"flex", alignItems:"center", justifyContent:"center", gap:"10px",
          }}>
            {loading && <span style={{ width:"15px", height:"15px", border:"2px solid rgba(0,0,0,0.3)", borderTopColor:"#000", borderRadius:"50%", animation:"spin 0.8s linear infinite", display:"inline-block" }} />}
            {loading ? "AUTHENTICATING..." : mode==="login" ? "LOGIN" : "CREATE ACCOUNT"}
          </button>

          <div style={{ textAlign:"center", margin:"18px 0 0", color:"rgba(255,255,255,0.25)", fontSize:"0.82rem" }}>
            {mode==="login" ? "No account? " : "Have an account? "}
            <button onClick={() => { setMode(mode==="login"?"signup":"login"); setError(""); }} style={{ background:"none", border:"none", color:"#00ff88", cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.82rem", fontWeight:600 }}>
              {mode==="login" ? "Sign up free →" : "Login →"}
            </button>
          </div>

          {mode==="signup" && (
            <div style={{ marginTop:"16px", background:"rgba(0,255,136,0.06)", border:"1px solid rgba(0,255,136,0.16)", borderRadius:"9px", padding:"12px", textAlign:"center" }}>
              <div style={{ color:"#00ff88", fontSize:"0.75rem", fontFamily:"'JetBrains Mono',monospace", letterSpacing:"1px" }}>✓ FREE PLAN · 10 Scans/Day · No Card Required</div>
            </div>
          )}
        </div>
      </div>
      <style>{`@keyframes spin{from{transform:rotate(0)}to{transform:rotate(360deg)}}*{box-sizing:border-box;}`}</style>
    </div>
  );
}