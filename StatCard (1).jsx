import Icon from "./Icon.jsx";

export default function StatCard({ icon, label, value, tone }) {
  return (
    <div className={`stat ${tone}`}>
      <span className="stat-icon"><Icon name={icon} size={20} /></span>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}
