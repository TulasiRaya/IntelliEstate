export default function ShapBar({ explanations }) {
  if (!explanations?.length) return null;
  const max = Math.max(...explanations.map((e) => Math.abs(e.impact)));
  return (
    <div className="card">
      <h4 className="text-sm font-semibold mb-4 text-primary">Why this price? (AI Explanation)</h4>
      <div className="space-y-3">
        {explanations.map((e, i) => {
          const positive = e.direction === "up";
          const impactText = e.impact >= 100000
            ? `₹${(e.impact / 100000).toFixed(1)}L`
            : `₹${Math.abs(e.impact).toLocaleString()}`;
          return (
            <div key={i}>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-muted">{e.feature}</span>
                <span className="font-semibold" style={{ color: positive ? "var(--color-primary)" : "var(--color-accent)" }}>
                  {positive ? "+" : ""}{impactText}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#E5E7EB]">
                <div
                  className="h-2 rounded-full transition-all"
                  style={{
                    width: `${(Math.abs(e.impact) / max) * 100}%`,
                    background: positive ? "var(--color-primary)" : "var(--color-accent)",
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
