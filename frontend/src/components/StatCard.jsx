export default function StatCard({ label, value, sub, icon: Icon }) {
  return (
    <div className="panel p-5">
      <div className="flex justify-between text-sm text-muted">
        <span>{label}</span>
        {Icon && <Icon size={18} />}
      </div>
      <div className="mt-3 text-2xl font-extrabold tracking-tight">{value}</div>
      <div className="mt-1 text-xs text-muted">{sub}</div>
    </div>
  );
}
