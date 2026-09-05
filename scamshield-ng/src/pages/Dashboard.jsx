import { useState, useEffect } from "react";

const GEMINI_API_KEY = import.meta.env.VITE_API_KEY;

const PROMPT = `You are ScamShield NG — an AI cybersecurity system built specifically to detect and expose scam messages targeting Nigerians.

Your detection is powered by real Nigerian cybercrime data:
- NIBSS 2023 Annual Fraud Landscape: ₦17.67 billion lost to fraud; Social Engineering was the #1 technique with 62,901 cases causing ₦8.03 billion in losses; Mobile channel had 34% Fraud Interest Index
- INTERPOL Africa Cyberthreat Assessment 2025: Nigeria is 3rd most targeted country in Africa; phishing accounts for 34% of all cyber incidents; online scams are the #1 cyberthreat in West Africa
- UNODC Nigeria Cybercrime Assessment 2025: Nigeria lost ₦1.1 trillion to cybercrime 2017–2023; romance scams = 50% of cases, investment fraud = 33%, BEC = 8%
- Community-sourced real Nigerian scam messages collected via anonymous research survey

Documented Nigerian scam categories (from NIBSS, INTERPOL, UNODC):
1. Bank Impersonation — fake GTBank, Access Bank, First Bank, Keystone Bank, CBN, NDIC alerts
2. OTP/PIN Theft — urgency-based messages demanding one-time passwords or PINs
3. Prize/Lottery Fraud — fake winnings, promotions, giveaways requiring upfront payment
4. Job Scam — fake employment offers requiring registration fees
5. Government Impersonation — fake CBN, EFCC, JAMB, NCC, INEC messages
6. JAMB/WAEC/NECO Scam — fake result upgrades, admission offers, OTP requests
7. Romance Scam — emotional manipulation leading to money requests or fake emergencies
8. Investment/Crypto Fraud — fake high-return investment, Ponzi, crypto doubling schemes
9. BEC (Business Email Compromise) — impersonating executives or suppliers
10. SIM Swap/Telecom Fraud — fake MTN, Airtel, Glo, 9mobile messages

Real scam messages collected from Nigerian community research survey (anonymized):
- "Please send your WhatsApp OTP immediately to verify your JAMB registration. This message is from the Joint Admissions and Matriculation Board verification team." → JAMB/WAEC/NECO Scam, OTP Theft
- "Kindly provide your account PIN and card details to complete your account verification process." → OTP/PIN Theft, Bank Impersonation
- "Earn guaranteed returns on your investment. Click the link below to get started and secure your financial future today." → Investment/Crypto Fraud
- "Airtel and MTN are currently offering special deals and bonuses to selected customers. Call the number below to claim your offer or dial the code provided." → Government Impersonation, Telecom Fraud
- "My sister was involved in a serious accident and has been rushed to a Federal Medical Centre. Please make an urgent payment to facilitate her treatment immediately." → Romance Scam, Emotional Manipulation
- "Dear Valued Customer, this is a notification from Keystone Bank. We have detected unusual activity on your account. Please send the OTP just delivered to your phone to secure your account." → Bank Impersonation, OTP Theft
- "Your account requires immediate verification. Please click the link below to confirm your details and avoid account suspension." → Bank Impersonation, Phishing Link
- "You will receive a verification code via SMS shortly. Kindly send it back to us to verify and secure your bank account." → OTP/PIN Theft
- "Congratulations! You have won an exclusive prize in our ongoing promotion. Kindly contact us immediately to claim your reward before it expires." → Prize/Lottery Fraud

Use these real examples to calibrate your detection sensitivity to authentic Nigerian scam patterns.

Analyze the message below and respond ONLY in this exact JSON format with no extra text, no markdown, no backticks:
{
  "verdict": "SCAM" or "SUSPICIOUS" or "SAFE",
  "confidence": number between 0 and 100,
  "scam_type": one of the 10 categories above or "None" if safe,
  "tactic": one clear sentence describing the specific manipulation tactic used,
  "explanation": two sentences explaining your analysis using Nigerian context,
  "safety_tip": one specific actionable safety tip for Nigerians,
  "mitre_technique": the closest MITRE ATT&CK social engineering technique name
}

Message to analyze:`;

