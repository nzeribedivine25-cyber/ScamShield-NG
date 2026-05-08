import { useState, useEffect, useRef } from "react";

const S = `
  @keyframes fadeUp { from { opacity:0; transform:translateY(28px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes pulse { 0%,100% { opacity:1; } 50% { opacity:0.35; } }
  @keyframes shimmer { 0% { background-position:-200% center; } 100% { background-position:200% center; } }
  @keyframes glow { 0%,100% { box-shadow:0 0 24px rgba(0,255,136,0.35); } 50% { box-shadow:0 0 55px rgba(0,255,136,0.75),0 0 110px rgba(0,255,136,0.18); } }
  @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-14px); } }
  @keyframes scanline { 0% { transform:translateY(-100%); } 100% { transform:translateY(100vh); } }
  @keyframes countUp { from { opacity:0; transform:scale(0.4); } to { opacity:1; transform:scale(1); } }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:#020508; overflow-x:hidden; }
  ::-webkit-scrollbar { width:3px; }
  ::-webkit-scrollbar-thumb { background:rgba(0,255,136,0.4); border-radius:2px; }
  ::selection { background:rgba(0,255,136,0.3); color:#fff; }
  .nav-link:hover { color:#00ff88 !important; }
  .feat-card:hover { border-color:rgba(0,255,136,0.35) !important; transform:translateY(-5px) !important; }
  .footer-link:hover { color:#00ff88 !important; }
`;

