import { AlertCircle } from 'lucide-react';

interface ErrorAlertProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorAlert({ message, onRetry }: ErrorAlertProps) {
  return (
    <div className="animate-fade-in flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4">
      <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-500" />
      <div>
        <p className="text-sm text-red-800">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="mt-2 text-sm font-medium text-red-600 underline hover:text-red-800"
          >
            Reintentar
          </button>
        )}
      </div>
    </div>
  );
}
