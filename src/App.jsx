import React from "react";
import "./styles.css";

const student = {
  name: "Ananya Rao",
  squad: "Squad 69",
  classYear: "Class of 2028",
  program: "B.Tech in Computer Science and Engineering",
  specialization: "Software Product Engineering",
  university: "A University",
  initials: "AR",
};

const apps = [
  { title: "Livebooks", icon: "▶", notifications: 0 },
  { title: "Dojo", icon: "T", notifications: 0 },
  { title: "Mail", icon: "📁", notifications: 0 },
  { title: "Chat", icon: "✉", notifications: 0 },
  { title: "Calendar", icon: "📅", notifications: 0 },
  { title: "Kalvium Support", icon: "⭕", notifications: 0 },
  { title: "Markers", icon: "■", notifications: 0 },
  { title: "My Internships", icon: "◻", notifications: 0 },
  { title: "Placement Drives", icon: "📦", notifications: 3 },
  { title: "Showcase", icon: "🟧", notifications: 0 },
  { title: "Attendance Hub", icon: "☰", notifications: 0 },
  { title: "Attempts Corner", icon: "🟪", notifications: 0 },
  { title: "Files", icon: "🟨", notifications: 0 },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="k-logo">K</div>
      <div className="rail-initials">{student.initials}</div>
    </aside>
  );
}

function ProfileCard() {
  return (
    <section className="profile-card">
      <div>
        <h2>Hi {student.name}</h2>

        <p>
          ○ {student.squad} &nbsp;&nbsp;&nbsp; ○ {student.classYear}
        </p>

        <p>
          □ {student.program}
          <br />
          ({student.specialization})
        </p>

        <p>△ {student.university}</p>
      </div>

      <div className="university-card">
        <div className="seal"></div>
        <strong>A</strong>
        <small>UNIVERSITY</small>
      </div>
    </section>
  );
}

function DayPanel() {
  return (
    <section className="day-section">
      <div className="section-title-row">
        <h3>My Day</h3>
        <a href="/">View Schedule &gt;</a>
      </div>

      <div className="empty-day">
        <div className="coffee">☕</div>
        <p>Looks like nothing is planned</p>
      </div>
    </section>
  );
}

function AppCard({ app }) {
  return (
    <div className="app-card">
      {app.notifications > 0 && (
        <span className="badge">{app.notifications}</span>
      )}

      <div className="icon-box">{app.icon}</div>

      <div className="app-title">{app.title}</div>
    </div>
  );
}

export default function App() {
  return (
    <div className="shell">
      <Sidebar />

      <main className="content">
        <div className="main-column">
          <ProfileCard />
          <DayPanel />
        </div>

        <aside className="apps-column">
          <h3>My Kalvium Apps</h3>

          <div className="apps-grid">
            {apps.map((app) => (
              <AppCard key={app.title} app={app} />
            ))}
          </div>
        </aside>
      </main>
    </div>
  );
}