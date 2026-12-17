type LoadErrorComponentProps = {
  onRetry?: () => void;
};

const LoadErrorComponent = ({ onRetry }: LoadErrorComponentProps) => {
  return (
    <div role="alert" className="flex flex-col items-center gap-4 text-center">
      <p className="text-lg font-semibold">Could not load the words.</p>
      <p className="text-sm text-(--pending-color)">Check your connection and try again.</p>
      <button
        onClick={onRetry}
        className="rounded bg-(--accent-color) px-6! py-2! cursor-pointer text-(--bg-color) font-semibold hover:brightness-90 transition">
        Try again
      </button>
    </div>
  );
};

export default LoadErrorComponent;
