import s from "./home.module.css";

/* פתק של במאי על צילום. שלושה בכל האתר, לא יותר. מוסתר מקורא מסך: אותן מילים כתובות כטקסט בפתיחה. */
export function Slip({ className, children }: { className: string; children: string }) {
  return (
    <span className={`${s.slip} ${className}`} aria-hidden>
      {children}
    </span>
  );
}
