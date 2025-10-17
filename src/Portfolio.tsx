import { useMemo, useEffect } from "react";

/**
 * One-page portfolio for Vithushana Nirmaleswaran (aka Vithu)
 * React only (no Tailwind/TS). Drop this into src/Portfolio.jsx
 */

const DATA = {
  name: "Vithushana Nirmaleswaran",
  alias: "Vithu",
  role: "Trainee – Software Engineer @ SenzMate IoT Intelligence",
  location: "Sri Lanka",
  about:
    "IoT/AI-driven full-stack dev focused on device analytics, automation, and clean UX. I build reactive dashboards, microservices, and data pipelines that actually ship.",
  contacts: {
    email: "shanavithu16@gmail.com",
    phone: "0763425210",
    github: "https://github.com/Vithushana",
    linkedin: "https://www.linkedin.com/in/vithushana-nirmaleswaran-06aa41329/",
    website: "",
  },
  highlights: [
    "SenzMate: Polar (device/kit mgmt, QR, RCA), Magma-Core (Spring Boot + MongoDB + codecs), Interplay (Node-RED automation, Python/Node bridge)",
    "Academics: Undergraduate specialization in IT (SLIIT, 2022–2026)",
    "Products: EduSpark e-learning platform; PAF Team Collaboration System; ITPM voice-to-text AI integration",
  ],
  // Education — only undergraduate at SLIIT (Special in IT)
  education: [
  {
    degree: "BSc (Hons) in Information Technology — Special",
    field: "Information Technology",
    institute: "SLIIT",
    year: "2022–2026",
  },
],


  skills: [
    "Java (Spring Boot)",
    "Node.js, React/Next.js, Vite",
    "Python (automation)",
    "MongoDB, MySQL/SQL Server",
    "Docker, Git, CI",
    "AWS (S3/EC2/Auto-Scaling), Azure basics",
    "UX prototyping (Figma/Canva)",
  ],
  experience: [
    {
      title: "Trainee – Software Engineer",
      org: "SenzMate IoT Intelligence",
      period: "Oct 2024 – Oct 2025",
      points: [
        "Built Polar features: device auto-fix flows, root-cause analytics, QR flows, continuous test cases",
        "Extended Magma-Core microservices; codec validator & compile-time checks",
        "Interplay automation with Node-RED + Python bridge; batch/device pipelines",
      ],
    },
  ],
  projects: [
    {
      name: "HomeStock-Smart Inventory and Feedback System",
      tagline: "combined with a chatbot interface and a voice assistant for a seamless experience",
      stack: ["React", "Java", "MongoDB" , "LLM"],
      link: "https://github.com/Vithushana/ITPM_Project_Y3_S2",
    },
    {
      name: "Polar – Device/Kit Management",
      tagline:
        "Operational dashboard for device onboarding, RCA, and continuous testing with QR tooling.",
      stack: ["React", "Node", "MongoDB"],
      link: "https://polar.senzmate.com/login",
    },
    {
      name: "Magma-Core – IoT Microservices",
      tagline:
        "Spring Boot multi-module services with codec validation and device data pipelines.",
      stack: ["Java", "Spring Boot", "MongoDB"],
      link: "https://device.polar.senzmatica.com/login",
    },
    {
      name: "EduSpark – E-Learning",
      tagline: "Modern dark-mode LMS with admin tools.",
      stack: ["React", "Java", "MongoDB"],
      link: "https://github.com/Vithushana/Online-Learning-Platform-Y3S2",
    },
  ],
  certificates: [
    "AWS Academy — Auto-Healing and Scaling Applications , File Systems in the Cloud",
    "Data Visualization with Power BI",
    "Front End Development - HTML, CSS, and JavaScript",
    "AWS Academy — Introduction to Amazon Simple Storage Service (S3), Networking Concepts",
    "Azure — Add and size disks in Azure virtual machines , Azure Load Balancer",
    "Statistics for Machine Learning",
    "Azure — Describe Azure identity, access, and security",
  ],
};

