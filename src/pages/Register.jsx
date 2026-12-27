
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  Lock,
  UserPlus,
  ArrowRight,
  Dumbbell,
} from "lucide-react";

const Register = () => {
  const navigate = useNavigate();

  const [showContent, setShowContent] = useState(false);

  const [userData, setUserData] = useState({
    UserName: "",
    UserEmail: "",
    UserPassword: "",
  });

  const [error, setError] = useState("");

  // Start the entrance animation when the page loads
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
      setError("Unable to read user data. Please try again.");
      return;
    }

    const existingUser = users.find(
      (user) =>
        user.UserEmail?.toLowerCase() ===
        userData.UserEmail.trim().toLowerCase()
    );

    if (existingUser) {
      setError("This email is already registered. Please login.");
      return;
    }

    const newUser = {
      UserName: userData.UserName.trim(),
      UserEmail: userData.UserEmail.trim(),
      UserPassword: userData.UserPassword,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    navigate("/login");
  };

  return (
    <div className="flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#F5F7F2] px-4 py-6 sm:px-6 sm:py-10">

      <div className="grid w-full max-w-6xl overflow-hidden rounded-2xl bg-white shadow-2xl shadow-black/10 sm:rounded-[28px] md:min-h-[680px] md:grid-cols-2">

        {/* LEFT SIDE - BRAND */}
        <div
          className={`relative flex flex-col justify-between overflow-hidden bg-[#101510] p-6 text-white transition-all duration-700 ease-out sm:p-10 lg:p-14 ${
            showContent
              ? "translate-x-0 opacity-100"
              : "-translate-x-12 opacity-0"
          }`}
        >

          {/* DECORATIVE BACKGROUND */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8BEA20]/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-[#8BEA20]/10 blur-3xl" />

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

            {/* BRAND CONTENT */}
            <div className="mt-10 sm:mt-16 md:mt-20">

              <p className="mb-3 text-[10px] font-bold tracking-[3px] text-[#8BEA20] sm:mb-4 sm:text-sm sm:tracking-[4px]">
                YOUR JOURNEY STARTS HERE
              </p>

              <h1 className="text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                START
                <br />
                YOUR
                <br />
                JOURNEY<span className="text-[#8BEA20]">.</span>
              </h1>

              <p className="mt-5 max-w-sm text-sm leading-7 text-gray-400 sm:mt-7 sm:text-base sm:leading-8">
                Build better habits, push your limits and become
                a stronger version of yourself. Your next chapter
                begins with one step.
              </p>

            </div>
          </div>

          {/* BRAND FOOTER */}
          <div className="relative z-10 mt-10">

            <div className="mb-4 h-px w-full bg-white/10 sm:mb-5" />

            <p className="text-[9px] font-semibold tracking-[2px] text-gray-500 sm:text-xs sm:tracking-[3px]">
              BUILD YOUR POTENTIAL. EVERY SINGLE DAY.
            </p>

          </div>
        </div>

        {/* RIGHT SIDE - REGISTER FORM */}
        <div
          className={`flex min-w-0 flex-col justify-center p-6 transition-all delay-150 duration-700 ease-out sm:p-10 lg:p-14 ${
            showContent
              ? "translate-x-0 opacity-100"
              : "translate-x-12 opacity-0"
          }`}
        >

          {/* FORM HEADING */}
          <div
            className={`mb-7 transition-all delay-300 duration-700 ease-out sm:mb-8 ${
              showContent
                ? "translate-y-0 opacity-100"
                : "translate-y-5 opacity-0"
            }`}
          >

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8BEA20]/20 text-[#101510] sm:mb-6 sm:h-14 sm:w-14">
              <UserPlus size={25} />
            </div>

            <p className="mb-2 text-xs font-bold tracking-[2px] text-green-700 sm:text-sm sm:tracking-[3px]">
              CREATE YOUR ACCOUNT
            </p>

            <h2 className="text-2xl font-black tracking-tight text-gray-900 sm:text-3xl lg:text-4xl">
              Join Potential.
            </h2>

            <p className="mt-3 text-xs leading-6 text-gray-500 sm:text-sm">
              Enter your details below and get started with us.
            </p>

          </div>

          {/* REGISTER FORM */}
          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">

            {/* FULL NAME */}
            <div>

              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
                Full Name
              </label>

              <div className="flex min-w-0 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 transition duration-300 focus-within:border-[#8BEA20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#8BEA20]/10 sm:px-4">

                <UserRound size={19} className="shrink-0 text-gray-400" />

                <input
                  type="text"
                  name="UserName"
                  placeholder="Enter your full name"
                  value={userData.UserName}
                  onChange={handleChange}
                  autoComplete="name"
                  required
                  className="min-w-0 w-full bg-transparent px-3 py-3.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 sm:py-4"
                />

              </div>
            </div>

            {/* EMAIL */}
            <div>

              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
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
                  className="min-w-0 w-full bg-transparent px-3 py-3.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 sm:py-4"
                />

              </div>
            </div>

            {/* PASSWORD */}
            <div>

              <label className="mb-2 block text-xs font-semibold text-gray-700 sm:text-sm">
                Password
              </label>

              <div className="flex min-w-0 items-center rounded-xl border border-gray-200 bg-gray-50 px-3 transition duration-300 focus-within:border-[#8BEA20] focus-within:bg-white focus-within:ring-4 focus-within:ring-[#8BEA20]/10 sm:px-4">

                <Lock size={19} className="shrink-0 text-gray-400" />

                <input
                  type="password"
                  name="UserPassword"
                  placeholder="Create a password"
                  value={userData.UserPassword}
                  onChange={handleChange}
                  autoComplete="new-password"
                  minLength={6}
                  required
                  className="min-w-0 w-full bg-transparent px-3 py-3.5 text-sm text-gray-900 outline-none placeholder:text-gray-400 sm:py-4"
                />

              </div>

              <p className="mt-2 text-[10px] text-gray-400 sm:text-xs">
                Password must contain at least 6 characters.
              </p>

            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <p className="rounded-xl border border-red-100 bg-red-50 p-3 text-xs leading-5 text-red-600 sm:text-sm">
                {error}
              </p>
            )}

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              className="group flex w-full items-center justify-center gap-3 rounded-xl bg-[#8BEA20] py-3.5 text-sm font-bold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-[#75d414] hover:shadow-lg hover:shadow-[#8BEA20]/25 active:translate-y-0 sm:py-4"
            >
              CREATE ACCOUNT

              <ArrowRight
                size={19}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>

          </form>

          {/* DIVIDER */}
          <div className="my-6 flex items-center gap-3 sm:my-7 sm:gap-4">

            <div className="h-px flex-1 bg-gray-200" />

            <span className="shrink-0 text-[10px] font-medium text-gray-400 sm:text-xs">
              ALREADY A MEMBER?
            </span>

            <div className="h-px flex-1 bg-gray-200" />

          </div>

          {/* LOGIN LINK */}
          <p className="text-center text-xs text-gray-500 sm:text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-gray-900 transition-colors duration-200 hover:text-green-700"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;
