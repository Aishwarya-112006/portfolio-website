import data from '../data/dashboard.json';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const { cgpa, lastUpdated, semesters, timeline, leetcode, competitions, goals, projects } = data;

  const stats = [
    { label: 'CGPA', value: cgpa },
    { label: 'LeetCode solved', value: leetcode.solved },
    { label: 'Competitions', value: competitions.length },
    { label: 'Projects', value: projects.length },
  ];

  return (
    <div className="section dashboard">
      <div className="container">
        <div className="section-heading">
          <h2>Dashboard</h2>
        </div>

        <div className="dash-stats">
          {stats.map((s) => (
            <div className="dash-card dash-stat" key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>

        <div className="dash-grid">
          <div className="dash-card">
            <h3>SGPA by semester</h3>
            <div className="dash-chart">
              {semesters.map((s) => (
                <div className="dash-col" key={s.sem}>
                  <span>{s.sgpa?.toFixed(2) ?? 'Pending'}</span>
                  <div className="dash-track">
                    <div className="dash-bar" style={{ height: `${(s.sgpa ?? 0) * 10}%` }} />
                  </div>
                  <span>Sem {s.sem}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="dash-card">
            <h3>LeetCode</h3>
            <List items={[
              ['Easy', leetcode.easy],
              ['Medium', leetcode.medium],
              ['Hard', leetcode.hard],
              ['Badges', leetcode.badges.join(', ')],
            ]} />
          </div>

          <div className="dash-card">
            <h3>Timeline</h3>
            <List items={timeline.map((t) => [`${t.year} · ${t.title}`, t.detail])} />
          </div>

          <div className="dash-card">
            <h3>2027 goals</h3>
            <List items={goals.map((g) => [g.title, g.status])} />
          </div>

          <div className="dash-card">
            <h3>Competitions</h3>
            <List items={competitions.map((c) => [c.name, c.result])} />
          </div>

          <div className="dash-card">
            <h3>Project tracker</h3>
            <List items={projects.map((p) => [p.name, p.status])} />
          </div>
        </div>

        <p className="dash-updated">Last updated: {lastUpdated}</p>
      </div>
    </div>
  );
};

const List = ({ items }) => (
  <ul className="dash-list">
    {items.map(([left, right]) => (
      <li key={left}>
        <span>{left}</span>
        {right && <b>{right}</b>}
      </li>
    ))}
  </ul>
);

export default Dashboard;