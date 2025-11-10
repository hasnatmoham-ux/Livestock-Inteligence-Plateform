export default function KpiCard({ label, value, delta, icon: Icon }) {
  return (
    <div className="card kpi">
      <div className="card-title">
        <span className="label">{label}</span>
        {Icon && <Icon size={20} color="#16a34a" />}
      </div>
      <div className="value">{value}</div>
      {delta && <div className="delta">{delta}</div>}
    </div>
  );
}
