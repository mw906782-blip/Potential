
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  UserRound,
  Mail,
  LogOut,
  ShieldCheck,
  ArrowUpRight,
  ShoppingBag,
} from "lucide-react";
import Navbar from "../components/Navbar";

const Profile = () => {
  const navigate = useNavigate();

  const [user] = useState(() => {
    const data = localStorage.getItem("isActive");

    if (!data || data === "undefined") {
      return null;
    }

    try {
      const parsedData = JSON.parse(data);

      if (!parsedData || !parsedData.UserName || !parsedData.UserEmail) {
        return null;
      }

      return parsedData;
    } catch {
      return null;
    }
  });

  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    if (!user) {
      localStorage.removeItem("isActive");
      navigate("/register", { replace: true });
      return;
    }

    const frame = requestAnimationFrame(() => {
      setShowContent(true);
    });

    return () => cancelAnimationFrame(frame);
  }, [user, navigate]);

  const handleLogout = () => {
    localStorage.removeItem("isActive");
    navigate("/login", { replace: true });
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <Navbar />

      <main className="min-h-screen w-full overflow-hidden bg-[#F5F7F2] px-4 py-7 sm:px-6 sm:py-10 lg:px-8 lg:py-16">

        <div
          className={`mx-auto max-w-6xl transition-all duration-700 ease-out ${
            showContent
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >

          {/* PAGE HEADING */}
          <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-9 sm:flex-row sm:items-end sm:gap-5">

            <div className="min-w-0">

              <p className="mb-2 text-[10px] font-bold tracking-[2px] text-green-700 sm:mb-3 sm:text-xs sm:tracking-[3px]">
                YOUR POTENTIAL ACCOUNT
              </p>

              <h1 className="text-2xl font-black tracking-tight text-[#101510] sm:text-3xl md:text-4xl">
                Good to see you, {user.UserName.split(" ")[0]}.
              </h1>

              <p className="mt-2 text-sm text-gray-500 sm:text-base">
                Your fitness journey continues here.
              </p>

            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-gray-500 sm:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#8BEA20]" />
              Account active
            </div>

          </div>

          {/* PROFILE CARD */}
          <div className="overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-[0_12px_45px_rgba(0,0,0,0.04)] sm:rounded-3xl">

            {/* DARK PROFILE HEADER */}
            <div className="relative overflow-hidden bg-[#101510] px-5 py-8 text-white sm:px-8 sm:py-10 md:px-10 md:py-12">

              {/* DECORATIVE BACKGROUND */}
              <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border border-[#8BEA20]/10" />

              <div className="pointer-events-none absolute -right-10 -top-20 h-60 w-60 rounded-full border border-[#8BEA20]/10" />

              <div className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-[#8BEA20]/5 blur-3xl" />

              <div className="relative z-10 flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">

                {/* AVATAR */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-full border-4 border-white/10 bg-[#8BEA20] text-[#101510] shadow-lg sm:h-24 sm:w-24 sm:self-auto md:h-28 md:w-28">
                  <UserRound
                    size={44}
                    strokeWidth={1.7}
                    className="sm:hidden"
                  />

                  <UserRound
                    size={52}
                    strokeWidth={1.7}
                    className="hidden sm:block"
                  />
                </div>

                {/* USER INFORMATION */}
                <div className="min-w-0 flex-1">

                  <div className="mb-3 flex flex-wrap items-center gap-2 sm:gap-3">

                    <span className="rounded-full border border-[#8BEA20]/30 bg-[#8BEA20]/10 px-3 py-1 text-[9px] font-bold tracking-[2px] text-[#8BEA20] sm:text-[10px]">
                      MEMBER
                    </span>

                    <span className="flex items-center gap-1.5 text-[11px] text-gray-400 sm:text-xs">
                      <ShieldCheck
                        size={15}
                        className="shrink-0 text-[#8BEA20]"
                      />
                      Registered account
                    </span>

                  </div>

                  <h2 className="break-words text-2xl font-bold tracking-tight sm:text-3xl">
                    {user.UserName}
                  </h2>

                  <p className="mt-2 break-all text-xs text-gray-400 sm:text-sm">
                    {user.UserEmail}
                  </p>

                </div>
              </div>
            </div>

            {/* ACCOUNT INFORMATION */}
            <div className="p-5 sm:p-8 md:p-10">

              <div className="mb-6 sm:mb-7">

                <h3 className="text-base font-bold text-[#101510] sm:text-lg">
                  Account information
                </h3>

                <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                  Your personal details associated with this account.
                </p>

              </div>

              <div className="grid min-w-0 gap-3 sm:grid-cols-2 sm:gap-4">

                {/* NAME */}
                <div className="group min-w-0 rounded-xl border border-gray-200 bg-[#FAFBF9] p-4 transition duration-300 hover:border-[#8BEA20]/60 hover:bg-white sm:rounded-2xl sm:p-5">

                  <div className="mb-4 flex items-center justify-between sm:mb-5">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8BEA20]/15 text-[#101510] sm:h-10 sm:w-10">
                      <UserRound size={19} />
                    </div>

                    <span className="text-[9px] font-bold tracking-[2px] text-gray-400 sm:text-[10px]">
                      PERSONAL
                    </span>

                  </div>

                  <p className="mb-2 text-[10px] font-semibold text-gray-500 sm:text-xs">
                    FULL NAME
                  </p>

                  <p className="break-words text-sm font-bold text-[#101510] sm:text-base">
                    {user.UserName}
                  </p>

                </div>

                {/* EMAIL */}
                <div className="group min-w-0 rounded-xl border border-gray-200 bg-[#FAFBF9] p-4 transition duration-300 hover:border-[#8BEA20]/60 hover:bg-white sm:rounded-2xl sm:p-5">

                  <div className="mb-4 flex items-center justify-between sm:mb-5">

                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#8BEA20]/15 text-[#101510] sm:h-10 sm:w-10">
                      <Mail size={19} />
                    </div>

                    <span className="text-[9px] font-bold tracking-[2px] text-gray-400 sm:text-[10px]">
                      CONTACT
                    </span>

                  </div>

                  <p className="mb-2 text-[10px] font-semibold text-gray-500 sm:text-xs">
                    EMAIL ADDRESS
                  </p>

                  <p className="break-all text-sm font-bold text-[#101510] sm:text-base">
                    {user.UserEmail}
                  </p>

                </div>

              </div>

              {/* BOTTOM ACTIONS */}
              <div className="mt-7 flex flex-col justify-between gap-5 border-t border-gray-100 pt-6 sm:mt-9 sm:flex-row sm:items-center sm:gap-4 sm:pt-7">

                <div className="min-w-0">

                  <p className="text-sm font-bold text-[#101510] sm:text-base">
                    Ready for your next step?
                  </p>

                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                    Explore products and keep moving forward.
                  </p>

                </div>

                <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

                  <button
                    onClick={() => navigate("/products")}
                    className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#8BEA20] px-5 py-3.5 text-xs font-bold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-[#75d414] hover:shadow-lg hover:shadow-[#8BEA20]/20 active:translate-y-0 sm:w-auto sm:px-6 sm:text-sm"
                  >
                    <ShoppingBag size={18} />
                    EXPLORE PRODUCTS

                    <ArrowUpRight
                      size={17}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </button>

                  <button
                    onClick={handleLogout}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 px-5 py-3.5 text-xs font-bold text-gray-600 transition duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:w-auto sm:px-6 sm:text-sm"
                  >
                    <LogOut size={18} />
                    LOGOUT
                  </button>

                </div>
              </div>
            </div>
          </div>

          {/* FOOTER */}
          <p className="mt-6 px-2 text-center text-[9px] font-medium tracking-wide text-gray-400 sm:mt-7 sm:text-xs">
            POTENTIAL — BUILD YOUR POTENTIAL. EVERY SINGLE DAY.
          </p>

        </div>
      </main>
    </>
  );
};

export default Profile;
