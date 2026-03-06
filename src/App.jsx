import { useState, useEffect, useRef } from "react";

const STRIPE_LINK = "https://buy.stripe.com/eVqbJ3crXeKD4jx12Z1Jm04";
const WHATSAPP_LINK = "https://wa.me/33658021112";

function useCounter(end, duration = 2000, start = 0) {
  const [count, setCount] = useState(start);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setStarted(true); }, { threshold: 0.3 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!started) return;
    let startTime;
    const animate = (ts) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(p * (end - start) + start));
      if (p < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [started, end, duration, start]);
  return [count, ref];
}

function Section({ children, id, style = {} }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.08 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section ref={ref} id={id} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(36px)", transition: "all 0.7s cubic-bezier(0.4,0,0.2,1)", ...style }}>
      {children}
    </section>
  );
}

function CTAButton({ children, variant = "primary", size = "lg", href = STRIPE_LINK }) {
  const isPrimary = variant === "primary";
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: "10px",
      padding: size === "lg" ? "18px 44px" : "14px 32px",
      fontSize: size === "lg" ? "17px" : "15px", fontWeight: 700,
      fontFamily: "'Inter', sans-serif",
      color: isPrimary ? "#fff" : "#1a1a2e",
      background: isPrimary ? "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)" : "#f1f5f9",
      border: "none", borderRadius: "14px", cursor: "pointer", textDecoration: "none",
      letterSpacing: "-0.2px",
      boxShadow: isPrimary ? "0 4px 24px rgba(37,99,235,0.3)" : "0 2px 8px rgba(0,0,0,0.06)",
      transition: "all 0.25s ease",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = isPrimary ? "0 8px 32px rgba(37,99,235,0.4)" : "0 4px 16px rgba(0,0,0,0.1)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = isPrimary ? "0 4px 24px rgba(37,99,235,0.3)" : "0 2px 8px rgba(0,0,0,0.06)"; }}
    >{children}</a>
  );
}

function WhatsAppButton() {
  return (
    <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" style={{
      position: "fixed", bottom: "28px", right: "28px", zIndex: 9999,
      width: "62px", height: "62px", borderRadius: "50%",
      background: "#25D366", display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: "0 4px 20px rgba(37,211,102,0.4)", cursor: "pointer",
      transition: "all 0.3s ease", textDecoration: "none",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.transform = "scale(1.1)"; e.currentTarget.style.boxShadow = "0 6px 28px rgba(37,211,102,0.5)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.transform = "scale(1)"; e.currentTarget.style.boxShadow = "0 4px 20px rgba(37,211,102,0.4)"; }}
    >
      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

function Badge({ children }) {
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: "8px",
      padding: "8px 18px", fontSize: "13px", fontWeight: 600, letterSpacing: "-0.1px",
      color: "#2563eb", background: "#eff6ff", borderRadius: "100px",
      fontFamily: "'Inter', sans-serif", border: "1px solid #dbeafe",
    }}>{children}</span>
  );
}

function FeatureCard({ icon, title, description, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      background: "#fff", border: "1px solid #e8ecf1", borderRadius: "18px", padding: "32px 26px",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(24px)",
      transition: `all 0.5s ease ${delay}ms`, cursor: "default",
    }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#bfdbfe"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(37,99,235,0.08)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "#e8ecf1"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}
    >
      <div style={{ fontSize: "32px", marginBottom: "14px" }}>{icon}</div>
      <h3 style={{ fontSize: "17px", fontWeight: 700, color: "#1a1a2e", marginBottom: "8px", fontFamily: "'Inter', sans-serif" }}>{title}</h3>
      <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.7, fontFamily: "'Inter', sans-serif" }}>{description}</p>
    </div>
  );
}

