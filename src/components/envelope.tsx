import type { ReactNode } from "react";

/** Amplop terbuka; isinya selembar halaman dengan referensi perikop. */
export function Envelope({ children }: { children: ReactNode }) {
  return (
    <div className="envelope">
      <svg className="envelope-back" viewBox="0 0 320 210" aria-hidden="true">
        <path d="M0 96 148 5a23 23 0 0 1 24 0l148 91v98a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#1f6b4a" />
      </svg>
      <div className="letter">{children}</div>
      <svg className="envelope-front" viewBox="0 0 320 114" aria-hidden="true">
        <path d="M0 0 160 72 320 0v98a16 16 0 0 1-16 16H16a16 16 0 0 1-16-16z" fill="#2d8660" />
        <path d="M5 109 118 54M315 109 202 54" stroke="#1f6b4a" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  );
}
