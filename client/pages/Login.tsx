import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [remember, setRemember] = useState(false);
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email("Invalid email address")
        .required("Email is required"),
      password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .required("Password is required"),
    }),
    onSubmit: (values) => {
      navigate("/movies");
    },
  });

  return (
    <div
      className="relative min-h-screen w-full"
      style={{ background: "#093545" }}
    >
      {/* decorative waves */}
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

      {/* form box */}
      <div
        className="mx-auto flex w-full max-w-[300px] flex-col items-center"
        style={{ paddingTop: 220 }}
      >
        <h1 className="font-mont text-center text-[64px] font-semibold leading-[80px] text-white select-none">
          Sign in
        </h1>

        <form
          onSubmit={formik.handleSubmit}
          className="mt-5 w-[300px]"
          noValidate
        >
          {/* Email */}
          <label className="block" htmlFor="email">
            <div
              className="mt-5 h-[45px] w-full rounded-[10px] px-4 text-white/90 placeholder-white/80"
              style={{ background: "#224957" }}
            >
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                className="h-full w-full bg-transparent text-[14px] leading-[24px] placeholder-white/90 outline-none"
                aria-label="Email"
                autoComplete="email"
                value={formik.values.email}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.email && formik.errors.email && (
              <p className="mt-1 text-[12px] text-red-400">
                {formik.errors.email}
              </p>
            )}
          </label>

          {/* Password */}
          <label className="block" htmlFor="password">
            <div
              className="mt-5 h-[45px] w-full rounded-[10px] px-4 text-white/90 placeholder-white/80"
              style={{ background: "#224957" }}
            >
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Password"
                className="h-full w-full bg-transparent text-[14px] leading-[24px] placeholder-white/90 outline-none"
                aria-label="Password"
                autoComplete="current-password"
                value={formik.values.password}
                onChange={formik.handleChange}
              />
            </div>
            {formik.touched.password && formik.errors.password && (
              <p className="mt-1 text-[12px] text-red-400">
                {formik.errors.password}
              </p>
            )}
          </label>

          {/* Remember Me */}
          <div className="mt-4 flex items-center justify-center gap-2 text-white">
            <input
              id="remember"
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="h-[17px] w-[18px] rounded-[5px] accent-[#2BD17E]"
              aria-label="Remember me"
            />
            <label
              htmlFor="remember"
              className="font-mont text-[14px] leading-[24px]"
            >
              Remember me
            </label>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="mt-6 inline-flex h-[54px] w-full items-center justify-center rounded-[10px] font-mont text-[16px] font-bold text-white"
            style={{ background: "#2BD17E" }}
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
