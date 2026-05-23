interface StatusBadgeProps {
  isOpen: boolean;
  size?: "sm" | "md";
}

export default function StatusBadge({ isOpen, size = "sm" }: StatusBadgeProps) {
  const padding = size === "sm" ? "px-2 py-0.5" : "px-3 py-1";
  const text = size === "sm" ? "text-[10px]" : "text-xs";

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${padding} ${text} rounded-full font-bold uppercase tracking-wide ${
        isOpen
          ? "bg-open-green/10 text-open-green"
          : "bg-closed-red/10 text-closed-red"
      }`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full ${
          isOpen ? "bg-open-green" : "bg-closed-red"
        }`}
      />
      {isOpen ? "Abierto" : "Cerrado"}
    </span>
  );
}
