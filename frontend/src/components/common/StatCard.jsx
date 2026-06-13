export default function StatCard({ title, value, subtitle, icon, color = "#6366F1", trend }) {
  return (
    <div className="card p-6">
      <div className="flex items-start justify-between mb-3">
        <div>
          <p className="text-sm font-semibold mb-1 text-muted">{title}</p>
          <p className="text-3xl font-black" style={{ color }}>{value}</p>
          {subtitle && <p className="text-xs mt-1 text-muted">{subtitle}</p>}
        </div>
        {icon && (
          <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: `${color}15` }}>
            <i className={`bi bi-${icon} text-2xl`} style={{ color }} aria-hidden="true" />
          </div>
        )}
      </div>
      {trend && (
        <div className="flex items-center gap-1 text-xs font-semibold">
          <span style={{ color: trend > 0 ? "var(--color-primary)" : "var(--color-accent)" }}>{trend > 0 ? "Up" : "Down"} {Math.abs(trend)}%</span>
          <span className="text-muted">vs last month</span>
        </div>
      )}
    </div>
  );
}
