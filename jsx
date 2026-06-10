import { useState } from "react";

const subjects = [
  {
    code: "CS341",
    name: "Theory of Computation",
    type: "Theory",
    difficulty: 5,
    importance: 4,
    priority: 1,
    tag: "START NOW",
    tagColor: "#ef4444",
    prereqs: ["Basic Discrete Mathematics", "Logic & Set Theory"],
    topics: ["DFA / NFA", "Regular Expressions", "CFG & PDA", "Turing Machines", "NP-Completeness"],
    resources: [
      { name: "Neso Academy — TOC Playlist", link: "https://youtube.com/@nesoacademy", type: "YouTube" },
      { name: "Michael Sipser — Intro to Theory of Computation", type: "Book" },
    ],
    note: "Most abstract subject. Zero overlap with your stack. Go in cold and you'll regret it.",
  },
  {
    code: "CS340",
    name: "Operating System",
    type: "Theory",
    difficulty: 4,
    importance: 5,
    priority: 2,
    tag: "HIGH VALUE",
    tagColor: "#f97316",
    prereqs: ["C Programming basics", "Computer Architecture fundamentals"],
    topics: ["Process Scheduling", "Memory Management", "Deadlocks", "File Systems", "Synchronization"],
    resources: [
      { name: "Neso Academy — OS Playlist", link: "https://youtube.com/@nesoacademy", type: "YouTube" },
      { name: "Operating Systems: Three Easy Pieces (free online)", type: "Book" },
    ],
    note: "Conceptually dense but directly relevant to SWE interviews. Microsoft & Goldman love OS questions.",
  },
  {
    code: "CS330",
    name: "Software Engineering",
    type: "Theory",
    difficulty: 2,
    importance: 5,
    priority: 3,
    tag: "MOST IMPORTANT",
    tagColor: "#8b5cf6",
    prereqs: ["Basic programming", "OOP concepts"],
    topics: ["SDLC Models", "Design Patterns", "UML Diagrams", "Testing strategies", "Agile/Scrum"],
    resources: [
      { name: "Knowledge Gate — SE Playlist", type: "YouTube" },
      { name: "Ian Sommerville — Software Engineering (book)", type: "Book" },
    ],
    note: "You already think like a software engineer. This formalizes what you do. Easiest theory, highest career ROI.",
  },
  {
    code: "CS???",
    name: "Data Mining & Data Warehouse",
    type: "Theory",
    difficulty: 3,
    importance: 4,
    priority: 4,
    tag: "ML ADJACENT",
    tagColor: "#06b6d4",
    prereqs: ["SQL basics", "DBMS fundamentals", "Basic Statistics"],
    topics: ["Association Rules", "Clustering", "Classification", "Data Warehousing", "OLAP"],
    resources: [
      { name: "Krish Naik — Data Mining Playlist", type: "YouTube" },
      { name: "Jenny's Lectures — SQL (for DW part)", type: "YouTube" },
    ],
    note: "Directly overlaps with your CardioScan ML work. SQL + basic stats = you're already 40% there.",
  },
  {
    code: "CS383",
    name: "Operating System Lab",
    type: "Lab",
    difficulty: 3,
    importance: 3,
    priority: 5,
    tag: "PARALLEL WITH THEORY",
    tagColor: "#f97316",
    prereqs: ["C / C++ basics", "Linux terminal basics"],
    topics: ["Shell scripting", "Process creation (fork/exec)", "Semaphores", "Memory allocation programs"],
    resources: [
      { name: "GeeksForGeeks — OS Lab Programs", type: "Website" },
      { name: "Neso Academy OS (for theory backing)", type: "YouTube" },
    ],
    note: "Study OS theory and lab in parallel. One reinforces the other.",
  },
  {
    code: "CS387",
    name: "Software Engineering Lab",
    type: "Lab",
    difficulty: 2,
    importance: 3,
    priority: 6,
    tag: "EASY",
    tagColor: "#22c55e",
    prereqs: ["UML basics", "Any programming language"],
    topics: ["UML diagrams", "SRS documents", "Test case writing", "Design documents"],
    resources: [
      { name: "Draw.io — free UML tool", link: "https://draw.io", type: "Tool" },
      { name: "SE theory (CS330) as base", type: "Cross-subject" },
    ],
    note: "Mostly documentation and diagrams. Once you know SE theory, lab is just application.",
  },
  {
    code: "CS386",
    name: "Web Technology Lab",
    type: "Lab",
    difficulty: 1,
    importance: 2,
    priority: 7,
    tag: "YOU ALREADY KNOW THIS",
    tagColor: "#22c55e",
    prereqs: ["HTML / CSS", "JavaScript basics", "React basics"],
    topics: ["HTML/CSS", "JavaScript", "Basic React", "REST APIs", "Forms & routing"],
    resources: [
      { name: "Your own projects (CardioScan, Literary Club)", type: "Experience" },
      { name: "MDN Web Docs — reference only", type: "Website" },
    ],
    note: "You've built full-stack apps with React + Spring Boot + Supabase. This is revision.",
  },
  {
    code: "CS378",
    name: "Data Mining & DW Lab",
    type: "Lab",
    difficulty: 3,
    importance: 3,
    priority: 8,
    tag: "SQL FIRST",
    tagColor: "#06b6d4",
    prereqs: ["SQL proficiency", "Python basics", "Basic ML concepts"],
    topics: ["SQL queries on large datasets", "Weka / Python sklearn", "Association rule mining", "Clustering exercises"],
    resources: [
      { name: "Krish Naik — Python ML basics", type: "YouTube" },
      { name: "Weka tool (free)", type: "Tool" },
    ],
    note: "Get comfortable with SQL JOINs and GROUP BY first. Everything else follows.",
  },
  {
    code: "SD387",
    name: "UX Design",
    type: "Lab",
    difficulty: 1,
    importance: 2,
    priority: 9,
    tag: "EASY",
    tagColor: "#22c55e",
    prereqs: ["None — just design thinking"],
    topics: ["User research", "Wireframing", "Prototyping", "Usability testing", "Figma basics"],
    resources: [
      { name: "Google UX Design Certificate (free audit)", link: "https://coursera.org", type: "Coursera" },
      { name: "Figma — free tool", type: "Tool" },
    ],
    note: "Your minimal aesthetic sense is an actual advantage here. Use Figma, think in user flows.",
  },
  {
    code: "IN301",
    name: "CDT - II",
    type: "Sessional",
    difficulty: 1,
    importance: 1,
    priority: 10,
    tag: "INTERNAL ONLY",
    tagColor: "#6b7280",
    prereqs: ["N/A"],
    topics: ["College-defined content"],
    resources: [
      { name: "Attend class, take notes — no external resource needed", type: "College" },
    ],
    note: "Internal college subject. No external prep needed. Just show up and note what's required.",
  },
];

