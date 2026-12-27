interface ToastProps {
  message: string;
  visible: boolean;
}

export function Toast({ message, visible }: ToastProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="brutal-border brutal-shadow fixed right-6 bottom-6 z-50 rounded-md bg-[#ffd23f] px-4 py-3 text-sm font-bold text-[#111111]"
    >
      {message}
    </div>
  );
}
