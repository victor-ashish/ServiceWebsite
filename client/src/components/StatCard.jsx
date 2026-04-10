import "../styles/stats.css";

export default function StatCard({ value, label }) {
  return (
    <div className="stat-card card">
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