function Testimonial({ name, text, role, delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setVisible(true); }, { threshold: 0.15 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} style={{
      background: "#fff", border: "1px solid #e8ecf1", borderRadius: "18px", padding: "28px",
      opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)",
      transition: `all 0.5s ease ${delay}ms`,
    }}>
      <div style={{ display: "flex", gap: "2px", marginBottom: "14px" }}>
        {[1,2,3,4,5].map(s => <span key={s} style={{ color: "#f59e0b", fontSize: "15px" }}>★</span>)}
      </div>
      <p style={{ fontSize: "14px", color: "#475569", lineHeight: 1.8, fontStyle: "italic", marginBottom: "18px", fontFamily: "'Inter', sans-serif" }}>
        &quot;{text}&quot;
      </p>
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{
          width: "40px", height: "40px", borderRadius: "50%",
          background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: "15px", fontWeight: 700, color: "#fff", fontFamily: "'Inter', sans-serif"
        }}>{name[0]}</div>
        <div>
          <div style={{ fontSize: "14px", fontWeight: 700, color: "#1a1a2e", fontFamily: "'Inter', sans-serif" }}>{name}</div>
          <div style={{ fontSize: "12px", color: "#94a3b8", fontFamily: "'Inter', sans-serif" }}>{role}</div>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: "1px solid #f1f5f9", padding: "22px 0", cursor: "pointer" }} onClick={() => setOpen(!open)}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h4 style={{ fontSize: "15px", fontWeight: 600, color: "#1a1a2e", fontFamily: "'Inter', sans-serif", margin: 0, paddingRight: "16px" }}>{q}</h4>
        <span style={{ color: "#2563eb", fontSize: "20px", fontWeight: 400, transform: open ? "rotate(45deg)" : "rotate(0)", transition: "transform 0.3s ease", flexShrink: 0 }}>+</span>
      </div>
      <div style={{ maxHeight: open ? "200px" : "0", overflow: "hidden", transition: "max-height 0.4s ease, opacity 0.3s ease", opacity: open ? 1 : 0 }}>
        <p style={{ fontSize: "14px", color: "#64748b", lineHeight: 1.8, marginTop: "12px", fontFamily: "'Inter', sans-serif" }}>{a}</p>
      </div>
    </div>
  );
}

function Countdown() {
  const [time, setTime] = useState({ h: 2, m: 47, s: 33 });
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 0, m: 0, s: 0 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const pad = (n) => String(n).padStart(2, "0");
  return (
    <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
      {[{ val: pad(time.h), label: "Heures" }, { val: pad(time.m), label: "Minutes" }, { val: pad(time.s), label: "Secondes" }].map((item, i) => (
        <div key={i} style={{ textAlign: "center" }}>
          <div style={{
            width: "60px", height: "60px", borderRadius: "14px",
            background: "#eff6ff", border: "1px solid #dbeafe",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "24px", fontWeight: 800, color: "#2563eb",
            fontFamily: "'Inter', sans-serif", fontVariantNumeric: "tabular-nums",
          }}>{item.val}</div>
          <div style={{ fontSize: "10px", color: "#94a3b8", marginTop: "6px", textTransform: "uppercase", letterSpacing: "1px", fontFamily: "'Inter', sans-serif" }}>{item.label}</div>
        </div>
      ))}
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "14px 0",
      background: scrolled ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.6)",
      backdropFilter: "blur(20px)", WebkitBackdropFilter: "blur(20px)",
      borderBottom: scrolled ? "1px solid #e8ecf1" : "1px solid transparent",
      transition: "all 0.3s ease",
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "36px", height: "36px", borderRadius: "10px",
            background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontWeight: 900, fontSize: "15px", color: "#fff", fontFamily: "'Inter', sans-serif"
          }}>D</div>
          <span style={{ fontWeight: 800, fontSize: "17px", color: "#1a1a2e", fontFamily: "'Inter', sans-serif", letterSpacing: "-0.5px" }}>
            Formation <span style={{ color: "#2563eb" }}>DSA</span>
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" style={{
            padding: "10px 20px", fontSize: "13px", fontWeight: 600,
            color: "#1a1a2e", background: "transparent", borderRadius: "10px",
            textDecoration: "none", fontFamily: "'Inter', sans-serif",
            border: "1px solid #e2e8f0", transition: "all 0.2s ease",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#f8fafc"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
          >Nous contacter</a>
          <a href={STRIPE_LINK} target="_blank" rel="noopener noreferrer" style={{
            padding: "10px 22px", fontSize: "13px", fontWeight: 700,
            color: "#fff", background: "#2563eb", borderRadius: "10px",
            textDecoration: "none", fontFamily: "'Inter', sans-serif",
            transition: "all 0.2s ease", border: "none",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "#1d4ed8"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "#2563eb"; }}
          >Commencer →</a>
        </div>
      </div>
    </header>
  );
}

