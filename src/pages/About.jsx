
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import {
  Target,
  Dumbbell,
  ShieldCheck,
  TrendingUp,
  ArrowRight,
  Zap,
} from "lucide-react";

const About = () => {
  const navigate = useNavigate();

  const values = [
    {
      icon: ShieldCheck,
      title: "Quality First",
      description:
        "We believe quality matters. Every product should meet the standards our customers expect.",
    },
    {
      icon: Target,
      title: "Stay Focused",
      description:
        "Real progress comes from setting goals, staying disciplined, and showing up consistently.",
    },
    {
      icon: Dumbbell,
      title: "Push Beyond",
      description:
        "Challenge your limits, embrace the process, and keep working towards a stronger you.",
    },
    {
      icon: TrendingUp,
      title: "Keep Growing",
      description:
        "Every small improvement counts. Progress is built one step at a time.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="w-full overflow-hidden bg-[#F5F7F2]">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[auto] items-center overflow-hidden bg-[#101010] px-5 py-14 text-white sm:px-8 sm:py-16 md:min-h-[520px] md:px-16 md:py-20">

          {/* Background Decoration */}
          <div className="absolute -right-20 top-10 h-64 w-64 rounded-full bg-[#8BEA20]/10 blur-[80px] sm:h-96 sm:w-96 sm:blur-[100px]"></div>

          <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-12">

            {/* Hero Content */}
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[3px] text-[#8BEA20] sm:mb-6 sm:text-sm sm:tracking-[5px]">
                <span className="h-[2px] w-7 shrink-0 bg-[#8BEA20] sm:w-10"></span>
                Who We Are
              </p>

              <h1 className="text-4xl font-black leading-tight sm:text-5xl md:text-7xl">
                BUILT TO
                <br />
                <span className="text-[#8BEA20]">PUSH</span>
                <br />
                BEYOND.
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 sm:mt-7 sm:text-base sm:leading-8">
                We believe your potential has no limits. Discover a fitness
                lifestyle built around discipline, consistency, and progress.
              </p>

              <button
                onClick={() => navigate("/products")}
                className="mt-7 flex items-center gap-3 rounded-lg bg-[#8BEA20] px-5 py-3 text-sm font-bold text-black transition hover:bg-[#75d414] sm:mt-9 sm:px-7 sm:py-4 sm:text-base"
              >
                EXPLORE PRODUCTS
                <ArrowRight size={20} />
              </button>
            </div>

            {/* Hero Visual */}
            <div className="relative flex min-h-[280px] items-center justify-center sm:min-h-[330px]">

              <div className="absolute h-60 w-60 rounded-full border border-[#8BEA20]/20 sm:h-80 sm:w-80 md:h-96 md:w-96"></div>

              <div className="absolute h-48 w-48 rounded-full border border-[#8BEA20]/30 sm:h-64 sm:w-64 md:h-72 md:w-72"></div>

              <div className="relative flex h-44 w-44 rotate-[-8deg] items-center justify-center rounded-3xl border border-[#8BEA20]/30 bg-[#8BEA20]/10 shadow-[0_0_80px_rgba(139,234,32,0.12)] sm:h-56 sm:w-56 md:h-64 md:w-64">

                <div className="text-center">
                  <Zap size={45} className="mx-auto mb-3 text-[#8BEA20] sm:mb-4 sm:h-[65px] sm:w-[65px]" />

                  <h2 className="text-2xl font-black tracking-widest sm:text-3xl md:text-4xl">
                    POTENTIAL
                  </h2>

                  <p className="mt-2 text-[9px] tracking-[3px] text-gray-400 sm:text-xs sm:tracking-[5px]">
                    UNLOCK YOURSELF
                  </p>
                </div>

              </div>

              <div className="absolute bottom-0 right-0 rounded-xl border border-white/10 bg-white/5 px-3 py-3 backdrop-blur-lg sm:px-5 sm:py-4">
                <p className="text-[10px] uppercase tracking-widest text-gray-400 sm:text-xs">
                  Your journey
                </p>

                <p className="mt-1 text-sm font-bold text-[#8BEA20] sm:text-base">
                  Starts Here.
                </p>
              </div>

            </div>

          </div>
        </section>

        {/* OUR STORY */}
        <section className="px-5 py-16 sm:px-8 sm:py-20 md:px-16 md:py-24">

          <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">

            <div>
              <p className="mb-5 text-xs font-bold uppercase tracking-[3px] text-[#65B515] sm:text-sm sm:tracking-[4px]">
                Our Story
              </p>

              <h2 className="text-3xl font-black leading-tight text-gray-900 sm:text-4xl md:text-5xl">
                MORE THAN
                <br />
                JUST FITNESS.
              </h2>

              <div className="mt-6 h-1 w-20 rounded-full bg-[#8BEA20]"></div>

              <p className="mt-6 text-sm leading-7 text-gray-600 sm:mt-7 sm:text-base sm:leading-8">
                Potential is built on a simple belief: everyone has the ability
                to become better. It's not about where you start, but how
                consistently you work towards your goals.
              </p>

              <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                From sports nutrition to fitness essentials, we bring together
                products that support an active lifestyle. Our aim is to make
                every step of your fitness journey count.
              </p>
            </div>

            <div className="relative">
              <div className="rounded-3xl bg-[#101010] p-7 text-white sm:p-10 md:p-12 lg:p-14">

                <p className="text-xs font-semibold uppercase tracking-[3px] text-[#8BEA20] sm:text-sm sm:tracking-[4px]">
                  Our Philosophy
                </p>

                <h3 className="mt-6 text-3xl font-black leading-tight sm:mt-8 sm:text-4xl md:text-5xl">
                  PROGRESS
                  <br />
                  OVER
                  <br />
                  <span className="text-[#8BEA20]">PERFECTION.</span>
                </h3>

                <p className="mt-6 max-w-sm text-sm leading-7 text-gray-400 sm:mt-8 sm:text-base">
                  Small efforts. Consistent habits. Stronger results. That's how
                  we believe progress is made.
                </p>

                <div className="mt-8 h-[2px] w-full bg-white/10 sm:mt-10">
                  <div className="h-full w-1/2 bg-[#8BEA20]"></div>
                </div>

              </div>

              <div className="absolute -bottom-3 -right-3 -z-10 h-full w-full rounded-3xl bg-[#8BEA20] sm:-bottom-5 sm:-right-5"></div>
            </div>

          </div>
        </section>

        {/* OUR VALUES */}
        <section className="bg-white px-5 py-16 sm:px-8 sm:py-20 md:px-16 md:py-24">

          <div className="mx-auto max-w-7xl">

            <div className="mb-10 text-center sm:mb-14">

              <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#65B515] sm:text-sm sm:tracking-[4px]">
                What We Believe
              </p>

              <h2 className="text-3xl font-black text-gray-900 sm:text-4xl md:text-5xl">
                OUR CORE VALUES<span className="text-[#8BEA20]">.</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                The principles that inspire everything we do and everything we
                stand for.
              </p>

            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

              {values.map((value, index) => {
                const Icon = value.icon;

                return (
                  <div
                    key={index}
                    className="group rounded-2xl border border-gray-100 bg-[#F5F7F2] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#8BEA20] hover:shadow-[0_10px_30px_rgba(139,234,32,0.12)] sm:p-7"
                  >

                    <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#8BEA20]/20 text-gray-900 transition group-hover:bg-[#8BEA20]">
                      <Icon size={28} />
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 sm:text-xl">
                      {value.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-500">
                      {value.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#101010] px-5 py-16 text-center text-white sm:px-8 sm:py-20 md:px-16">

          <p className="mb-5 text-xs font-bold uppercase tracking-[3px] text-[#8BEA20] sm:text-sm sm:tracking-[5px]">
            Your Time Is Now
          </p>

          <h2 className="text-3xl font-black sm:text-4xl md:text-6xl">
            UNLOCK YOUR
            <span className="text-[#8BEA20]"> POTENTIAL.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base">
            Every journey starts with a decision. Make yours today and take the
            next step towards becoming better.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#8BEA20] px-6 py-3 text-sm font-bold text-black transition hover:bg-[#75d414] sm:mt-9 sm:px-8 sm:py-4 sm:text-base"
          >
            SHOP NOW
            <ArrowRight size={20} />
          </button>

        </section>

      </main>
    </>
  );
};

export default About;
