// components/Toast.tsx
'use client';

interface ToastProps {
  message: string | null;
}

export default function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[500] surface surface-border border px-4 py-2 rounded-full text-xs shadow-lg animate-fade-in-up">
      {message}
    </div>
  );
}
