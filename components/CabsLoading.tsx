export default function CabsLoading() {
  return (
    <div className="container mx-auto px-4 py-10" aria-busy="true">
      <p role="status" className="mb-6 text-muted-foreground">
        Loading available cabs…
      </p>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3" aria-hidden="true">
        <div className="h-80 animate-pulse rounded-md border bg-card" />
        <div className="space-y-8 lg:col-span-2">
          <div className="h-60 animate-pulse rounded-md border bg-card" />
          <div className="h-60 animate-pulse rounded-md border bg-card" />
        </div>
      </div>
    </div>
  );
}
