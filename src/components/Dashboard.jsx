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

  const easyEnd = (leetcode.easy / leetcode.solved) * 100;
  const mediumEnd = easyEnd + (leetcode.medium / leetcode.solved) * 100;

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

        <h3 className="dash-subhead">Progress</h3>
        <div className="dash-grid">
          <div className="dash-card">
            <h3>SGPA trend</h3>
            <SgpaChart semesters={semesters} target={9} />
          </div>

          <div className="dash-card">
            <h3>LeetCode</h3>
            <div
              className="dash-donut"
              style={{ background: `conic-gradient(#2dd4bf 0 ${easyEnd}%, #fbbf24 0 ${mediumEnd}%, #f87171 0)` }}
            >
              <div><strong>{leetcode.solved}</strong><span>solved</span></div>
            </div>
            <div className="dash-legend">
              <span style={{ color: '#2dd4bf' }}>Easy {leetcode.easy}</span>
              <span style={{ color: '#fbbf24' }}>Medium {leetcode.medium}</span>
              <span style={{ color: '#f87171' }}>Hard {leetcode.hard}</span>
            </div>
            <p className="dash-badges">Badges: {leetcode.badges.join(', ')}</p>
          </div>

          <div className="dash-card">
            <h3>Project progress</h3>
            {projects.map((p) => (
              <div className="dash-project" key={p.name}>
                <div><span>{p.name}</span><b>{p.min}–{p.max}%</b></div>
                <div className="dash-meter">
                  <i style={{ width: `${p.max}%`, opacity: 0.35 }} />
                  <i style={{ width: `${p.min}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="dash-grid">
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
        </div>

        <p className="dash-updated">Last updated: {lastUpdated}</p>
      </div>
    </div>
  );
};

const SgpaChart = ({ semesters, target }) => {
  const x = (i) => 30 + i * (260 / (semesters.length - 1));
  const y = (v) => 140 - (v - 7) * 45; // axis runs from 7 to 10
  const done = semesters
    .map((s, i) => ({ ...s, i }))
    .filter((s) => s.sgpa !== null);

  return (
    <svg className="dash-line" viewBox="0 0 320 170" role="img" aria-label="SGPA by semester">
      <line x1="20" x2="300" y1={y(target)} y2={y(target)} stroke="currentColor" strokeDasharray="4 4" opacity="0.5" />
      <text x="300" y={y(target) + 14} textAnchor="end">Target {target}.0</text>
      <polyline
        points={done.map((s) => `${x(s.i)},${y(s.sgpa)}`).join(' ')}
        fill="none" stroke="var(--accent)" strokeWidth="3"
      />
      {done.map((s) => (
        <g key={s.sem}>
          <circle cx={x(s.i)} cy={y(s.sgpa)} r="4" fill="var(--accent)" />
          <text x={x(s.i)} y={y(s.sgpa) - 10} textAnchor="middle">{s.sgpa.toFixed(2)}</text>
        </g>
      ))}
      {semesters.map((s, i) => (
        <text key={s.sem} x={x(i)} y="164" textAnchor="middle">Sem {s.sem}</text>
      ))}
    </svg>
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