export function JsonViewer({ data }: { data: unknown }) {
  return (
    <pre className="rounded-lg bg-background border border-border p-4 text-[11px] font-mono overflow-auto max-h-64 text-muted-foreground">
      {JSON.stringify(data, null, 2)}
    </pre>
  );
}
