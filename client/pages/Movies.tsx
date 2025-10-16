import { useMemo } from "react";
import { Plus, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface Movie {
  id: number;
  title: string;
  year: number;
  image: string;
}

const sampleMovies: Movie[] = [
  { id: 1, title: "Movie 1", year: 2021, image: "/placeholder.svg" },
  { id: 2, title: "Movie 2", year: 2022, image: "/placeholder.svg" },
  { id: 3, title: "Movie 3", year: 2020, image: "/placeholder.svg" },
  { id: 4, title: "Movie 4", year: 2019, image: "/placeholder.svg" },
  { id: 5, title: "Movie 5", year: 2023, image: "/placeholder.svg" },
  { id: 6, title: "Movie 6", year: 2021, image: "/placeholder.svg" },
  { id: 7, title: "Movie 7", year: 2022, image: "/placeholder.svg" },
  { id: 8, title: "Movie 8", year: 2018, image: "/placeholder.svg" },
];

export default function Movies() {
  const navigate = useNavigate();

  const movies = useMemo(() => sampleMovies, []);

  return (
    <div
      className="relative min-h-screen w-full"
      style={{ background: "#093545" }}
    >
      {/* Decorative top waves */}

      {/* Main Content */}
      <main className="relative z-10 min-h-screen text-white">
        <div className="container py-10">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="text-4xl md:text-5xl font-semibold font-Montserrat tracking-tight flex items-center">
                My movies
              </div>
              <div
                onClick={() => {
                  navigate("/AddMovie");
                }}
                className="cursor-pointer mt-2 inline-flex items-center gap-2 rounded-md text-sm font-bold text-white hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <svg
                  width="26"
                  height="26"
                  viewBox="0 0 28 28"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15.3334 7.33332H12.6667V12.6667H7.33342V15.3333H12.6667V20.6667H15.3334V15.3333H20.6667V12.6667H15.3334V7.33332ZM14.0001 0.666656C6.64008 0.666656 0.666748 6.63999 0.666748 14C0.666748 21.36 6.64008 27.3333 14.0001 27.3333C21.3601 27.3333 27.3334 21.36 27.3334 14C27.3334 6.63999 21.3601 0.666656 14.0001 0.666656ZM14.0001 24.6667C8.12008 24.6667 3.33341 19.88 3.33341 14C3.33341 8.11999 8.12008 3.33332 14.0001 3.33332C19.8801 3.33332 24.6667 8.11999 24.6667 14C24.6667 19.88 19.8801 24.6667 14.0001 24.6667Z"
                    fill="white"
                  />
                </svg>
              </div>
            </div>

            <button
              aria-label="Logout"
              className="inline-flex items-center gap-2 text-sm font-semibold hover:opacity-90"
              onClick={() => {
                navigate("/");
              }}
            >
              Logout
              <LogOut className="h-5 w-5" />
            </button>
          </div>

          {/* Grid */}
          <section className="my-[120px]">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {movies.map((m) => (
                <article
                  key={m.id}
                  className="rounded-xl bg-[#224957] p-2 pb-4 ring-1 ring-border/20 backdrop-blur"
                >
                  <div className="relative overflow-hidden rounded-lg">
                    <img
                      src={m.image}
                      alt={m.title}
                      className="aspect-[2/3] w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="mt-3 px-2">
                    <h3 className="text-lg font-medium leading-7">{m.title}</h3>
                    <p className="text-sm text-white/70">{m.year}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Pagination */}
          <nav
            aria-label="Pagination"
            className="flex items-center justify-center gap-3 text-white"
          >
            <button className="px-3 py-1.5 text-sm font-bold hover:opacity-90">
              Prev
            </button>
            <button className="h-8 w-8 rounded bg-[#2BD17E] text-sm font-bold">
              1
            </button>
            <button className="h-8 w-8 rounded bg-[#224957] text-sm font-bold">
              2
            </button>
            <button className="px-3 py-1.5 text-sm font-bold hover:opacity-90">
              Next
            </button>
          </nav>
        </div>
      </main>

      {/* Decorative bottom waves */}
      <svg
        width="1440"
        height="111"
        viewBox="0 0 1440 111"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-full"
        preserveAspectRatio="none"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 0L59.625 4.17052C120.375 8.34104 239.625 16.6821 360 30.7977C480.375 45.2341 599.625 65.7659 720 69.9364C840.375 74.1069 959.625 61.5954 1080 57.7457C1200.38 53.5751 1319.62 57.7457 1380.38 59.6705L1440 61.5954V111H1380.38C1319.62 111 1200.38 111 1080 111C959.625 111 840.375 111 720 111C599.625 111 480.375 111 360 111C239.625 111 120.375 111 59.625 111H0V0Z"
          fill="#20DF7F"
          fillOpacity="0.09"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M0 44.4L48 53.28C96 62.16 192 79.92 288 75.48C384 71.04 480 44.4 576 26.64C672 8.88 768 0 864 0C960 0 1056 8.88 1152 24.42C1248 39.96 1344 62.16 1392 73.26L1440 84.36V111H1392C1344 111 1248 111 1152 111C1056 111 960 111 864 111C768 111 672 111 576 111C480 111 384 111 288 111C192 111 96 111 48 111H0V44.4Z"
          fill="#E5E5E5"
          fillOpacity="0.13"
        />
      </svg>
    </div>
  );
}
