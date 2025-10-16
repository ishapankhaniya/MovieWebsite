import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Index() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[hsl(191_97%_67%/.25)] via-transparent to-transparent blur-3xl" />
        </div>
        <div className="container mx-auto px-4 pb-24 pt-20 text-center">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-foreground shadow-sm backdrop-blur">
            <span className="inline-block h-2 w-2 rounded-full bg-[hsl(191_97%_67%)]" />
            Fast, modern, production‑ready
          </p>
          <h1 className="mt-6 text-balance text-4xl font-extrabold tracking-tight md:text-6xl">
            Build a beautiful ReactJS app in minutes
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-muted-foreground md:text-lg">
            TypeScript, Vite, Tailwind, Router, and a curated UI — all set up. Extend it your way.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Link to="/getting-started">
              <Button size="lg">Get started</Button>
            </Link>
            <a href="https://react.dev/learn" target="_blank" rel="noreferrer">
              <Button variant="outline" size="lg">Learn React</Button>
            </a>
          </div>
        </div>
      </section>

      <section className="container mx-auto grid grid-cols-1 gap-6 px-4 pb-24 md:grid-cols-3">
        {[
          {
            title: "Instant Tooling",
            description:
              "Vite dev server, hot reload, and sensible defaults so you can focus on features.",
          },
          {
            title: "UI & Theming",
            description:
              "TailwindCSS + design tokens. Tweak the brand color once and it flows everywhere.",
          },
          {
            title: "API Ready",
            description:
              "Express backend included. Add routes under /api when you need server logic.",
          },
        ].map((f) => (
          <div
            key={f.title}
            className="rounded-xl border bg-card p-6 text-left shadow-sm transition hover:shadow-md"
          >
            <h3 className="text-lg font-semibold">{f.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{f.description}</p>
          </div>
        ))}
      </section>
    </>
  );
}
