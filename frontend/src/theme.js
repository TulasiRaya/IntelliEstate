export const theme = {
  colors: {
    primary: "#6366F1",
    primaryDark: "#4F46E5",
    accent: "#EC4899",
    success: "#10B981",
    warning: "#F59E0B",
    danger: "#EF4444",
    text: "#111827",
    textSoft: "#374151",
    muted: "#6B7280",
    faint: "#9CA3AF",
    line: "#E5E7EB",
    surface: "#FFFFFF",
    surfaceSoft: "#F9FAFB",
    heroStart: "#F3F4F6",
    heroMid: "#E0E7FF",
    heroEnd: "#FCE7F3",
  },
  gradient: "linear-gradient(135deg, #6366F1, #EC4899)",
  heroGradient: "linear-gradient(135deg, #F3F4F6 0%, #E0E7FF 52%, #FCE7F3 100%)",
};

export function formatCurrency(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return "-";
  if (n >= 10000000) return `Rs ${(n / 10000000).toFixed(2)}Cr`;
  if (n >= 100000) return `Rs ${(n / 100000).toFixed(1)}L`;
  return `Rs ${n.toLocaleString("en-IN")}`;
}
