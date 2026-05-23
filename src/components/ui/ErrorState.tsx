import Icon from "./Icon";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

export default function ErrorState({
  message = "No pudimos cargar la información.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center px-4">
      <div className="w-16 h-16 rounded-full bg-closed-red/10 text-closed-red flex items-center justify-center mb-3">
        <Icon name="error_outline" className="text-[28px]" />
      </div>
      <p className="text-text-gray max-w-sm mb-4">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex items-center gap-2 bg-carbon text-cream px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-carbon/90 transition-colors"
        >
          <Icon name="refresh" className="text-[18px]" />
          Reintentar
        </button>
      )}
    </div>
  );
}
