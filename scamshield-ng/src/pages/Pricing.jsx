import { useState } from "react";

export default function Pricing({ navigate, user }) {
  const [billing, setBilling] = useState("monthly");

  const plans = [
    {
      name:"Free", price:{ monthly:"₦0", yearly:"₦0" }, period:"forever",
      desc:"Perfect for individual Nigerians who want basic scam protection.",
      color:"#00ff88", cta:"Get Started Free", action:()=>navigate("auth"),
      features:["10 scans per day","SCAM / SAFE detection","Scam type classification","7-day history","Safety recommendations","MITRE ATT&CK mapping"],
      locked:["API access","Bulk scanning","Priority support","Custom reports"],
    },
    {
      name:"Pro", price:{ monthly:"₦2,999", yearly:"₦24,999" }, period:"/month",
      desc:"For power users, small businesses and fintech professionals.",
      color:"#00ccff", cta:"Start Pro Trial", action:()=>navigate("auth"), featured:true,
      features:["Unlimited scans","Advanced threat analysis","Full history","API access (500 calls/day)","Bulk message scanning","Detailed threat reports","Priority support","Email alerts"],
      locked:["White-label license","Dedicated account manager"],
    },
    {
      name:"Enterprise", price:{ monthly:"Custom", yearly:"Custom" }, period:"pricing",
      desc:"For banks, fintechs, government agencies and large organizations.",
      color:"#7c3aed", cta:"Contact Us", action:()=>{},
      features:["Unlimited everything","White-label deployment","Unlimited API access","CBN / EFCC integration","Custom threat categories","Dedicated account manager","On-premise deployment","SLA guarantee","Staff training included","Custom reports"],
      locked:[],
    },
  ];

  return (
    <div style={{ minHeight:"100vh", background:"#020508", fontFamily:"'Space Grotesk',sans-serif", color:"#e2e8f0" }}>
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", background:"radial-gradient(ellipse 70% 50% at 50% 0%, rgba(0,204,255,0.05) 0%, transparent 55%)" }} />
      <div style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none", backgroundImage:"linear-gradient(rgba(0,255,136,0.02) 1px,transparent 1px),linear-gradient(90deg,rgba(0,255,136,0.02) 1px,transparent 1px)", backgroundSize:"60px 60px" }} />

      <nav style={{ padding:"0 40px", height:"66px", display:"flex", alignItems:"center", justifyContent:"space-between", background:"rgba(2,5,8,0.92)", backdropFilter:"blur(24px)", borderBottom:"1px solid rgba(255,255,255,0.06)", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px", cursor:"pointer" }} onClick={() => navigate("landing")}>
          <div style={{ width:"34px", height:"34px", borderRadius:"9px", background:"linear-gradient(135deg,#00ff88,#0070ff)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"15px" }}>🛡️</div>
          <span style={{ fontFamily:"'Orbitron',sans-serif", fontWeight:900, fontSize:"0.98rem", background:"linear-gradient(90deg,#00ff88,#00ccff)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>ScamShield NG</span>
        </div>
        <div style={{ display:"flex", gap:"10px" }}>
          <button onClick={() => navigate("landing")} style={{ padding:"8px 16px", background:"transparent", border:"1px solid rgba(255,255,255,0.15)", borderRadius:"8px", color:"rgba(255,255,255,0.5)", cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.85rem" }}>← Home</button>
          <button onClick={() => navigate(user?"dashboard":"auth")} style={{ padding:"8px 20px", background:"linear-gradient(135deg,#00ff88,#00ccff)", border:"none", borderRadius:"8px", color:"#000", fontWeight:700, cursor:"pointer", fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.85rem" }}>
            {user ? "Dashboard →" : "Get Started Free"}
          </button>
        </div>
      </nav>

      <div style={{ position:"relative", zIndex:1, maxWidth:"1100px", margin:"0 auto", padding:"72px 20px 80px" }}>
        <div style={{ textAlign:"center", marginBottom:"60px" }}>
          <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"#00ccff", letterSpacing:"3px", marginBottom:"14px" }}>◈ PRICING PLANS</div>
          <h1 style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"clamp(1.8rem,4vw,2.8rem)", fontWeight:900, color:"#e2e8f0", marginBottom:"14px" }}>Simple, Transparent Pricing</h1>
          <p style={{ color:"rgba(255,255,255,0.42)", fontSize:"1rem", maxWidth:"480px", margin:"0 auto 30px", lineHeight:1.75 }}>Start free. Upgrade when you need more. Built for Nigerians, priced for Nigeria.</p>

          <div style={{ display:"inline-flex", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"100px", padding:"4px" }}>
            {["monthly","yearly"].map(b => (
              <button key={b} onClick={() => setBilling(b)} style={{
                padding:"9px 26px", border:"none", borderRadius:"100px", cursor:"pointer",
                fontFamily:"'Space Grotesk',sans-serif", fontSize:"0.86rem", fontWeight:billing===b?600:400,
                background:billing===b?"linear-gradient(135deg,#00ff88,#00ccff)":"transparent",
                color:billing===b?"#000":"rgba(255,255,255,0.4)", transition:"all 0.25s",
              }}>{b === "yearly" ? "Yearly (Save 30%)" : "Monthly"}</button>
            ))}
          </div>
        </div>

        <div className="pricing-grid" style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))", gap:"20px", alignItems:"start" }}>
          {plans.map(p => (
            <div className="pricing-featured" key={p.name} style={{
              background:p.featured?"linear-gradient(135deg,rgba(0,204,255,0.1),rgba(0,255,136,0.06))":"rgba(255,255,255,0.03)",
              border:p.featured?`2px solid ${p.color}50`:"1px solid rgba(255,255,255,0.08)",
              borderRadius:"20px", padding:"32px", position:"relative",
              boxShadow:p.featured?`0 0 50px ${p.color}12`:"none",
              transform:p.featured?"scale(1.03)":"scale(1)",
            }}>
              {p.featured && (
                <div style={{ position:"absolute", top:"-14px", left:"50%", transform:"translateX(-50%)", background:"linear-gradient(135deg,#00ff88,#00ccff)", color:"#000", padding:"5px 20px", borderRadius:"100px", fontSize:"0.7rem", fontWeight:700, fontFamily:"'Orbitron',sans-serif", letterSpacing:"1px", whiteSpace:"nowrap" }}>MOST POPULAR</div>
              )}
              <div style={{ marginBottom:"24px" }}>
                <div style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"0.76rem", color:p.color, letterSpacing:"2.5px", marginBottom:"10px" }}>{p.name.toUpperCase()}</div>
                <div style={{ display:"flex", alignItems:"baseline", gap:"6px", marginBottom:"9px" }}>
                  <span style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"clamp(1.8rem,4vw,2.4rem)", fontWeight:900, color:p.color }}>{p.price[billing]}</span>
                  <span style={{ color:"rgba(255,255,255,0.32)", fontSize:"0.85rem" }}>{p.period}</span>
                </div>
                <p style={{ color:"rgba(255,255,255,0.42)", fontSize:"0.85rem", lineHeight:1.65 }}>{p.desc}</p>
              </div>

              <button onClick={p.action} style={{
                width:"100%", padding:"14px", border:"none", borderRadius:"12px",
                cursor:"pointer", fontFamily:"'Orbitron',sans-serif", fontSize:"0.8rem",
                fontWeight:700, letterSpacing:"1.5px", marginBottom:"24px", transition:"all 0.2s",
                background:p.featured?"linear-gradient(135deg,#00ff88,#00ccff)":`${p.color}1e`,
                color:p.featured?"#000":p.color,
                border:p.featured?"none":`1px solid ${p.color}38`,
                boxShadow:p.featured?`0 0 28px ${p.color}42`:"none",
              }}>{p.cta}</button>

              <div style={{ borderTop:"1px solid rgba(255,255,255,0.07)", paddingTop:"20px" }}>
                <div style={{ fontSize:"0.7rem", color:"rgba(255,255,255,0.28)", fontFamily:"'JetBrains Mono',monospace", letterSpacing:"1px", marginBottom:"12px" }}>INCLUDED:</div>
                {p.features.map(f => (
                  <div key={f} style={{ display:"flex", alignItems:"flex-start", gap:"10px", marginBottom:"10px", fontSize:"0.87rem", color:"rgba(255,255,255,0.62)" }}>
                    <span style={{ color:p.color, flexShrink:0, marginTop:"2px" }}>✓</span>{f}
                  </div>
                ))}
                {p.locked.map(f => (
                  <div key={f} style={{ display:"flex", alignItems:"flex-start", gap:"10px", marginBottom:"10px", fontSize:"0.87rem", color:"rgba(255,255,255,0.18)" }}>
                    <span style={{ flexShrink:0, marginTop:"2px" }}>✗</span>{f}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div style={{ marginTop:"80px", maxWidth:"680px", margin:"80px auto 0" }}>
          <h2 style={{ fontFamily:"'Orbitron',sans-serif", fontSize:"1.4rem", fontWeight:700, color:"#e2e8f0", textAlign:"center", marginBottom:"36px" }}>Frequently Asked Questions</h2>
          {[
            { q:"Is the free plan really free?", a:"Yes — completely free, no credit card required. You get 10 scans per day on the free plan forever." },
            { q:"What payment methods are accepted?", a:"We accept bank transfers, USSD, and all major Nigerian debit cards for Pro plans." },
            { q:"Can banks and fintechs use ScamShield NG?", a:"Yes — our Enterprise plan includes API integration suitable for financial institutions, telecoms, and government agencies like EFCC and CBN." },
            { q:"How accurate is the AI detection?", a:"Our AI is trained on NIBSS, INTERPOL, and UNODC verified data. In testing, it correctly identified 9/9 community-sourced real Nigerian scam messages." },
          ].map(item => (
            <div className="faq-item" key={item.q} style={{ background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.07)", borderRadius:"12px", padding:"20px 22px", marginBottom:"12px" }}>
              <div style={{ fontWeight:600, color:"#e2e8f0", marginBottom:"8px", fontSize:"0.92rem" }}>{item.q}</div>
              <div style={{ color:"rgba(255,255,255,0.43)", fontSize:"0.87rem", lineHeight:1.75 }}>{item.a}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`*{box-sizing:border-box;}`}</style>
    </div>
  );
}