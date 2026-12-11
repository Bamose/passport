export function HashText({ value }: { value: string }) {
  return (
    <span className="font-mono text-xs text-muted-foreground" title={value}>
      {value.slice(0, 12)}…
    </span>
  );
}
