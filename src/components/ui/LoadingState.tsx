interface LoadingStateProps {
  message?: string;
  className?: string;
}

export default function LoadingState({
  message = "Cargando…",
  className = "",
}: LoadingStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-16 text-text-gray ${className}`}
    >
      <div className="w-10 h-10 rounded-full border-2 border-light-gray border-t-gold animate-spin mb-3" />
      <p className="text-sm">{message}</p>
    </div>
  );
}
