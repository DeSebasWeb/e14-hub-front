interface LoadingSpinnerProps {
  fullScreen?: boolean;
}

export default function LoadingSpinner({ fullScreen = false }: LoadingSpinnerProps) {
  const wrapper = fullScreen
    ? 'flex items-center justify-center min-h-screen'
    : 'flex items-center justify-center py-12';

  return (
    <div className={wrapper}>
      <div className="h-9 w-9 animate-spin rounded-full border-[3px] border-gray-200 border-t-primary-600" />
    </div>
  );
}
