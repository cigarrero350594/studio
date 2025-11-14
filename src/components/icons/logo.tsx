export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 font-headline ${className}`}>
      <span className="font-bold text-xl tracking-tighter text-primary">KÄRCHER</span>
      <span className="font-medium text-xl text-muted-foreground opacity-80">SalesFlow</span>
    </div>
  );
}