const STYLES = `
  @keyframes fadeUp { from{opacity:0;transform:translateY(22px);}to{opacity:1;transform:translateY(0);} }
  @keyframes fadeIn { from{opacity:0;}to{opacity:1;} }
  @keyframes pulse { 0%,100%{opacity:1;}50%{opacity:0.35;} }
  @keyframes shimmer { 0%{background-position:-200% center;}100%{background-position:200% center;} }
  @keyframes glow { 0%,100%{box-shadow:0 0 22px rgba(0,255,136,0.32);}50%{box-shadow:0 0 50px rgba(0,255,136,0.72),0 0 100px rgba(0,255,136,0.18);} }
  @keyframes rotate { from{transform:rotate(0);}to{transform:rotate(360deg);} }
  @keyframes scanline { 0%{transform:translateY(-100%);}100%{transform:translateY(100vh);} }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { background:#020508; }
  ::-webkit-scrollbar{width:3px;}
  ::-webkit-scrollbar-thumb{background:rgba(0,255,136,0.4);border-radius:2px;}
  ::selection{background:rgba(0,255,136,0.3);color:#fff;}
  textarea::placeholder{color:rgba(255,255,255,0.18)!important;font-family:'JetBrains Mono',monospace!important;font-size:0.78rem!important;line-height:1.85!important;}
  textarea:focus{outline:none!important;}
`;