// === Colorful theme + reveal animations (no external CSS) ===
const styles = `
*{box-sizing:border-box}
html,body,#root{height:100%}
body{
  margin:0;
  font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,Ubuntu,Arial,sans-serif;
  color:#0b1220;
  background: linear-gradient(120deg,#0ea5e9 0%,#8b5cf6 35%,#f472b6 70%,#f59e0b 100%) fixed;
  background-size:200% 200%;
  animation: gradientShift 18s ease infinite;
}
@keyframes gradientShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}

.container{max-width:1120px;margin:0 auto;padding:0 20px}
.header{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.82);backdrop-filter:saturate(1.2) blur(8px);border-bottom:1px solid #e5e7eb}
.headerRow{display:flex;align-items:center;justify-content:space-between;padding:10px 0}
.brand{display:flex;align-items:center;gap:12px}
.brandBadge{width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,#111827,#334155);color:#fff;display:grid;place-items:center;font-weight:700;box-shadow:0 4px 18px rgba(0,0,0,.18)}
.brandText{line-height:1}
.brandTitle{font-weight:700}
.brandSub{font-size:12px;color:#475569}
.nav{display:none;gap:10px}
@media (min-width:768px){.nav{display:flex}}
.nav a{padding:6px 10px;border-radius:10px;color:#0b1220;text-decoration:none}
.nav a:hover{background:rgba(255,255,255,.8)}
.btn{font-size:14px;border:1px solid #d1d5db;background:#fff;border-radius:12px;padding:8px 12px;box-shadow:0 1px 0 rgba(0,0,0,.04)}

.hero{padding:56px 0 16px}
@media (min-width:768px){.hero{padding:80px 0 20px}}
.grid{display:grid;gap:20px}
@media (min-width:900px){.grid{grid-template-columns:2fr 1fr;gap:24px}}
.h1{font-size:36px;line-height:1.1;margin:0;letter-spacing:-0.02em}
@media (min-width:768px){.h1{font-size:52px}}
.lead{margin:8px 0 0;font-size:18px}
.p{margin:16px 0 0;color:#0b1220b0;max-width:60ch}

.chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.chip{display:inline-flex;align-items:center;border:1px solid #e5e7eb;background:#fff;border-radius:999px;padding:6px 10px;font-size:12px;box-shadow:0 1px 0 rgba(0,0,0,.06)}
.chip:nth-child(4n+1){background:rgba(14,165,233,.12);border-color:rgba(14,165,233,.3)}
.chip:nth-child(4n+2){background:rgba(139,92,246,.12);border-color:rgba(139,92,246,.3)}
.chip:nth-child(4n+3){background:rgba(245,158,11,.12);border-color:rgba(245,158,11,.3)}
.chip:nth-child(4n+4){background:rgba(244,114,182,.12);border-color:rgba(244,114,182,.3)}

.actions{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}
.button{border:1px solid #d1d5db;background:#fff;border-radius:12px;padding:10px 16px;font-size:14px;box-shadow:0 2px 0 rgba(0,0,0,.04);transition:transform .2s ease, box-shadow .2s ease}
.button:hover{transform:translateY(-2px);box-shadow:0 8px 22px rgba(0,0,0,.12)}
.button.primary{background:linear-gradient(135deg,#0ea5e9,#8b5cf6,#f472b6);color:#fff;border-color:transparent}

.card{background:rgba(255,255,255,.96);border:1px solid #e5e7eb;border-radius:18px;padding:18px;box-shadow:0 20px 40px rgba(16,24,40,.1)}
.section{scroll-margin-top:96px;padding:36px 0}
.section h2{font-size:26px;margin:0 0 16px;letter-spacing:-0.01em}
@media (min-width:768px){.section h2{font-size:30px}}
.list{margin:12px 0 0;padding-left:18px}
.projects{display:grid;gap:16px}
@media (min-width:700px){.projects{grid-template-columns:repeat(2,1fr)}}
@media (min-width:1000px){.projects{grid-template-columns:repeat(3,1fr)}}
.projHead{display:flex;align-items:center;justify-content:space-between;gap:12px}
.projStack{font-size:11px;color:#0b1220a0}
.skills{display:flex;flex-wrap:wrap;gap:8px}
.grid2{display:grid;gap:16px}
@media (min-width:700px){.grid2{grid-template-columns:repeat(2,1fr)}}
.contactGrid{display:grid;gap:16px}
@media (min-width:700px){.contactGrid{grid-template-columns:repeat(2,1fr)}}
.footer{margin-top:24px;border-top:1px solid #e5e7eb}
.footerRow{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;padding:18px 0;color:#0b1220a0;font-size:14px}

/* === reveal animations === */
@keyframes fadeUp{0%{opacity:0;transform:translateY(18px)}100%{opacity:1;transform:translateY(0)}}
@keyframes fadeDown{0%{opacity:0;transform:translateY(-18px)}100%{opacity:1;transform:translateY(0)}}
@keyframes scaleIn{0%{opacity:0;transform:scale(.96)}100%{opacity:1;transform:scale(1)}}
.reveal{opacity:0;transform:translateY(16px);transition:opacity .6s ease, transform .6s ease}
.reveal.show{opacity:1;transform:none}
.reveal[data-reveal="up"].show{animation:fadeUp .6s ease both}
.reveal[data-reveal="down"].show{animation:fadeDown .6s ease both}
.reveal[data-reveal="scale"].show{animation:scaleIn .5s ease both}
`;