const difficultyLabel = (d) => {
  if (d === 5) return "Very Hard";
  if (d === 4) return "Hard";
  if (d === 3) return "Medium";
  if (d === 2) return "Easy";
  return "Very Easy";
};

const difficultyColor = (d) => {
  if (d === 5) return "#ef4444";
  if (d === 4) return "#f97316";
  if (d === 3) return "#eab308";
  if (d === 2) return "#22c55e";
  return "#86efac";
};

const importanceColor = (i) => {
  if (i === 5) return "#8b5cf6";
  if (i === 4) return "#6366f1";
  if (i === 3) return "#3b82f6";
  if (i === 2) return "#64748b";
  return "#374151";
};

const resourceTypeColor = (t) => {
  if (t === "YouTube") return "#ef4444";
  if (t === "Book") return "#f97316";
  if (t === "Website") return "#3b82f6";
  if (t === "Tool") return "#8b5cf6";
  if (t === "Coursera") return "#06b6d4";
  if (t === "Experience") return "#22c55e";
  return "#6b7280";
};

export default function App() {
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState("All");

  const filters = ["All", "Theory", "Lab", "Sessional"];
  const filtered = filter === "All" ? subjects : subjects.filter(s => s.type === filter || (filter === "Lab" && s.type === "Sessional"));

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0a0a0a",
      fontFamily: "'Inter', 'Helvetica Neue', sans-serif",
      padding: "32px 16px",
      color: "#e5e7eb",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        .card {
          background: #111;
          border: 1px solid #1f1f1f;
          border-radius: 12px;
          margin-bottom: 10px;
          transition: border-color 0.2s ease, transform 0.2s ease;
          overflow: hidden;
        }
        .card:hover { border-color: #333; }
        .card-header {
          padding: 18px 20px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 14px;
          user-select: none;
        }
        .expand-body {
          padding: 0 20px 20px 20px;
          border-top: 1px solid #1a1a1a;
          animation: fadeIn 0.25s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .dot-bar {
          display: flex; gap: 4px; align-items: center;
        }
        .dot {
          width: 8px; height: 8px; border-radius: 50%;
          transition: background 0.2s;
        }
        .badge {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 3px 8px;
          border-radius: 4px;
          text-transform: uppercase;
          white-space: nowrap;
        }
        .res-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #1a1a1a;
          border-radius: 6px;
          padding: 6px 10px;
          font-size: 12px;
          margin: 4px 4px 0 0;
          border: 1px solid #222;
        }
        .res-dot {
          width: 6px; height: 6px; border-radius: 50%; flex-shrink: 0;
        }
        .topic-chip {
          display: inline-block;
          background: #161616;
          border: 1px solid #252525;
          border-radius: 4px;
          padding: 4px 8px;
          font-size: 11px;
          color: #9ca3af;
          margin: 3px 3px 0 0;
        }
        .filter-btn {
          background: transparent;
          border: 1px solid #222;
          color: #9ca3af;
          padding: 6px 14px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s;
          letter-spacing: 0.04em;
        }
        .filter-btn:hover { border-color: #444; color: #e5e7eb; }
        .filter-btn.active {
          background: #fff;
          color: #000;
          border-color: #fff;
        }
        .priority-num {
          width: 26px; height: 26px;
          background: #1a1a1a;
          border: 1px solid #252525;
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px;
          font-weight: 700;
          color: #6b7280;
          flex-shrink: 0;
        }
        .chevron {
          margin-left: auto;
          color: #4b5563;
          font-size: 12px;
          transition: transform 0.2s;
          flex-shrink: 0;
        }
        .chevron.open { transform: rotate(180deg); }
        .section-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #4b5563;
          text-transform: uppercase;
          margin: 16px 0 8px 0;
        }
        .note-box {
          background: #0f0f0f;
          border-left: 2px solid #333;
          padding: 10px 14px;
          border-radius: 0 6px 6px 0;
          font-size: 12px;
          color: #9ca3af;
          line-height: 1.6;
          margin-top: 14px;
        }
        .star-row { display: flex; gap: 3px; align-items: center; }
        .star { font-size: 11px; }
      `}</style>

      {/* Header */}
      <div style={{ maxWidth: 720, margin: "0 auto 32px auto" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.15em", color: "#4b5563", textTransform: "uppercase", marginBottom: 8 }}>
          B.Tech CSE · Semester 3 · CVR Global University
        </div>
        <h1 style={{ fontSize: 28, fontWeight: 700, margin: "0 0 4px 0", letterSpacing: "-0.02em", color: "#f9fafb" }}>
          Subject Dashboard
        </h1>
        <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 24px 0" }}>
          10 subjects · Prerequisites, resources & priority — all in one place
        </p>

        {/* Filters */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {filters.map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {filtered.map((s, i) => {
          const isOpen = expanded === s.code;
          return (
            <div key={s.code} className="card" style={{
              animationDelay: `${i * 40}ms`,
              animation: "fadeIn 0.3s ease both",
            }}>
              <div className="card-header" onClick={() => setExpanded(isOpen ? null : s.code)}>
                {/* Priority */}
                <div className="priority-num">{s.priority}</div>

                {/* Name block */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "#f3f4f6" }}>{s.name}</span>
                    <span className="badge" style={{ background: s.tagColor + "20", color: s.tagColor }}>
                      {s.tag}
                    </span>
                  </div>
                  <div style={{ fontSize: 11, color: "#4b5563", marginTop: 3, display: "flex", gap: 10 }}>
                    <span>{s.code}</span>
                    <span>·</span>
                    <span>{s.type}</span>
                  </div>
                </div>

                {/* Difficulty dots */}
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, flexShrink: 0 }}>
                  <div className="dot-bar">
                    {[1,2,3,4,5].map(n => (
                      <div key={n} className="dot" style={{
                        background: n <= s.difficulty ? difficultyColor(s.difficulty) : "#1f1f1f"
                      }} />
                    ))}
                  </div>
                  <div style={{ fontSize: 10, color: "#4b5563" }}>{difficultyLabel(s.difficulty)}</div>
                </div>

                <div className={`chevron ${isOpen ? "open" : ""}`}>▼</div>
              </div>

              {isOpen && (
                <div className="expand-body">

                  {/* Importance */}
                  <div style={{ display: "flex", gap: 20, marginTop: 16, flexWrap: "wrap" }}>
                    <div>
                      <div className="section-label">Importance</div>
                      <div className="star-row">
                        {[1,2,3,4,5].map(n => (
                          <span key={n} className="star" style={{ color: n <= s.importance ? importanceColor(s.importance) : "#1f1f1f" }}>★</span>
                        ))}
                        <span style={{ fontSize: 11, color: "#6b7280", marginLeft: 6 }}>{s.importance}/5</span>
                      </div>
                    </div>
                    <div>
                      <div className="section-label">Difficulty</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: difficultyColor(s.difficulty) }}>
                        {difficultyLabel(s.difficulty)}
                      </div>
                    </div>
                    <div>
                      <div className="section-label">Study Priority</div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: "#f9fafb" }}>#{s.priority} of 10</div>
                    </div>
                  </div>

                  {/* Prerequisites */}
                  <div className="section-label" style={{ marginTop: 16 }}>Prerequisites</div>
                  <div>
                    {s.prereqs.map(p => (
                      <span key={p} className="topic-chip" style={{ color: "#d1d5db", borderColor: "#2a2a2a" }}>⚙ {p}</span>
                    ))}
                  </div>

                  {/* Topics */}
                  <div className="section-label">Key Topics</div>
                  <div>
                    {s.topics.map(t => (
                      <span key={t} className="topic-chip">→ {t}</span>
                    ))}
                  </div>

                  {/* Resources */}
                  <div className="section-label">Resources</div>
                  <div>
                    {s.resources.map((r, idx) => (
                      <div key={idx} className="res-pill">
                        <div className="res-dot" style={{ background: resourceTypeColor(r.type) }} />
                        <span style={{ color: "#d1d5db" }}>{r.name}</span>
                        <span style={{
                          fontSize: 9,
                          fontWeight: 700,
                          color: resourceTypeColor(r.type),
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                          marginLeft: 2
                        }}>{r.type}</span>
                      </div>
                    ))}
                  </div>

                  {/* Note */}
                  <div className="note-box">
                    <span style={{ color: "#6b7280", fontWeight: 600, fontSize: 10, textTransform: "uppercase", letterSpacing: "0.08em" }}>Note · </span>
                    {s.note}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ maxWidth: 720, margin: "24px auto 0 auto", display: "flex", gap: 16, flexWrap: "wrap" }}>
        {[["YouTube", "#ef4444"], ["Book", "#f97316"], ["Website", "#3b82f6"], ["Tool", "#8b5cf6"], ["Coursera", "#06b6d4"]].map(([label, color]) => (
          <div key={label} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "#4b5563" }}>
            <div style={{ width: 6, height: 6, borderRadius: "50%", background: color }} />