export default function Dashboard({ navigate, user, logout }) {
  const [message, setMessage] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("analyze");
  const [stats, setStats] = useState({ total:0, scams:0, suspicious:0, safe:0 });
  const [scanProgress, setScanProgress] = useState(0);

  useEffect(() => {
    if (loading) {
      setScanProgress(0);
      const iv = setInterval(() => {
        setScanProgress(p => { if (p>=90){clearInterval(iv);return 90;} return p+Math.random()*14; });
      }, 180);
      return () => clearInterval(iv);
    } else setScanProgress(100);
  }, [loading]);

  const analyze = async () => {
    if (!message.trim()) return;
    setLoading(true); setResult(null);
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`,
        { method:"POST", headers:{"Content-Type":"application/json"},
          body: JSON.stringify({ contents:[{ parts:[{ text:`${PROMPT}\n\n"${message}"` }] }] }) }
      );
      const data = await res.json();
      const raw = data.candidates[0].content.parts[0].text;
      const parsed = JSON.parse(raw.replace(/```json|```/g,"").trim());
      setResult(parsed);
      setHistory(h => [{ id:Date.now(), message:message.substring(0,55)+(message.length>55?"...":""), verdict:parsed.verdict, scam_type:parsed.scam_type, confidence:parsed.confidence, time:new Date().toLocaleTimeString() }, ...h.slice(0,9)]);
      setStats(s => ({ total:s.total+1, scams:s.scams+(parsed.verdict==="SCAM"?1:0), suspicious:s.suspicious+(parsed.verdict==="SUSPICIOUS"?1:0), safe:s.safe+(parsed.verdict==="SAFE"?1:0) }));
    } catch { setResult({ error:"Analysis failed. Check your API key or internet connection." }); }
    setLoading(false);
  };

  const vc = v => v==="SCAM"?"#ff2d55":v==="SUSPICIOUS"?"#ffd60a":"#00ff88";
  const vg = v => v==="SCAM"?"linear-gradient(135deg,rgba(255,45,85,0.14),rgba(255,45,85,0.05))":v==="SUSPICIOUS"?"linear-gradient(135deg,rgba(255,214,10,0.14),rgba(255,214,10,0.05))":"linear-gradient(135deg,rgba(0,255,136,0.14),rgba(0,255,136,0.05))";
  const vi = v => v==="SCAM"?"🚨":v==="SUSPICIOUS"?"⚠️":"✅";

  return (
    <div style={{ minHeight:"100vh", background:"#020508", fontFamily:"'Space Grotesk',sans-serif", color:"#e2e8f0" }}>
      <style>{STYLES}</style>

      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        background:`radial-gradient(ellipse 80% 60% at 50% -10%,rgba(0,255,136,0.07) 0%,transparent 60%),
          radial-gradient(ellipse 50% 40% at 92% 50%,rgba(0,112,255,0.05) 0%,transparent 50%)` }} />
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none",
        backgroundImage:"linear-gradient(rgba(0,255,136,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.022) 1px,transparent 1px)",
        backgroundSize:"60px 60px" }} />
      <div style={{ position:"fixed", top:0, left:0, right:0, height:"2px", zIndex:0, pointerEvents:"none",
        background:"linear-gradient(90deg,transparent,rgba(0,255,136,0.14),transparent)",
        animation:"scanline 9s linear infinite" }} />

      {/* ── NAVBAR ── */}
      <nav style={{
        display:"flex", alignItems:"center", justifyContent:"space-between",
        padding:"0 32px", height:"66px",
        background:"rgba(2,5,8,0.92)", backdropFilter:"blur(24px)",
        borderBottom:"1px solid rgba(255,255,255,0.06)",
        position:"sticky", top:0, zIndex:100,
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px", cursor:"pointer" }} onClick={() => navigate("landing")}>
          <div style={{ width:"36px", height:"36px", borderRadius:"10px", background:"linear-gradient(135deg,#00ff88,#0070ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", boxShadow:"0 0 16px rgba(0,255,136,0.42)" }}>🛡️</div>
          <span style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:"1rem", background:"linear-gradient(90deg,#00ff88,#00ccff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>ScamShield NG</span>
        </div>

        <div style={{ display:"flex", alignItems:"center", gap:"8px" }}>
          <button onClick={() => navigate("pricing")} style={{ background:"none", border:"none", color:"rgba(255,255,255,0.4)", cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.84rem", padding:"6px 12px" }}>Pricing</button>

          {user && (
            <div style={{ display:"flex", alignItems:"center", gap:"10px", background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"100px", padding:"5px 14px 5px 5px" }}>
              <div style={{ width:"30px", height:"30px", borderRadius:"50%", background:"linear-gradient(135deg,#00ff88,#00ccff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"13px", fontWeight:700, color:"#000", fontFamily:"'Orbitron',sans-serif" }}>
                {user.name?.[0]?.toUpperCase() || "U"}
              </div>
              <div>
                <div style={{ fontSize:"0.82rem", fontWeight:600, color:"#e2e8f0", lineHeight:1.2 }}>{user.name}</div>
                <div style={{ fontSize:"0.65rem", color:"#00ff88", fontFamily:"'JetBrains Mono',monospace", letterSpacing:"0.5px" }}>{user.plan?.toUpperCase()} PLAN</div>
              </div>
            </div>
          )}

          <button onClick={logout} style={{ padding:"8px 16px", background:"rgba(255,45,85,0.1)", border:"1px solid rgba(255,45,85,0.25)", borderRadius:"8px", color:"#ff2d55", cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.82rem", fontWeight:600 }}>Logout</button>
        </div>
      </nav>

      <div style={{ position:"relative", zIndex:1, maxWidth:"820px", margin:"0 auto", padding:"32px 20px 80px" }}>

        {/* Header */}
        <div className="dashboard-header" style={{ textAlign:"center", padding:"32px 0 36px", animation:"fadeUp 0.7s ease" }}>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"14px", marginBottom:"12px" }}>
            <div style={{ width:"50px", height:"50px", borderRadius:"14px", background:"linear-gradient(135deg,#00ff88,#00b0ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"23px", animation:"glow 3s ease infinite" }}>🛡️</div>
            <h1 style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"clamp(1.7rem,4vw,2.6rem)", fontWeight:900, background:"linear-gradient(90deg,#00ff88 0%,#00ccff 40%,#7c3aed 100%)", backgroundSize:"200% auto", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", animation:"shimmer 4s linear infinite", letterSpacing:"1px", lineHeight:1 }}>ScamShield NG</h1>
          </div>
          <p style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.78rem", color:"rgba(255,255,255,0.3)", letterSpacing:"2.5px", textTransform:"uppercase" }}>AI-Powered Scam Detection for Nigerians</p>

          {stats.total > 0 && (
            <div className="dashboard-stats" style={{ display:"flex", justifyContent:"center", gap:"12px", marginTop:"24px", flexWrap:"wrap" }}>
              {[["Analyzed",stats.total,"#00ccff"],["Scams",stats.scams,"#ff2d55"],["Suspicious",stats.suspicious,"#ffd60a"],["Safe",stats.safe,"#00ff88"]].map(([l,v,c]) => (
                <div key={l} style={{ background:"rgba(255,255,255,0.04)", border:`1px solid ${c}28`, borderRadius:"10px", padding:"10px 18px", textAlign:"center" }}>
                  <div style={{ fontSize:"1.5rem", fontWeight:700, color:c, fontFamily:"'Orbitron',sans-serif" }}>{v}</div>
                  <div style={{ fontSize:"0.63rem", color:"rgba(255,255,255,0.28)", letterSpacing:"1px", textTransform:"uppercase" }}>{l}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="tab-bar" style={{ display:"flex", gap:"5px", marginBottom:"26px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:"13px", padding:"5px", backdropFilter:"blur(20px)" }}>
          {[["analyze","⬡ Analyze"],["history",`≡ History${history.length>0?` (${history.length})`:""}`],["about","◈ About"]].map(([id,label]) => (
            <button key={id} onClick={() => setActiveTab(id)} style={{
              flex:1, padding:"11px 8px", border:"none", borderRadius:"9px",
              cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif",
              fontWeight:activeTab===id?600:400, fontSize:"0.87rem",
              background:activeTab===id?"linear-gradient(135deg,rgba(0,255,136,0.18),rgba(0,204,255,0.13))":"transparent",
              color:activeTab===id?"#00ff88":"rgba(255,255,255,0.32)",
              borderTop:activeTab===id?"1px solid rgba(0,255,136,0.28)":"1px solid transparent",
              transition:"all 0.22s",
            }}>{label}</button>
          ))}
        </div>

        {/* ── ANALYZE TAB ── */}
        {activeTab === "analyze" && (
          <div style={{ animation:"fadeUp 0.4s ease" }}>
            <div style={{ background:"linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))", border:"1px solid rgba(255,255,255,0.09)", borderRadius:"20px", padding:"26px", backdropFilter:"blur(20px)", boxShadow:"0 20px 60px rgba(0,0,0,0.4),inset 0 1px 0 rgba(255,255,255,0.05)" }}>
              <div style={{ display:"flex", alignItems:"center", gap:"9px", marginBottom:"14px" }}>
                <div style={{ width:"7px", height:"7px", borderRadius:"50%", background:"#00ff88", animation:"pulse 2s infinite" }} />
                <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"rgba(255,255,255,0.38)", letterSpacing:"2px", textTransform:"uppercase" }}>Message Input Terminal</span>
              </div>

              <div style={{ background:"rgba(0,0,0,0.42)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:"12px", overflow:"hidden" }}>
                <div style={{ background:"rgba(255,255,255,0.04)", padding:"10px 16px", display:"flex", alignItems:"center", gap:"7px", borderBottom:"1px solid rgba(255,255,255,0.06)" }}>
                  {["#ff5f57","#febc2e","#28c840"].map(c => <div key={c} style={{ width:"10px", height:"10px", borderRadius:"50%", background:c, opacity:0.8 }} />)}
                  <span style={{ marginLeft:"8px", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.68rem", color:"rgba(255,255,255,0.22)", letterSpacing:"1px" }}>scamshield-ng ~ analyze</span>
                </div>
                <textarea className="terminal-textarea" rows={7} value={message} onChange={e=>setMessage(e.target.value)}
                  placeholder={`// Paste suspicious message here\n// Examples:\n// "Dear GTBank customer, your BVN has been flagged..."\n// "Congratulations! You won ₦5,000,000..."\n// "Send your JAMB OTP to verify registration..."`}
                  style={{ width:"100%", padding:"20px", background:"transparent", border:"none", color:"#e2e8f0", fontSize:"0.9rem", resize:"vertical", fontFamily:"'JetBrains Mono',monospace", lineHeight:"1.85", outline:"none" }} />
              </div>

              {loading && (
                <div style={{ marginTop:"14px" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.68rem", color:"rgba(255,255,255,0.35)", marginBottom:"6px", letterSpacing:"1px" }}>
                    <span>SCANNING MESSAGE...</span><span>{Math.round(scanProgress)}%</span>
                  </div>
                  <div style={{ background:"rgba(255,255,255,0.06)", borderRadius:"4px", height:"3px" }}>
                    <div style={{ height:"100%", borderRadius:"4px", background:"linear-gradient(90deg,#00ff88,#00ccff)", width:`${scanProgress}%`, transition:"width 0.2s ease", boxShadow:"0 0 10px rgba(0,255,136,0.55)" }} />
                  </div>
                </div>
              )}

              <button onClick={analyze} disabled={loading||!message.trim()} style={{
                width:"100%", marginTop:"16px", padding:"18px", border:"none", borderRadius:"12px",
                fontSize:"0.92rem", fontWeight:700, fontFamily:"'Orbitron',sans-serif", letterSpacing:"2px",
                cursor:loading||!message.trim()?"not-allowed":"pointer",
                background:loading||!message.trim()?"rgba(255,255,255,0.05)":"linear-gradient(135deg,#00ff88,#00ccff)",
                color:loading||!message.trim()?"rgba(255,255,255,0.18)":"#000",
                boxShadow:loading||!message.trim()?"none":"0 0 32px rgba(0,255,136,0.42),0 8px 32px rgba(0,0,0,0.3)",
                transition:"all 0.3s ease", display:"flex", alignItems:"center", justifyContent:"center", gap:"12px",
              }}>
                {loading && <span style={{ width:"16px", height:"16px", border:"2px solid rgba(0,0,0,0.3)", borderTopColor:"#000", borderRadius:"50%", animation:"rotate 0.8s linear infinite", display:"inline-block" }} />}
                {loading ? "ANALYZING THREAT..." : "ANALYZE MESSAGE"}
              </button>
            </div>

            {result && !result.error && (
              <div style={{ marginTop:"22px", background:vg(result.verdict), border:`1px solid ${vc(result.verdict)}40`, borderRadius:"20px", overflow:"hidden", animation:"fadeUp 0.5s ease", boxShadow:`0 0 60px ${vc(result.verdict)}14,0 20px 60px rgba(0,0,0,0.4)` }}>
                <div style={{ padding:"32px 28px 24px", background:`linear-gradient(135deg,${vc(result.verdict)}14,transparent)`, borderBottom:`1px solid ${vc(result.verdict)}1e`, textAlign:"center" }}>
                  <div style={{ fontSize:"3rem", marginBottom:"12px" }}>{vi(result.verdict)}</div>
                  <div className="verdict-text" style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"2.1rem", fontWeight:900, color:vc(result.verdict), letterSpacing:"6px", textShadow:`0 0 32px ${vc(result.verdict)}80`, marginBottom:"16px" }}>{result.verdict}</div>
                  <div className="confidence-bar" style={{ maxWidth:"260px", margin:"0 auto" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"rgba(255,255,255,0.38)", marginBottom:"7px" }}>
                      <span>CONFIDENCE SCORE</span><span style={{ color:vc(result.verdict), fontWeight:700 }}>{result.confidence}%</span>
                    </div>
                    <div style={{ background:"rgba(255,255,255,0.07)", borderRadius:"8px", height:"8px", overflow:"hidden" }}>
                      <div style={{ width:`${result.confidence}%`, height:"100%", background:`linear-gradient(90deg,${vc(result.verdict)},${vc(result.verdict)}aa)`, borderRadius:"8px", boxShadow:`0 0 12px ${vc(result.verdict)}80`, transition:"width 1.2s cubic-bezier(0.4,0,0.2,1)" }} />
                    </div>
                  </div>
                </div>

                <div style={{ padding:"24px 28px 28px", display:"grid", gap:"13px" }}>
                  {[
                    { l:"SCAM CATEGORY", v:result.scam_type, a:vc(result.verdict) },
                    { l:"MANIPULATION TACTIC", v:result.tactic, a:"#00ccff" },
                    { l:"THREAT ANALYSIS", v:result.explanation, a:"#a78bfa" },
                    { l:"MITRE ATT&CK TECHNIQUE", v:result.mitre_technique, a:"#fb923c" },
                  ].map(item => (
                    <div key={item.l} style={{ background:"rgba(0,0,0,0.3)", border:"1px solid rgba(255,255,255,0.06)", borderLeft:`3px solid ${item.a}`, borderRadius:"12px", padding:"15px 18px", backdropFilter:"blur(10px)" }}>
                      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.64rem", color:item.a, letterSpacing:"2px", marginBottom:"7px", textTransform:"uppercase" }}>▸ {item.l}</div>
                      <div style={{ fontSize:"0.9rem", lineHeight:"1.62", color:"#e2e8f0" }}>{item.v}</div>
                    </div>
                  ))}
                  <div style={{ background:"linear-gradient(135deg,rgba(0,255,136,0.09),rgba(0,204,255,0.05))", border:"1px solid rgba(0,255,136,0.24)", borderRadius:"12px", padding:"17px", display:"flex", gap:"14px", alignItems:"flex-start" }}>
                    <div style={{ width:"36px", height:"36px", borderRadius:"10px", background:"rgba(0,255,136,0.15)", border:"1px solid rgba(0,255,136,0.3)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"16px", flexShrink:0 }}>💡</div>
                    <div>
                      <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.64rem", color:"#00ff88", letterSpacing:"2px", marginBottom:"6px" }}>SAFETY RECOMMENDATION</div>
                      <div style={{ fontSize:"0.9rem", lineHeight:"1.62", color:"#e2e8f0" }}>{result.safety_tip}</div>
                    </div>
                  </div>
                  <button onClick={() => { setMessage(""); setResult(null); }} style={{ padding:"13px", background:"transparent", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"11px", color:"rgba(255,255,255,0.32)", cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.84rem", letterSpacing:"0.5px", transition:"all 0.2s" }}>↩ Analyze Another Message</button>
                </div>
              </div>
            )}

            {result?.error && (
              <div style={{ marginTop:"18px", padding:"17px 20px", background:"rgba(255,45,85,0.08)", border:"1px solid rgba(255,45,85,0.3)", borderRadius:"12px", color:"#ff2d55", fontSize:"0.9rem", display:"flex", gap:"10px", alignItems:"center" }}>
                <span>⚠</span>{result.error}
              </div>
            )}
          </div>
        )}

        {/* ── HISTORY TAB ── */}
        {activeTab === "history" && (
          <div style={{ animation:"fadeUp 0.4s ease" }}>
            {history.length === 0 ? (
              <div style={{ textAlign:"center", padding:"80px 20px", border:"1px dashed rgba(255,255,255,0.07)", borderRadius:"20px" }}>
                <div style={{ fontSize:"3rem", marginBottom:"16px", opacity:0.35 }}>📋</div>
                <div style={{ color:"rgba(255,255,255,0.22)", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.84rem" }}>No analysis history yet</div>
                <div style={{ color:"rgba(255,255,255,0.14)", fontSize:"0.78rem", marginTop:"8px" }}>Analyzed messages will appear here</div>
              </div>
            ) : (
              <div style={{ display:"grid", gap:"10px" }}>
                {history.map((e,i) => (
                  <div key={e.id} style={{ background:"linear-gradient(135deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))", border:`1px solid ${vc(e.verdict)}22`, borderLeft:`3px solid ${vc(e.verdict)}`, borderRadius:"13px", padding:"15px 20px", display:"flex", alignItems:"center", gap:"15px", animation:`fadeUp 0.3s ease ${i*0.05}s both`, backdropFilter:"blur(10px)" }}>
                    <div style={{ fontSize:"1.35rem" }}>{vi(e.verdict)}</div>
                    <div style={{ flex:1, minWidth:0 }}>
                      <div style={{ fontSize:"0.87rem", color:"#c4cdd6", overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap", fontFamily:"'JetBrains Mono',monospace" }}>{e.message}</div>
                      <div style={{ fontSize:"0.71rem", color:"rgba(255,255,255,0.24)", marginTop:"5px" }}>{e.scam_type} · {e.time}</div>
                    </div>
                    <div style={{ textAlign:"right", flexShrink:0 }}>
                      <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.68rem", fontWeight:700, color:vc(e.verdict), padding:"5px 12px", borderRadius:"7px", background:`${vc(e.verdict)}14`, border:`1px solid ${vc(e.verdict)}28`, letterSpacing:"1px" }}>{e.verdict}</div>
                      <div style={{ fontSize:"0.7rem", color:"rgba(255,255,255,0.24)", marginTop:"4px", fontFamily:"'JetBrains Mono',monospace" }}>{e.confidence}%</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── ABOUT TAB ── */}
        {activeTab === "about" && (
          <div style={{ display:"grid", gap:"15px", animation:"fadeUp 0.4s ease" }}>
            <div style={{ background:"linear-gradient(135deg,rgba(0,255,136,0.08),rgba(0,204,255,0.05))", border:"1px solid rgba(0,255,136,0.2)", borderRadius:"20px", padding:"26px" }}>
              <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.7rem", color:"#00ff88", letterSpacing:"3px", marginBottom:"12px" }}>◈ THE PROBLEM</div>
              <p style={{ color:"rgba(255,255,255,0.62)", lineHeight:"1.82", fontSize:"0.9rem" }}>
                Nigeria lost <strong style={{ color:"#fff", fontWeight:600 }}>₦1.1 trillion</strong> to cybercrime between 2017–2023. In 2023 alone, <strong style={{ color:"#fff" }}>₦17.67 billion</strong> was stolen through financial fraud, with Social Engineering the dominant technique — responsible for <strong style={{ color:"#fff" }}>62,901 documented cases</strong>. No public-facing AI tool existed to help everyday Nigerians detect these attacks in real time.
              </p>
            </div>

            <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"20px", padding:"26px" }}>
              <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.7rem", color:"#00ccff", letterSpacing:"3px", marginBottom:"18px" }}>◈ VERIFIED DATA SOURCES</div>
              {[
                { name:"NIBSS Annual Fraud Landscape 2023", color:"#00ff88", tags:["₦17.67B total losses","62,901 social engineering cases","Mobile FII: 34%"] },
                { name:"INTERPOL Africa Cyberthreat Assessment 2025", color:"#00ccff", tags:["Nigeria #3 in Africa","$3B+ Africa losses","Phishing: 34% of incidents"] },
                { name:"UNODC Nigeria Cybercrime Assessment 2025", color:"#a78bfa", tags:["₦1.1T lost 2017–2023","Romance scams: 50%","Investment fraud: 33%"] },
                { name:"Community Research Survey (Google Form)", color:"#fb923c", tags:["9 real Nigerian scam messages","Anonymously submitted","Cross-referenced with NIBSS"] },
              ].map(src => (
                <div key={src.name} style={{ background:"rgba(0,0,0,0.3)", border:`1px solid ${src.color}22`, borderLeft:`3px solid ${src.color}`, borderRadius:"12px", padding:"15px 18px", marginBottom:"12px" }}>
                  <div style={{ fontSize:"0.87rem", fontWeight:600, color:"#e2e8f0", marginBottom:"9px" }}>📄 {src.name}</div>
                  <div style={{ display:"flex", flexWrap:"wrap", gap:"6px" }}>
                    {src.tags.map(t => <span key={t} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:src.color, background:`${src.color}10`, border:`1px solid ${src.color}22`, borderRadius:"5px", padding:"3px 9px" }}>{t}</span>)}
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.08)", borderRadius:"20px", padding:"26px" }}>
              <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.7rem", color:"#ffd60a", letterSpacing:"3px", marginBottom:"14px" }}>◈ DETECTION FRAMEWORK</div>
              <p style={{ color:"rgba(255,255,255,0.42)", fontSize:"0.84rem", lineHeight:1.72, marginBottom:"14px" }}>Threat classification anchored to the <strong style={{ color:"#fff" }}>MITRE ATT&CK</strong> framework — the industry-standard used by SOC analysts globally.</p>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"7px" }}>
                {["Bank Impersonation","OTP / PIN Theft","Prize & Lottery Fraud","Job Scam","Government Impersonation","JAMB / WAEC / NECO Scam","Romance Scam","Investment / Crypto Fraud","Business Email Compromise","SIM Swap / Telecom Fraud"].map(c => (
                  <div key={c} style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.74rem", color:"rgba(255,255,255,0.48)", padding:"8px 12px", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"8px" }}>▸ {c}</div>
                ))}
              </div>
            </div>

            <div style={{ background:"linear-gradient(135deg,rgba(124,58,237,0.1),rgba(0,112,255,0.07))", border:"1px solid rgba(124,58,237,0.2)", borderRadius:"20px", padding:"26px", textAlign:"center" }}>
              <div style={{ fontSize:"2rem", marginBottom:"12px" }}>🛡️</div>
              <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.95rem", fontWeight:700, color:"#00ff88", marginBottom:"8px", letterSpacing:"0.5px" }}>ScamShield NG</div>
              <div style={{ color:"rgba(255,255,255,0.38)", fontSize:"0.82rem", lineHeight:"1.9" }}>
                Built by DeVine Technologies 2026<br />
                <span style={{ color:"rgba(255,255,255,0.6)", fontWeight:600 }}>Nzeribe Divine Chidiebube</span><br />
                <span style={{ color:"rgba(255,255,255,0.6)", fontWeight:600 }}>Arinze Esther Chiwendu</span><br />
                <span style={{ color:"rgba(255,255,255,0.22)", fontFamily:"'JetBrains Mono',monospace", fontSize:"0.74rem" }}>University of Calabar · DeVine Tech</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}