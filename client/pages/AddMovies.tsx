import { useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

interface Movie {
  id: number;
  title: string;
  year: number;
  image: string;
}

export default function AddMovie() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [imageSrc, setImageSrc] = useState<string>("");
  const [touched, setTouched] = useState<{ title?: boolean; year?: boolean }>(
    {}
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const currentYear = useMemo(() => new Date().getFullYear(), []);

  const titleError = !title.trim()
    ? "Title is required"
    : title.trim().length < 2
      ? "Title is too short"
      : "";
  const y = parseInt(year, 10);
  const yearError = Number.isNaN(y)
    ? "Enter a valid year"
    : y < 1888 || y > currentYear
      ? `Year must be between 1888 and ${currentYear}`
      : year.length !== 4
        ? "Use 4 digits"
        : "";
  const isValid = !titleError && !yearError;

  function readFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setImageSrc(reader.result);
    };
    reader.readAsDataURL(file);
  }

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (f) readFile(f);
  }

  function onDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    const f = e.dataTransfer.files?.[0];
    if (f) readFile(f);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isValid) return;

    const stored = JSON.parse(
      localStorage.getItem("customMovies") || "[]"
    ) as Movie[];
    const maxId = stored.reduce((m, it) => Math.max(m, it.id), 0);
    const movie: Movie = {
      id: maxId + 1 || Date.now(),
      title: title.trim(),
      year: parseInt(year, 10),
      image: imageSrc || "/placeholder.svg",
    };
    localStorage.setItem("customMovies", JSON.stringify([movie, ...stored]));
    navigate("/");
  }

  return (
    <div
      className="relative min-h-screen flex flex-col items-center justify-center"
      style={{ background: "#093545" }}
    >
      <h1 className="text-white text-3xl font-semibold mb-8">
        Create a new movie
      </h1>

      <form
        onSubmit={onSubmit}
        className="flex flex-col md:flex-row items-start justify-center gap-10 w-full max-w-4xl"
      >
        {/* Image upload area */}
        <div
          onDragOver={(e) => e.preventDefault()}
          onDrop={onDrop}
          className={`relative flex items-center justify-center w-64 h-80 rounded-lg border-2 ${
            imageSrc ? "border-transparent" : "border-dashed border-white/50"
          } bg-[#224957]`}
        >
          {imageSrc ? (
            <img
              src={imageSrc}
              alt="Preview"
              className="h-full w-full object-cover rounded-lg"
            />
          ) : (
            <div className="flex flex-col items-center text-white/80 text-sm">
              <svg
                className="mb-2 h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M18 15V18H6V15H4V18C4 19.1 4.9 20 6 20H18C19.1 20 20 19.1 20 18V15H18ZM17 11L15.59 9.59L13 12.17V4H11V12.17L8.41 9.59L7 11L12 16L17 11Z"
                  fill="white"
                />
              </svg>
              <p>Drop an image here</p>
              <p className="text-xs mt-1">or click to upload</p>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={onFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer"
          />
        </div>

        {/* Right side form fields */}
        <div className="flex flex-col gap-5 w-full max-w-xs">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={() => setTouched((t) => ({ ...t, title: true }))}
            placeholder="Title"
            className={`h-11 w-full rounded-lg bg-[#224957] text-white placeholder:text-white/60 px-4 text-sm outline-none focus:ring-2 ${
              touched.title && titleError
                ? "ring-red-500"
                : "ring-transparent focus:ring-[#2BD17E]"
            }`}
          />
          {touched.title && titleError && (
            <p className="text-xs text-red-400 -mt-3">{titleError}</p>
          )}

          <input
            inputMode="numeric"
            pattern="\d*"
            maxLength={4}
            value={year}
            onChange={(e) => setYear(e.target.value.replace(/[^0-9]/g, ""))}
            onBlur={() => setTouched((t) => ({ ...t, year: true }))}
            placeholder="Publishing year"
            className={`h-11 w-full rounded-lg bg-[#224957] text-white placeholder:text-white/60 px-4 text-sm outline-none focus:ring-2 ${
              touched.year && yearError
                ? "ring-red-500"
                : "ring-transparent focus:ring-[#2BD17E]"
            }`}
          />
          {touched.year && yearError && (
            <p className="text-xs text-red-400 -mt-3">{yearError}</p>
          )}

          {/* Buttons */}
          <div className="flex gap-3 mt-2">
            <button
              type="button"
              onClick={() => navigate("/movies")}
              className="flex-1 h-11 rounded-lg border border-white text-white font-semibold hover:opacity-80"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!isValid}
              className="flex-1 h-11 rounded-lg bg-[#2BD17E] text-[#093545] font-semibold hover:opacity-90 disabled:opacity-50"
            >
              Submit
            </button>
          </div>
        </div>
      </form>

      {/* Decorative waves */}
      <svg
        width="1440"
        height="111"
        viewBox="0 0 1440 111"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full pointer-events-none"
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
