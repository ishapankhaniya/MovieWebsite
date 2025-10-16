export default function GettingStarted() {
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="max-w-3xl">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Getting Started</h1>
        <p className="mt-4 text-muted-foreground">
          This page is a placeholder. Tell me what features or pages you want next, and I’ll wire them up.
        </p>
        <ol className="mt-8 space-y-4 list-decimal list-inside">
          <li>Create components and routes for your specific needs.</li>
          <li>Connect APIs or databases (Supabase/Neon) if needed.</li>
          <li>Deploy to Netlify or Vercel when ready.</li>
        </ol>
      </div>
    </section>
  );
}