export default function Landing({ navigate }) {
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const BG = (
    <>
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        background:`radial-gradient(ellipse 80% 60% at 50% -10%, rgba(0,255,136,0.07) 0%, transparent 60%),
          radial-gradient(ellipse 50% 40% at 92% 50%, rgba(0,112,255,0.05) 0%, transparent 50%),
          radial-gradient(ellipse 40% 30% at 8% 80%, rgba(124,58,237,0.04) 0%, transparent 50%)` }} />
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        backgroundImage:`linear-gradient(rgba(0,255,136,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.022) 1px,transparent 1px)`,
        backgroundSize:"60px 60px" }} />
      <div style={{ position:"fixed", top:0, left:0, right:0, height:"2px", zIndex:0, pointerEvents:"none",
        background:"linear-gradient(90deg,transparent,rgba(0,255,136,0.14),transparent)",
        animation:"scanline 9s linear infinite" }} />
    </>
  );

  return (
    <div style={{ minHeight:"100vh", background:"#020508", fontFamily:"'Space Grotesk',sans-serif", color:"#e2e8f0", overflowX:"hidden" }}>
      <style>{S}</style>
      {BG}

      <div style={{ position:"relative", zIndex:1 }}>

        {/* ── NAVBAR ── */}
        <nav style={{
          display:"flex", alignItems:"center", justifyContent:"space-between",
          padding:"0 48px", height:"68px",
          background:"rgba(2,5,8,0.92)", backdropFilter:"blur(24px)",
          borderBottom:"1px solid rgba(255,255,255,0.06)",
          position:"sticky", top:0, zIndex:100,
        }}>
          <div style={{ display:"flex", alignItems:"center", gap:"10px", cursor:"pointer" }} onClick={() => navigate("landing")}>
            <div style={{
              width:"38px", height:"38px", borderRadius:"11px",
              background:"linear-gradient(135deg,#00ff88,#0070ff)",
              display:"flex", alignItems:"center", justifyContent:"center",
              fontSize:"17px", boxShadow:"0 0 18px rgba(0,255,136,0.45)",
            }}>🛡️</div>
            <span style={{
              fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:"1.05rem", letterSpacing:"0.5px",
              background:"linear-gradient(90deg,#00ff88,#00ccff)",
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent",
            }}>ScamShield NG</span>
          </div>

          <div style={{ display:"flex", alignItems:"center", gap:"30px" }}>
            {[["Home","landing"],["Pricing","pricing"]].map(([l,p]) => (
              <button key={l} className="nav-link" onClick={() => navigate(p)} style={{
                background:"none", border:"none", color:"rgba(255,255,255,0.5)",
                cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif",
                fontSize:"0.9rem", fontWeight:500, transition:"color 0.2s",
              }}>{l}</button>
            ))}
          </div>

          <div style={{ display:"flex", gap:"10px" }}>
            <button onClick={() => navigate("auth")} style={{
              padding:"9px 20px", background:"transparent",
              border:"1px solid rgba(255,255,255,0.18)", borderRadius:"9px",
              color:"rgba(255,255,255,0.65)", cursor:"pointer",
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.88rem", transition:"all 0.2s",
            }}>Login</button>
            <button onClick={() => navigate("auth")} style={{
              padding:"9px 22px",
              background:"linear-gradient(135deg,#00ff88,#00ccff)",
              border:"none", borderRadius:"9px", color:"#000",
              cursor:"pointer", fontWeight:700,
              fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.88rem",
              boxShadow:"0 0 22px rgba(0,255,136,0.35)", transition:"all 0.2s",
            }}>Get Started Free</button>
          </div>
        </nav>

        {/* ── HERO ── */}
        <section className="hero-section" style={{ padding:"110px 48px 90px", textAlign:"center", maxWidth:"920px", margin:"0 auto" }}>
          <div style={{
            display:"inline-flex", alignItems:"center", gap:"8px",
            background:"rgba(0,255,136,0.08)", border:"1px solid rgba(0,255,136,0.25)",
            borderRadius:"100px", padding:"6px 18px", marginBottom:"30px",
            fontSize:"0.7rem", color:"#00ff88", letterSpacing:"2px",
            fontFamily:"'JetBrains Mono',monospace", animation:"fadeIn 0.8s ease",
          }}>
            <span style={{ width:"6px", height:"6px", borderRadius:"50%", background:"#00ff88", animation:"pulse 2s infinite", display:"inline-block" }} />
            POWERED BY NIBSS · INTERPOL · UNODC DATA
          </div>

          <h1 className="hero-title" style={{
            fontFamily:"'Orbitron',sans-serif",
            fontSize:"clamp(2.2rem,6vw,3.8rem)", fontWeight:900,
            lineHeight:1.1, marginBottom:"26px",
            animation:"fadeUp 0.8s ease 0.15s both",
          }}>
            <span style={{
              background:"linear-gradient(90deg,#00ff88 0%,#00ccff 50%,#7c3aed 100%)",
              backgroundSize:"200% auto", WebkitBackgroundClip:"text",
              WebkitTextFillColor:"transparent", animation:"shimmer 4s linear infinite",
            }}>Protect Nigerians</span>
            <br />
            <span style={{ color:"#e2e8f0" }}>From Digital Scams</span>
          </h1>

          <p className="hero-subtitle" style={{
            fontSize:"1.08rem", color:"rgba(255,255,255,0.52)", lineHeight:1.85,
            maxWidth:"580px", margin:"0 auto 44px",
            animation:"fadeUp 0.8s ease 0.3s both",
          }}>
            Nigeria lost <strong style={{ color:"#00ff88" }}>₦1.1 trillion</strong> to cybercrime in 7 years.
            ScamShield NG uses AI trained on real Nigerian threat intelligence to detect scams
            before you become a victim.
          </p>

          <div className="hero-buttons" style={{ display:"flex", gap:"14px", justifyContent:"center", flexWrap:"wrap", animation:"fadeUp 0.8s ease 0.45s both" }}>
            <button onClick={() => navigate("auth")} style={{
              padding:"17px 40px",
              background:"linear-gradient(135deg,#00ff88,#00ccff)",
              border:"none", borderRadius:"13px", color:"#000",
              fontWeight:700, fontSize:"1rem", cursor:"pointer",
              fontFamily:"'Orbitron',sans-serif", letterSpacing:"1.5px",
              boxShadow:"0 0 35px rgba(0,255,136,0.45),0 8px 32px rgba(0,0,0,0.3)",
              animation:"glow 3s ease infinite",
            }}>Start Free →</button>
            <button onClick={() => navigate("pricing")} style={{
              padding:"17px 40px", background:"rgba(255,255,255,0.05)",
              border:"1px solid rgba(255,255,255,0.15)", borderRadius:"13px",
              color:"#e2e8f0", fontWeight:600, fontSize:"1rem", cursor:"pointer",
              fontFamily:"'Space Grotesk',sans-serif",
            }}>View Pricing</button>
          </div>

          <div className="hero-badges" style={{ marginTop:"44px", display:"flex", justifyContent:"center", gap:"28px", flexWrap:"wrap", animation:"fadeUp 0.8s ease 0.6s both" }}>
            {["NIBSS Verified","INTERPOL Intelligence","UNODC Research","MITRE ATT&CK"].map(b => (
              <div key={b} style={{ display:"flex", alignItems:"center", gap:"7px", color:"rgba(255,255,255,0.28)", fontSize:"0.77rem", fontFamily:"'JetBrains Mono',monospace" }}>
                <span style={{ color:"#00ff88" }}>✓</span>{b}
              </div>
            ))}
          </div>
        </section>

        {/* ── STATS ── */}
        <section ref={statsRef} style={{
          padding:"64px 48px",
          background:"rgba(0,255,136,0.03)",
          borderTop:"1px solid rgba(0,255,136,0.1)", borderBottom:"1px solid rgba(0,255,136,0.1)",
        }}>
          <div className="stats-grid" style={{ maxWidth:"1000px", margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"36px", textAlign:"center" }}>
            {[
              { v:"₦1.1T", l:"Lost to cybercrime 2017–2023", c:"#ff2d55", s:"UNODC 2025" },
              { v:"62,901", l:"Social engineering cases 2023", c:"#ffd60a", s:"NIBSS 2023" },
              { v:"#3", l:"Nigeria's rank in Africa cyberattacks", c:"#00ccff", s:"INTERPOL 2025" },
              { v:"34%", l:"Of cyber incidents are phishing", c:"#00ff88", s:"INTERPOL 2025" },
            ].map(stat => (
              <div key={stat.l} style={{ animation: statsVisible ? "countUp 0.7s ease both" : "none" }}>
                <div style={{
                  fontFamily:"'Orbitron',sans-serif",
                  fontSize:"clamp(1.8rem,4vw,2.6rem)", fontWeight:900,
                  color:stat.c, textShadow:`0 0 24px ${stat.c}60`, marginBottom:"10px",
                }}>{stat.v}</div>
                <div style={{ color:"rgba(255,255,255,0.52)", fontSize:"0.87rem", lineHeight:1.55, marginBottom:"6px" }}>{stat.l}</div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.63rem", color:"rgba(255,255,255,0.2)", letterSpacing:"1px" }}>Source: {stat.s}</div>
              </div>
            ))}
          </div>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="section-pad" style={{ padding:"96px 48px", maxWidth:"1040px", margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"60px" }}>
            <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"#00ff88", letterSpacing:"3px", marginBottom:"12px" }}>◈ HOW IT WORKS</div>
            <h2 className="section-title" style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"clamp(1.5rem,4vw,2.2rem)", fontWeight:700, color:"#e2e8f0" }}>Detect Scams in 3 Steps</h2>
          </div>
          <div className="how-it-works-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))", gap:"22px" }}>
            {[
              { n:"01", icon:"📋", t:"Paste the Message", d:"Copy any suspicious SMS, WhatsApp message, or email you received and paste it into ScamShield NG.", c:"#00ff88" },
              { n:"02", icon:"🧠", t:"AI Analyzes It", d:"Our AI cross-references your message against documented Nigerian scam patterns from NIBSS, INTERPOL, and UNODC data.", c:"#00ccff" },
              { n:"03", icon:"🛡️", t:"Get Your Verdict", d:"Receive an instant SCAM / SUSPICIOUS / SAFE verdict with confidence score, tactic breakdown, and safety tips.", c:"#7c3aed" },
            ].map(s => (
              <div key={s.n} style={{
                background:"linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))",
                border:`1px solid ${s.c}22`, borderTop:`3px solid ${s.c}`,
                borderRadius:"18px", padding:"30px", position:"relative", overflow:"hidden",
              }}>
                <div style={{ position:"absolute", top:"14px", right:"18px", fontFamily:"'Orbitron',sans-serif", fontSize:"3.2rem", fontWeight:900, color:`${s.c}10`, lineHeight:1 }}>{s.n}</div>
                <div style={{ fontSize:"2rem", marginBottom:"16px" }}>{s.icon}</div>
                <h3 style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.92rem", fontWeight:700, color:"#e2e8f0", marginBottom:"12px", letterSpacing:"0.5px" }}>{s.t}</h3>
                <p style={{ color:"rgba(255,255,255,0.48)", fontSize:"0.87rem", lineHeight:1.75 }}>{s.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="section-pad" style={{ padding:"80px 48px", background:"rgba(255,255,255,0.015)", borderTop:"1px solid rgba(255,255,255,0.06)", borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ maxWidth:"1040px", margin:"0 auto" }}>
            <div style={{ textAlign:"center", marginBottom:"56px" }}>
              <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"#00ccff", letterSpacing:"3px", marginBottom:"12px" }}>◈ FEATURES</div>
              <h2 style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"clamp(1.5rem,4vw,2.2rem)", fontWeight:700, color:"#e2e8f0" }}>Built for Nigeria's Threat Landscape</h2>
            </div>
            <div className="features-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))", gap:"16px" }}>
              {[
                { icon:"🧠", t:"AI-Powered Detection", d:"Gemini AI trained on real Nigerian scam patterns detects threats other tools miss.", c:"#00ff88" },
                { icon:"🇳🇬", t:"Nigerian Threat Database", d:"Built on NIBSS, INTERPOL, and UNODC data — specific to how scammers target Nigerians.", c:"#00ccff" },
                { icon:"🎯", t:"MITRE ATT&CK Framework", d:"Every threat mapped to the globally recognized SOC analyst standard.", c:"#7c3aed" },
                { icon:"📊", t:"Analysis History", d:"Track every analyzed message with full verdict history and session statistics.", c:"#ffd60a" },
                { icon:"💡", t:"Safety Recommendations", d:"Get specific, actionable Nigerian-context safety tips after every analysis.", c:"#fb923c" },
                { icon:"📱", t:"Multi-Platform Coverage", d:"Detects scams from SMS, WhatsApp, Email, Telegram, Facebook and more.", c:"#ff2d55" },
              ].map(f => (
                <div key={f.t} className="feat-card" style={{
                  background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)",
                  borderRadius:"15px", padding:"24px", transition:"all 0.3s ease",
                }}>
                  <div style={{ width:"46px", height:"46px", borderRadius:"13px", background:`${f.c}14`, border:`1px solid ${f.c}28`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"21px", marginBottom:"16px" }}>{f.icon}</div>
                  <h3 style={{ fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.97rem", fontWeight:600, color:"#e2e8f0", marginBottom:"9px" }}>{f.t}</h3>
                  <p style={{ color:"rgba(255,255,255,0.43)", fontSize:"0.85rem", lineHeight:1.75 }}>{f.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ── */}
        <section style={{ padding:"90px 48px", maxWidth:"1040px", margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:"56px" }}>
            <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"#ffd60a", letterSpacing:"3px", marginBottom:"12px" }}>◈ TESTIMONIALS</div>
            <h2 style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"clamp(1.5rem,4vw,2.2rem)", fontWeight:700, color:"#e2e8f0" }}>Trusted Across Nigeria</h2>
          </div>
          <div className="testimonials-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:"20px" }}>
            {[
              { name:"Chioma O.", loc:"Lagos", role:"Bank Customer", text:"My mother received a fake GTBank alert. I pasted it into ScamShield NG and it flagged it SCAM at 97% confidence. Saved her ₦80,000.", avatar:"👩🏾", c:"#00ff88" },
              { name:"Emeka N.", loc:"Abuja", role:"Parent", text:"My son was about to send his JAMB logins to a scammer. ScamShield detected it as JAMB/WAEC Scam instantly. Every Nigerian student needs this.", avatar:"👨🏿", c:"#00ccff" },
              { name:"Fatima B.", loc:"Kano", role:"Business Owner", text:"We received a fake CBN regulatory notice. ScamShield classified it correctly as Government Impersonation and explained exactly what tactic was used.", avatar:"👩🏾‍💼", c:"#7c3aed" },
            ].map(t => (
              <div key={t.name} style={{ background:"rgba(255,255,255,0.03)", border:`1px solid ${t.c}1e`, borderRadius:"17px", padding:"24px" }}>
                <div style={{ display:"flex", gap:"4px", marginBottom:"14px" }}>{[1,2,3,4,5].map(s => <span key={s} style={{ color:"#ffd60a", fontSize:"13px" }}>★</span>)}</div>
                <p style={{ color:"rgba(255,255,255,0.58)", fontSize:"0.9rem", lineHeight:1.75, marginBottom:"20px", fontStyle:"italic" }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:"12px" }}>
                  <div style={{ width:"42px", height:"42px", borderRadius:"50%", background:`${t.c}1a`, border:`1px solid ${t.c}38`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"20px" }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight:600, fontSize:"0.9rem", color:"#e2e8f0" }}>{t.name}</div>
                    <div style={{ fontSize:"0.74rem", color:"rgba(255,255,255,0.32)" }}>{t.role} · {t.loc}, Nigeria</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── CTA ── */}
        <section style={{
          padding:"100px 48px",
          background:"linear-gradient(135deg,rgba(0,255,136,0.06),rgba(0,112,255,0.06))",
          borderTop:"1px solid rgba(0,255,136,0.15)", borderBottom:"1px solid rgba(0,255,136,0.15)",
          textAlign:"center",
        }}>
          <div style={{ maxWidth:"580px", margin:"0 auto" }}>
            <div style={{ fontSize:"3rem", marginBottom:"20px", animation:"float 4s ease infinite" }}>🛡️</div>
            <h2 style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"clamp(1.6rem,4vw,2.6rem)", fontWeight:900, color:"#e2e8f0", marginBottom:"16px", lineHeight:1.2 }}>
              Start Protecting Yourself
              <span style={{ background:"linear-gradient(90deg,#00ff88,#00ccff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}> Today</span>
            </h2>
            <p style={{ color:"rgba(255,255,255,0.48)", fontSize:"1rem", lineHeight:1.75, marginBottom:"38px" }}>
              Join Nigerians using ScamShield NG to detect and avoid digital scams. Free to start — no card required.
            </p>
            <div className="cta-buttons" style={{ display:"flex", gap:"14px", justifyContent:"center", flexWrap:"wrap" }}>
             <button onClick={() => navigate("auth")} style={{
                padding:"18px 44px",
                background:"linear-gradient(135deg,#00ff88,#00ccff)",
                border:"none", borderRadius:"13px", color:"#000",
                fontWeight:700, fontSize:"1rem", cursor:"pointer",
                fontFamily:"'Orbitron',sans-serif", letterSpacing:"1.5px",
                boxShadow:"0 0 40px rgba(0,255,136,0.45)",
              }}>Get Started Free</button>
              <button onClick={() => navigate("pricing")} style={{
                padding:"18px 44px", background:"transparent",
                border:"1px solid rgba(255,255,255,0.2)", borderRadius:"13px",
                color:"#e2e8f0", fontWeight:600, fontSize:"1rem", cursor:"pointer",
                fontFamily:"'Space Grotesk',sans-serif",
              }}>See Pricing →</button>
            </div>
          </div>
        </section>

        {/* ── FOOTER ── */}
        <footer style={{ padding:"52px 48px 30px", borderTop:"1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ maxWidth:"1040px", margin:"0 auto" }}>
            <div className="footer-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))", gap:"40px", marginBottom:"40px" }}>
              <div>
                <div  className="footer-bottom" style={{ display:"flex", alignItems:"center", gap:"8px", marginBottom:"14px" }}>
                  <span style={{ fontSize:"18px" }}>🛡️</span>
                  <span style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:"0.9rem", background:"linear-gradient(90deg,#00ff88,#00ccff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>ScamShield NG</span>
                </div>
                <p style={{ color:"rgba(255,255,255,0.28)", fontSize:"0.82rem", lineHeight:1.75 }}>AI-powered scam detection built for Nigerians, powered by verified threat intelligence.</p>
              </div>
              <div>
                <div style={{ fontWeight:600, fontSize:"0.82rem", color:"#e2e8f0", marginBottom:"14px", letterSpacing:"1px" }}>PRODUCT</div>
                {["Features","How it Works"].map(l => <div key={l} className="footer-link" style={{ color:"rgba(255,255,255,0.32)", fontSize:"0.84rem", marginBottom:"10px", cursor:"pointer", transition:"color 0.2s" }}>{l}</div>)}
                <div className="footer-link" onClick={() => navigate("pricing")} style={{ color:"rgba(255,255,255,0.32)", fontSize:"0.84rem", marginBottom:"10px", cursor:"pointer", transition:"color 0.2s" }}>Pricing</div>
              </div>
              <div>
                <div style={{ fontWeight:600, fontSize:"0.82rem", color:"#e2e8f0", marginBottom:"14px", letterSpacing:"1px" }}>DATA SOURCES</div>
                {["NIBSS 2023","INTERPOL 2025","UNODC 2025","Community Survey"].map(l => <div key={l} style={{ color:"rgba(255,255,255,0.3)", fontSize:"0.78rem", marginBottom:"10px", fontFamily:"'JetBrains Mono',monospace" }}>{l}</div>)}
              </div>
              <div>
                <div style={{ fontWeight:600, fontSize:"0.82rem", color:"#e2e8f0", marginBottom:"14px", letterSpacing:"1px" }}>ACCOUNT</div>
                <div className="footer-link" onClick={() => navigate("auth")} style={{ color:"rgba(255,255,255,0.32)", fontSize:"0.84rem", marginBottom:"10px", cursor:"pointer", transition:"color 0.2s" }}>Login</div>
                <div className="footer-link" onClick={() => navigate("auth")} style={{ color:"rgba(255,255,255,0.32)", fontSize:"0.84rem", marginBottom:"10px", cursor:"pointer", transition:"color 0.2s" }}>Sign Up Free</div>
                <div className="footer-link" onClick={() => navigate("pricing")} style={{ color:"rgba(255,255,255,0.32)", fontSize:"0.84rem", cursor:"pointer", transition:"color 0.2s" }}>Upgrade to Pro</div>
              </div>
            </div>
            <div style={{ borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:"24px", display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:"12px" }}>
              <div style={{ color:"rgba(255,255,255,0.18)", fontSize:"0.76rem", fontFamily:"'JetBrains Mono',monospace" }}>© 2025 ScamShield NG · Nzeribe Divine Chidiebube · UNICAL · DeVine Tech</div>
              <div style={{ color:"rgba(255,255,255,0.18)", fontSize:"0.78rem" }}>🇳🇬 Made in Nigeria</div>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}