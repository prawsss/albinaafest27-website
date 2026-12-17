export function Card({ className = "", children, ...props }) {
  return (
    <div
      className={`rounded-xl border border-amber-500/20 bg-neutral-950/90 text-amber-50 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardContent({ className = "", children, ...props }) {
  return (
    <div className={`p-6 ${className}`} {...props}>
      {children}
    </div>
  );
}