const Section = ({ id, title, children }) => (
  <section id={id} className="section">
    <h2>{title}</h2>
    {children}
  </section>
);

function Card({ children, className = "", ...rest }) {
  return <div className={`card ${className}`} {...rest}>{children}</div>;
}
function Chip({ children, className = "", ...rest }) {
  return <span className={`chip ${className}`} {...rest}>{children}</span>;
}

export default function Portfolio() {
  const initials = useMemo(() => {
    const p = DATA.name.split(" ");
    return p[0][0] + (p[1]?.[0] || "");
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const els = Array.from(document.querySelectorAll("[data-reveal]"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("show");
          else e.target.classList.remove("show");
        });
      },
      { threshold: 0.2 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main>
      <style>{styles}</style>

      {/* Header */}
      <header className="header">
        <div className="container headerRow">
          <div className="brand">
            <div className="brandBadge">{initials}</div>
            <div className="brandText">
              <div className="brandTitle">{DATA.alias} • Portfolio</div>
              <div className="brandSub">{DATA.location}</div>
            </div>
          </div>
          <nav className="nav">
            {[
              ["About", "#about"],
              ["Experience", "#experience"],
              ["Projects", "#projects"],
              ["Skills", "#skills"],
              ["Certificates", "#certs"],
            ].map(([label, href]) => (
              <a key={label} href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a className="btn" href={`mailto:${DATA.contacts.email}`}>
            Contact
          </a>
        </div>
      </header>

      {/* Hero / About */}
      <section id="about" className="hero reveal" data-reveal="down">
        <div className="container grid">
          <div>
            <h1 className="h1">{DATA.name}</h1>
            <p className="lead">{DATA.role}</p>
            <p className="p">{DATA.about}</p>

            {/* Education inside About */}
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 6 }}>
                Education
              </div>
              <ul
                style={{
                  listStyle: "disc",
                  paddingLeft: "1.2rem",
                  margin: 0,
                  display: "grid",
                  gap: 6,
                }}
              >
                {DATA.education?.map((ed, i) => (
                  <li key={i} style={{ color: "#334155" }}>
                    <b>{ed.degree}</b> — {ed.field}
                    {ed.institute ? `, ${ed.institute}` : ""}{" "}
                    {ed.year ? `(${ed.year})` : ""}
                  </li>
                ))}
              </ul>
            </div>

            <div className="chips">
              {DATA.highlights.map((h) => (
                <Chip key={h} className="reveal" data-reveal="scale">
                  {h}
                </Chip>
              ))}
            </div>
            <div className="actions">
              {DATA.contacts.github && (
                <a
                  className="button"
                  href={DATA.contacts.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              )}
              {DATA.contacts.linkedin && (
                <a
                  className="button"
                  href={DATA.contacts.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
              )}
              {DATA.contacts.website && (
                <a
                  className="button"
                  href={DATA.contacts.website}
                  target="_blank"
                  rel="noreferrer"
                >
                  Website
                </a>
              )}
              <a className="button primary" href="#contact">
                Hire Me
              </a>
            </div>
          </div>

          <div>
            <Card className="reveal" data-reveal="scale">
              <div style={{ fontSize: 14, color: "#0b1220a0", marginBottom: 8 }}>
                Snapshot
              </div>
              <ul
                style={{
                  listStyle: "none",
                  margin: 0,
                  padding: 0,
                  display: "grid",
                  gap: 12,
                }}
              >
                <li style={{ display: "flex", gap: 10 }}>
                  <span>🧭</span>
                  <div>
                    <b>Location:</b> {DATA.location}
                  </div>
                </li>
                <li style={{ display: "flex", gap: 10 }}>
                  <span>💻</span>
                  <div>
                    <b>Stack:</b> Java, React/Next, Node, Python
                  </div>
                </li>
                <li style={{ display: "flex", gap: 10 }}>
                  <span>☁️</span>
                  <div>
                    <b>Cloud:</b> AWS, Azure basics
                  </div>
                </li>
                <li style={{ display: "flex", gap: 10 }}>
                  <span>📦</span>
                  <div>
                    <b>DB:</b> MongoDB, SQL
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <div className="container">
        {/* Experience */}
        <Section id="experience" title="Experience">
          <div className="grid reveal" data-reveal="up">
            {DATA.experience.map((e) => (
              <Card key={e.title} className="reveal" data-reveal="up">
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 8,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 18, fontWeight: 600 }}>
                      {e.title} —{" "}
                      <span style={{ color: "#334155", fontWeight: 600 }}>
                        {e.org}
                      </span>
                    </div>
                    <div style={{ fontSize: 14, color: "#64748b" }}>
                      {e.period}
                    </div>
                  </div>
                </div>
                <ul className="list">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* Projects */}
        <Section id="projects" title="Projects">
          <div className="projects reveal" data-reveal="up">
            {DATA.projects.map((p) => (
              <Card key={p.name} className="reveal" data-reveal="scale">
                <div className="projHead">
                  <div style={{ fontSize: 18, fontWeight: 600 }}>{p.name}</div>
                  <div className="projStack">{p.stack.join(" • ")}</div>
                </div>
                <p style={{ marginTop: 8, color: "#0b1220b0" }}>{p.tagline}</p>
                <div style={{ marginTop: 12, display: "flex", gap: 8 }}>
                  <a className="button" href={p.link}>
                    View
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Skills */}
        <Section id="skills" title="Skills">
          <div className="skills reveal" data-reveal="up">
            {DATA.skills.map((s) => (
              <Chip key={s} className="reveal" data-reveal="scale">
                {s}
              </Chip>
            ))}
          </div>
        </Section>

        {/* Certificates */}
        <Section id="certs" title="Certificates">
          <div className="grid2 reveal" data-reveal="up">
            {DATA.certificates.map((c) => (
              <Card key={c} className="reveal" data-reveal="up">
                <div style={{ fontSize: 15 }}>{c}</div>
              </Card>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <Section id="contact" title="Contact">
          <Card className="reveal" data-reveal="up">
            <div className="contactGrid">
              <div>
                <div style={{ fontSize: 14, color: "#6b7280" }}>Email</div>
                <a href={`mailto:${DATA.contacts.email}`}>
                  {DATA.contacts.email}
                </a>
              </div>
              <div>
                <div style={{ fontSize: 14, color: "#6b7280" }}>Phone</div>
                <div>{DATA.contacts.phone}</div>
              </div>
              <div>
                <div style={{ fontSize: 14, color: "#6b7280" }}>GitHub</div>
                <a href={DATA.contacts.github} target="_blank" rel="noreferrer">
                  {DATA.contacts.github}
                </a>
              </div>
              <div>
                <div style={{ fontSize: 14, color: "#6b7280" }}>LinkedIn</div>
                <a
                  href={DATA.contacts.linkedin}
                  target="_blank"
                  rel="noreferrer"
                >
                  {DATA.contacts.linkedin}
                </a>
              </div>
            </div>
            <div style={{ marginTop: 12, fontSize: 14, color: "#6b7280" }}>
              Prefer WhatsApp/Telegram? Add links here.
            </div>
          </Card>
        </Section>
      </div>

      <footer className="footer">
        <div className="container footerRow">
          <div>© {new Date().getFullYear()} {DATA.name}. All rights reserved.</div>
          <div style={{ display: "flex", gap: 12 }}>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
