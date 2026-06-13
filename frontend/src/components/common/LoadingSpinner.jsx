export default function LoadingSpinner({ text = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 gap-3">
      <div className="w-10 h-10 rounded-full border-4 animate-spin spinner-ring" />
      <p className="text-sm text-muted">{text}</p>
    </div>
  );
}
