export default function StatCardPro({ icon, title, value, change, changeLabel, bgColor, textColor }) {
  const isPositive = change > 0;

  return (
    <div className="card group hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ background: `${bgColor}18` }}>
          <i className={`bi bi-${icon} text-2xl`} style={{ color: bgColor }} aria-hidden="true" />
        </div>
        <div className="flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold" style={{ background: isPositive ? "rgba(99, 102, 241, 0.1)" : "rgba(236, 72, 153, 0.1)", color: isPositive ? "var(--color-primary)" : "var(--color-accent)" }}>
          <i className={`bi bi-${isPositive ? "arrow-up-right" : "arrow-down-right"} text-[14px]`} aria-hidden="true" />
          {Math.abs(change)}%
        </div>
      </div>

      <p className="text-sm mb-1 text-muted">{title}</p>
      <p className="text-2xl md:text-3xl font-black text-white mb-2">{value}</p>
      <p className="text-xs text-muted-strong">{changeLabel}</p>
    </div>
  );
}
