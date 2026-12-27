
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Mail,
  Lock,
  LogIn,
  ArrowRight,
  Dumbbell,
} from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [showContent, setShowContent] = useState(false);

  const [userData, setUserData] = useState({
    UserEmail: "",
    UserPassword: "",
  });

  const [error, setError] = useState("");

  // Start entrance animation when page loads
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setShowContent(true);
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const handleChange = (e) => {
    setUserData({
      ...userData,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let users = [];

    try {
      users = JSON.parse(localStorage.getItem("users") || "[]");

      if (!Array.isArray(users)) {
        users = [];
      }
    } catch {
      setError("Unable to read registered users.");
      return;
    }

    const loggedUser = users.find((user) => {
      return (
        user.UserEmail?.toLowerCase() ===
          userData.UserEmail.trim().toLowerCase() &&
        user.UserPassword === userData.UserPassword
      );
    });

    if (loggedUser) {
      localStorage.setItem("isActive", JSON.stringify(loggedUser));
      navigate("/profile", { replace: true });
    } else {
      setError("Invalid email or password. Please try again.");
    }
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F5F7F2] px-3 py-6 sm:px-6 sm:py-10">

      <div className="grid w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/10 sm:rounded-[28px] md:grid-cols-2">

        {/* LEFT SIDE - LOGIN FORM */}
        <div
          className={`flex min-w-0 flex-col justify-center p-5 transition-all duration-700 ease-out sm:p-9 md:p-8 lg:p-12 xl:p-14 ${
            showContent
              ? "translate-x-0 opacity-100"
              : "-translate-x-12 opacity-0"
          }`}
        >

          <div
            className={`mb-7 transition-all delay-300 duration-700 ease-out sm:mb-8 ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8BEA20]/20 text-[#101510] sm:mb-6 sm:h-14 sm:w-14 sm:rounded-2xl">
              <LogIn size={25} />
            </div>

            <p className="mb-2 text-xs font-bold tracking-[2px] text-green-700 sm:text-sm sm:tracking-[3px]">
              WELCOME BACK
            </p>

            <h2 className="text-2xl font-black tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
              Good to see you.
            </h2>

            <p className="mt-3 text-sm leading-6 text-gray-500">
              Login to your account and continue your journey.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Email Address
              </label>

              <div className="flex min-w-0 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 transition duration-300 focus-within:border-[#8BEA20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#8BEA20]/10 sm:px-4">

                <Mail size={19} className="shrink-0 text-gray-400" />

                <input
                  type="email"
                  name="UserEmail"
                  placeholder="Enter your email"
                  value={userData.UserEmail}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className="w-full min-w-0 bg-transparent px-3 py-3.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 sm:py-4"
                />

              </div>
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-gray-700">
                Password
              </label>

              <div className="flex min-w-0 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 transition duration-300 focus-within:border-[#8BEA20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#8BEA20]/10 sm:px-4">

                <Lock size={19} className="shrink-0 text-gray-400" />

                <input
                  type="password"
                  name="UserPassword"
                  placeholder="Enter your password"
                  value={userData.UserPassword}
                  onChange={handleChange}
                  autoComplete="current-password"
                  required
                  className="w-full min-w-0 bg-transparent px-3 py-3.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 sm:py-4"
                />

              </div>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </p>
            )}

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#8BEA20] py-3.5 text-sm font-bold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-[#75d414] hover:shadow-lg hover:shadow-[#8BEA20]/25 active:translate-y-0 sm:py-4 sm:text-base"
            >
              LOGIN

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </form>

          {/* DIVIDER */}
          <div className="my-6 flex items-center gap-3 sm:my-7 sm:gap-4">
            <div className="h-px flex-1 bg-gray-200" />

            <span className="whitespace-nowrap text-[10px] font-medium text-gray-400 sm:text-xs">
              NEW TO POTENTIAL?
            </span>

            <div className="h-px flex-1 bg-gray-200" />
          </div>

          {/* REGISTER LINK */}
          <p className="text-center text-xs text-gray-500 sm:text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-bold text-gray-900 transition-colors duration-200 hover:text-green-700"
            >
              Create Account
            </Link>
          </p>

        </div>

        {/* RIGHT SIDE - BRAND */}
        <div
          className={`relative flex min-h-[420px] flex-col justify-between overflow-hidden bg-[#101510] p-6 text-white transition-all delay-150 duration-700 ease-out sm:min-h-[480px] sm:p-10 md:min-h-full md:p-8 lg:p-12 xl:p-14 ${
            showContent
              ? "translate-x-0 opacity-100"
              : "translate-x-12 opacity-0"
          }`}
        >

          {/* BACKGROUND EFFECTS */}
          <div className="absolute -right-24 -top-24 h-52 w-52 rounded-full bg-[#8BEA20]/10 blur-3xl sm:h-72 sm:w-72" />

          <div className="absolute -bottom-24 -left-20 h-52 w-52 rounded-full bg-[#8BEA20]/10 blur-3xl sm:h-72 sm:w-72" />

          <div className="relative z-10">

            {/* LOGO */}
            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#8BEA20] text-black sm:h-11 sm:w-11">
                <Dumbbell size={22} />
              </div>

              <span className="text-lg font-black tracking-[3px] sm:text-xl sm:tracking-[4px]">
                POTENTIAL
              </span>

            </div>

            {/* BRAND MESSAGE */}
            <div className="mt-12 sm:mt-16 md:mt-16 lg:mt-24">

              <p className="mb-3 text-xs font-bold tracking-[3px] text-[#8BEA20] sm:mb-4 sm:text-sm sm:tracking-[4px]">
                YOUR JOURNEY CONTINUES
              </p>

              <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl md:text-4xl lg:text-5xl xl:text-6xl">
                WELCOME
                <br />
                BACK<span className="text-[#8BEA20]">.</span>
                <br />
                LET'S GO.
              </h1>

              <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400 sm:mt-7 sm:text-base sm:leading-8">
                Every day is another opportunity to improve.
                Come back, stay consistent and keep building
                your potential.
              </p>

            </div>
          </div>

          {/* BOTTOM BRAND TEXT */}
          <div className="relative z-10 mt-10">

            <div className="mb-5 h-px w-full bg-white/10" />

            <p className="text-[10px] font-semibold tracking-[2px] text-gray-500 sm:text-xs sm:tracking-[3px]">
              BUILD YOUR POTENTIAL. EVERY SINGLE DAY.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
};

export default Login;
