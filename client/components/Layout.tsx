import { Link, Outlet, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Layout() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <div className="max-h-screen flex flex-col bg-gradient-to-b from-[hsl(210_60%_98%)] via-[hsl(210_60%_98%)] to-[hsl(210_40%_96%)]">
      {/* <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-white/60 bg-white/70 border-b">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-md bg-[hsl(191_97%_67%)] shadow-inner shadow-[hsl(191_97%_37%)]" />
            <span className="text-lg font-semibold tracking-tight">ReactJS App</span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link to="/getting-started" className="hidden sm:block">
              <Button variant={isHome ? "default" : "outline"} size="sm">Getting Started</Button>
            </Link>
            <Link to="/login" className="hidden sm:block">
              <Button variant="outline" size="sm">Login</Button>
            </Link>
            <a
              href="https://react.dev/"
              target="_blank"
              rel="noreferrer"
            >
              <Button variant="ghost" size="sm">React Docs</Button>
            </a>
          </nav>
        </div>
      </header> */}

      <main className="flex-1">
        <Outlet />
      </main>

      {/* <footer className="border-t">
        <div className="container mx-auto px-4 py-8 text-sm text-muted-foreground flex items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} ReactJS App. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <a className="hover:text-foreground" href="https://react.dev/learn" target="_blank" rel="noreferrer">Learn</a>
            <a className="hover:text-foreground" href="https://github.com/facebook/react" target="_blank" rel="noreferrer">GitHub</a>
          </div>
        </div>
      </footer> */}
    </div>
  );
}