export default function FormationDSALanding() {
  const [membersCount, membersRef] = useCounter(11700, 2500);
  const [modulesCount, modulesRef] = useCounter(48, 1800);
  const [videosCount, videosRef] = useCounter(200, 2000);

  const modulesLeft = [
    "Maîtrise Marketing Digital & MRR",
    "Formule Mindset Performance",
    "Créer Une Audience Rapidement",
    "Liste De Tous Les Produits Digitaux",
    "Création de A à Z Produit Digital",
    "Programme Business Sans Visage",
    "Créer Ton Produit Digital",
    "Vendre Des Formations en Ligne",
    "Branding Sur Les Réseaux",
    "Les Niches Les Plus Rentables",
    "Stratégies Avancées Pour Vendre",
    "12 Produits PLR 100% Bénéf Net",
    "Marketing D'affiliation",
    "Ramener Des Millions De Vues",
    "Réels Mastery Instagram",
    "100 000 Réels Faceless à Utiliser",
    "Live Coaching Chaque Semaine",
    "Suivi Personnalisé + Audit",
    "Planning Édito Pour 600 Réels",
  ];

  const modulesRight = [
    "Systèmes Tunnels De Ventes",
    "Instagram Mastery Views",
    "Les Secrets d'Instagram",
    "Copywriting + 1000 Hooks",
    "Capcut Infinity Reels",
    "Tout sur Canva (Templating)",
    "Système De Follow Up Prospects",
    "Monétisation De Ton Profil",
    "Vendre Des Produits Digitaux",
    "Email Marketing (Copier Coller)",
    "Automatisation & Règles Insta",
    "Création De Contenu en 360°",
    "Gagner De L'Argent Avec L'IA",
    "Communauté D'Entrepreneurs",
    "Les Banques Des Produits Digitales",
    "Outils Copier Coller – Croissance",
    "Formule DSA Pour Convertir",
    "Stratégie De Lancement de A à Z",
    "Validation 1 to 1 & Audit Étapes",
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
        *, *::before, *::after { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { background: #ffffff; color: #1a1a2e; -webkit-font-smoothing: antialiased; overflow-x: hidden; }
        @keyframes slideDown { from { opacity: 0; transform: translateY(-24px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulse { 0%, 100% { opacity: 1; transform: scale(1); } 50% { opacity: 0.85; transform: scale(1.05); } }
        ::selection { background: rgba(37,99,235,0.15); color: #1a1a2e; }
      `}</style>

      <WhatsAppButton />
      <Header />

      <div style={{ fontFamily: "'Inter', sans-serif", paddingTop: "64px" }}>

        {/* URGENCY BAR */}
        <div style={{
          background: "#1a1a2e", padding: "12px 20px", textAlign: "center",
          fontSize: "13px", fontWeight: 600, color: "#fff",
          fontFamily: "'Inter', sans-serif", letterSpacing: "-0.1px",
        }}>
          🔥 Nouveau tarif : <span style={{ color: "#60a5fa" }}>497 €</span> au lieu de <span style={{ textDecoration: "line-through", opacity: 0.6 }}>997 €</span> — Économise 500 € aujourd&apos;hui
        </div>

        {/* HERO */}
        <div style={{
          minHeight: "88vh", display: "flex", alignItems: "center", justifyContent: "center",
          padding: "80px 24px 60px", position: "relative", overflow: "hidden",
          background: "linear-gradient(180deg, #f8faff 0%, #ffffff 60%)",
        }}>
          <div style={{
            position: "absolute", inset: 0, opacity: 0.4,
            backgroundImage: "radial-gradient(circle, #e2e8f0 1px, transparent 1px)",
            backgroundSize: "32px 32px", pointerEvents: "none",
          }} />
          <div style={{
            position: "absolute", top: "-10%", left: "50%", transform: "translateX(-50%)",
            width: "700px", height: "500px",
            background: "radial-gradient(ellipse, rgba(37,99,235,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }} />

          <div style={{ maxWidth: "780px", textAlign: "center", position: "relative", animation: "slideDown 0.8s ease" }}>
            <Badge>✨ The Digital Success Academy</Badge>

            <h1 style={{
              fontSize: "clamp(34px, 5.5vw, 58px)", fontWeight: 900, lineHeight: 1.08,
              marginTop: "28px", fontFamily: "'Inter', sans-serif", letterSpacing: "-2px", color: "#1a1a2e",
            }}>
              Créez un Business Digital
              <br />
              Rentable avec le{" "}
              <span style={{ color: "#2563eb" }}>Marketing Digital</span>
            </h1>

            <p style={{
              fontSize: "17px", color: "#64748b", lineHeight: 1.7, marginTop: "22px",
              maxWidth: "580px", marginLeft: "auto", marginRight: "auto",
            }}>
              Maîtrisez les outils et techniques pour générer des revenus passifs en exploitant les produits digitaux MRR. Formation complète, progressive et orientée résultats.
            </p>

            {/* VSL */}
            <div style={{
              margin: "40px auto", maxWidth: "660px", aspectRatio: "16/9", borderRadius: "20px",
              background: "#f8fafc", border: "1px solid #e2e8f0",
              display: "flex", alignItems: "center", justifyContent: "center",
              position: "relative", overflow: "hidden", cursor: "pointer",
            }}>
              <div style={{
                width: "68px", height: "68px", borderRadius: "50%",
                background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
                display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 24px rgba(37,99,235,0.25)",
                animation: "pulse 2.5s ease infinite",
              }}>
                <div style={{ width: 0, height: 0, borderTop: "12px solid transparent", borderBottom: "12px solid transparent", borderLeft: "20px solid #fff", marginLeft: "4px" }} />
              </div>
              <div style={{ position: "absolute", bottom: "16px", fontSize: "12px", color: "#94a3b8", letterSpacing: "0.5px" }}>
                ▶ Regarde la vidéo de présentation
              </div>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
              <CTAButton size="lg">Accéder à la DSA — 497 €</CTAButton>
              <CTAButton variant="secondary" size="lg" href={WHATSAPP_LINK}>Nous contacter</CTAButton>
            </div>

            <div style={{ display: "flex", justifyContent: "center", gap: "28px", marginTop: "32px", flexWrap: "wrap" }}>
              {["Accès à vie", "200+ vidéos", "Coaching privé", "100% MRR"].map((item, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "7px" }}>
                  <span style={{ color: "#2563eb", fontSize: "14px", fontWeight: 700 }}>✓</span>
                  <span style={{ fontSize: "13px", color: "#94a3b8" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* STATS */}
        <div style={{ padding: "48px 24px", borderTop: "1px solid #f1f5f9", borderBottom: "1px solid #f1f5f9", background: "#fff" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", justifyContent: "center", gap: "clamp(40px, 8vw, 100px)", flexWrap: "wrap" }}>
            {[
              { val: membersCount, ref: membersRef, label: "Membres actifs", suffix: "+" },
              { val: modulesCount, ref: modulesRef, label: "Modules complets", suffix: "" },
              { val: videosCount, ref: videosRef, label: "Vidéos de formation", suffix: "+" },
            ].map((stat, i) => (
              <div key={i} ref={stat.ref} style={{ textAlign: "center" }}>
                <div style={{ fontSize: "clamp(32px, 5vw, 46px)", fontWeight: 900, color: "#2563eb", fontFamily: "'Inter', sans-serif", lineHeight: 1 }}>
                  {stat.val.toLocaleString("fr-FR")}{stat.suffix}
                </div>
                <div style={{ fontSize: "13px", color: "#94a3b8", marginTop: "6px" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* PROBLEM / SOLUTION */}
        <Section style={{ padding: "100px 24px", background: "#fff" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
            <Badge>Le Raccourci</Badge>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 40px)", fontWeight: 800, marginTop: "20px", lineHeight: 1.15, letterSpacing: "-0.8px", color: "#1a1a2e" }}>
              La méthode la plus simple pour{" "}
              <span style={{ color: "#2563eb" }}>gagner de l&apos;argent en ligne</span>
            </h2>
            <p style={{ fontSize: "16px", color: "#64748b", lineHeight: 1.8, marginTop: "18px", maxWidth: "620px", marginLeft: "auto", marginRight: "auto" }}>
              On publie des vidéos, des Réels et des Lives... et on les transforme en revenus passifs. Pas besoin de prospection agressive, de budget pub ou d&apos;expérience préalable.
            </p>
          </div>
        </Section>

        {/* FEATURES */}
        <Section style={{ padding: "0 24px 100px", background: "#fff" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "18px" }}>
              <FeatureCard delay={0} icon="🎓" title="200+ Vidéos & 48 Modules" description="Un programme structuré de A à Z, sans aucune partie technique. Du mindset au scaling, tout y est expliqué simplement." />
              <FeatureCard delay={100} icon="💰" title="Licence MRR 100%" description="Revends la formation et garde 100% des bénéfices. Tes clients deviennent aussi revendeurs. Un modèle viral et rentable." />
              <FeatureCard delay={200} icon="🤖" title="Système 100% Automatisé" description="Tunnels de vente, email marketing, automatisations Instagram. Tout est prêt à copier-coller." />
              <FeatureCard delay={300} icon="📱" title="Machine de Contenu Viral" description="+100 000 projets vidéos et photos prêts à l'emploi. Crée du contenu viral sans perdre des heures en création." />
              <FeatureCard delay={400} icon="👥" title="Coaching Privé" description="Lives hebdo sur Zoom, coaching 1-to-1 sur Telegram/WhatsApp, audits personnalisés. Tu n'es jamais seul." />
              <FeatureCard delay={500} icon="🏆" title="Club 6 Chiffres DSA" description="Rejoins le cercle des membres qui ont dépassé 100 000 €. Masterminds, cadeaux, voyages et surprises exclusives." />
            </div>
          </div>
        </Section>

        {/* ALL 38 MODULES */}
        <Section style={{ padding: "80px 24px", background: "#f8faff" }}>
          <div style={{ maxWidth: "1000px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "48px" }}>
              <Badge>Programme Complet</Badge>
              <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 800, marginTop: "20px", letterSpacing: "-0.8px", color: "#1a1a2e" }}>
                Tout ce que tu vas <span style={{ color: "#2563eb" }}>maîtriser</span>
              </h2>
              <p style={{ fontSize: "15px", color: "#94a3b8", marginTop: "10px" }}>48 modules · 200+ vidéos · Accès à vie</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: "0 48px" }}>
              <div>
                {modulesLeft.map((m, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 0", borderBottom: "1px solid #edf2f7" }}>
                    <div style={{
                      width: "26px", height: "26px", borderRadius: "8px",
                      background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, fontSize: "12px", color: "#2563eb", fontWeight: 700,
                    }}>✓</div>
                    <span style={{ fontSize: "14px", color: "#475569" }}>{m}</span>
                  </div>
                ))}
              </div>
              <div>
                {modulesRight.map((m, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "11px 0", borderBottom: "1px solid #edf2f7" }}>
                    <div style={{
                      width: "26px", height: "26px", borderRadius: "8px",
                      background: "#eff6ff", display: "flex", alignItems: "center", justifyContent: "center",
                      flexShrink: 0, fontSize: "12px", color: "#2563eb", fontWeight: 700,
                    }}>✓</div>
                    <span style={{ fontSize: "14px", color: "#475569" }}>{m}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ textAlign: "center", marginTop: "44px" }}>
              <CTAButton size="md">Commencer aujourd&apos;hui →</CTAButton>
            </div>
          </div>
        </Section>

        {/* BONUS PLR */}
        <Section style={{ padding: "80px 24px", background: "#fff" }}>
          <div style={{
            maxWidth: "800px", margin: "0 auto", textAlign: "center",
            padding: "48px 36px", background: "linear-gradient(135deg, #eff6ff 0%, #f8faff 100%)",
            borderRadius: "24px", border: "1px solid #dbeafe",
          }}>
            <div style={{ fontSize: "40px", marginBottom: "16px" }}>🎁</div>
            <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#1a1a2e", letterSpacing: "-0.5px" }}>
              Bonus : 12 Produits PLR Inclus
            </h3>
            <p style={{ fontSize: "15px", color: "#64748b", lineHeight: 1.7, marginTop: "12px", maxWidth: "550px", marginLeft: "auto", marginRight: "auto" }}>
              Tu reçois 12 produits digitaux 100% personnalisables que tu peux revendre immédiatement et garder tous les bénéfices. Templates, emails, automatisations — tout est prêt.
            </p>
          </div>
        </Section>

        {/* COUNTDOWN + PRICE */}
        <Section style={{ padding: "80px 24px", background: "#fff" }}>
          <div style={{
            maxWidth: "560px", margin: "0 auto", textAlign: "center",
            padding: "44px 36px", background: "#fff",
            borderRadius: "24px", border: "1px solid #e2e8f0",
            boxShadow: "0 4px 24px rgba(0,0,0,0.04)",
          }}>
            <Badge>Offre Limitée</Badge>
            <h3 style={{ fontSize: "26px", fontWeight: 800, marginTop: "18px", color: "#1a1a2e", letterSpacing: "-0.5px" }}>
              Ce tarif expire bientôt
            </h3>
            <div style={{ marginTop: "24px" }}><Countdown /></div>
            <div style={{ marginTop: "28px" }}>
              <span style={{ fontSize: "20px", color: "#cbd5e1", textDecoration: "line-through" }}>997 €</span>
              <span style={{ fontSize: "48px", fontWeight: 900, color: "#2563eb", marginLeft: "16px" }}>497 €</span>
            </div>
            <p style={{ fontSize: "13px", color: "#94a3b8", marginTop: "6px" }}>Paiement unique · Accès à vie · 100% MRR</p>
            <div style={{ marginTop: "24px" }}>
              <CTAButton size="lg">Rejoindre la DSA maintenant →</CTAButton>
            </div>
          </div>
        </Section>

        {/* TESTIMONIALS */}
        <Section style={{ padding: "80px 24px", background: "#f8faff" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "44px" }}>
              <Badge>Résultats Réels</Badge>
              <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 800, marginTop: "20px", letterSpacing: "-0.8px", color: "#1a1a2e" }}>
                Ce que disent nos <span style={{ color: "#2563eb" }}>membres</span>
              </h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "18px" }}>
              <Testimonial delay={0} name="Julie" role="42 ans · France" text="Enfin une formation MRR qui tient ses promesses. Le système est clair, les résultats sont là." />
              <Testimonial delay={150} name="Lamine" role="34 ans · Belgique" text="Je ne connaissais rien au marketing. La formation est claire, rapide à mettre en place. C'est du sérieux." />
              <Testimonial delay={300} name="Nora" role="29 ans · Suisse" text="J'ai récupéré mon investissement en 4 jours. En 3 semaines, j'ai fait plus de 9 ventes." />
            </div>
          </div>
        </Section>

        {/* WHO IS IT FOR */}
        <Section style={{ padding: "80px 24px", background: "#fff" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
            <Badge>Pour Qui ?</Badge>
            <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 800, marginTop: "20px", letterSpacing: "-0.8px", color: "#1a1a2e" }}>
              La DSA est faite pour <span style={{ color: "#2563eb" }}>toi</span> si...
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "14px", marginTop: "36px", textAlign: "left" }}>
              {[
                { icon: "🚀", text: "Tu veux lancer un business en ligne rentable, même sans expérience" },
                { icon: "📈", text: "Tu es freelance ou consultant et tu veux scaler tes revenus" },
                { icon: "🎬", text: "Tu es créateur de contenu et tu veux monétiser ton audience" },
                { icon: "💼", text: "Tu veux une reconversion dans le digital sans compétences techniques" },
                { icon: "🌍", text: "Tu habites en France, Belgique, Suisse, Canada ou n'importe où dans le monde" },
                { icon: "⏰", text: "Tu veux travailler moins de 2h par jour et générer des revenus passifs" },
              ].map((item, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "flex-start", gap: "14px", padding: "18px",
                  background: "#f8fafc", borderRadius: "14px", border: "1px solid #f1f5f9",
                }}>
                  <span style={{ fontSize: "22px", flexShrink: 0 }}>{item.icon}</span>
                  <span style={{ fontSize: "14px", color: "#475569", lineHeight: 1.6 }}>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* FAQ */}
        <Section style={{ padding: "80px 24px", background: "#f8faff" }}>
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "44px" }}>
              <Badge>FAQ</Badge>
              <h2 style={{ fontSize: "clamp(26px, 4vw, 38px)", fontWeight: 800, marginTop: "20px", letterSpacing: "-0.8px", color: "#1a1a2e" }}>Questions fréquentes</h2>
            </div>
            <div style={{ background: "#fff", borderRadius: "20px", border: "1px solid #e8ecf1", padding: "8px 28px" }}>
              <FAQItem q="Faut-il des compétences techniques ?" a="Non, aucune. La formation est conçue pour les débutants complets. Tout est expliqué étape par étape, sans jargon." />
              <FAQItem q="C'est quoi le MRR exactement ?" a="MRR signifie Master Resell Rights (droits de revente). Tu peux revendre la formation et garder 100% des bénéfices. Tes clients peuvent aussi la revendre." />
              <FAQItem q="Combien de temps pour voir des résultats ?" a="La plupart des membres voient leurs premiers revenus dès la première semaine après avoir lancé leur business." />
              <FAQItem q="L'accès est-il vraiment à vie ?" a="Oui, tu paies une seule fois 497 € et tu as accès à toutes les mises à jour futures, à la communauté et au coaching, sans frais supplémentaire." />
              <FAQItem q="Puis-je payer en plusieurs fois ?" a="Oui, tu peux payer en 4 fois via PayPal directement depuis la page de paiement." />
              <FAQItem q="Ça marche en dehors de la France ?" a="Absolument. Les stratégies sont universelles. Nos membres viennent de France, Belgique, Suisse, Canada, Afrique, DOM-TOM et bien d'autres pays." />
            </div>
          </div>
        </Section>

        {/* FINAL CTA */}
        <Section style={{ padding: "100px 24px 60px", background: "#fff" }}>
          <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center" }}>
            <h2 style={{ fontSize: "clamp(28px, 5vw, 44px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: "-1px", color: "#1a1a2e" }}>
              Prêt à lancer ton business
              <br /><span style={{ color: "#2563eb" }}>digital rentable ?</span>
            </h2>
            <p style={{ fontSize: "16px", color: "#64748b", lineHeight: 1.7, marginTop: "18px" }}>
              Rejoins +11 700 membres qui ont déjà pris leur avenir en main. Dans quelques jours, tu comprendras pourquoi tu as bien fait de commencer aujourd&apos;hui.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "14px", marginTop: "32px", flexWrap: "wrap" }}>
              <CTAButton size="lg">Accéder à la DSA — 497 € →</CTAButton>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" style={{
                display: "inline-flex", alignItems: "center", gap: "10px",
                padding: "18px 36px", fontSize: "17px", fontWeight: 700,
                color: "#fff", background: "#25D366", borderRadius: "14px",
                textDecoration: "none", boxShadow: "0 4px 20px rgba(37,211,102,0.25)",
                transition: "all 0.25s ease",
              }}
                onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Contacter sur WhatsApp
              </a>
            </div>
            <p style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "20px" }}>
              Paiement sécurisé par Stripe · Paiement en 4x disponible · Accès immédiat
            </p>
          </div>
        </Section>

        {/* FOOTER */}
        <footer style={{ padding: "40px 24px", borderTop: "1px solid #f1f5f9", textAlign: "center", background: "#fff" }}>
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
            <div style={{
              width: "28px", height: "28px", borderRadius: "8px",
              background: "linear-gradient(135deg, #2563eb, #1d4ed8)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontWeight: 900, fontSize: "12px", color: "#fff",
            }}>D</div>
            <span style={{ fontWeight: 700, fontSize: "14px", color: "#94a3b8" }}>Formation DSA</span>
          </div>
          <p style={{ fontSize: "12px", color: "#cbd5e1", lineHeight: 1.8 }}>
            © 2024 Formation DSA – The Digital Success Academy · Tous droits réservés
            <br />Contact officiel : site web et email uniquement
          </p>
        </footer>
      </div>
    </>
  );
}
