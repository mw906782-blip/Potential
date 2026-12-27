
import { useState } from "react";
import { ChevronRight, Send } from "lucide-react";

import new1 from "../assets/Myassets/Images/new1.png";
import new2 from "../assets/Myassets/Images/new2.png";
import new3 from "../assets/Myassets/Images/new3.png";
import jog from "../assets/Myassets/Images/Newa.png";
import banner from "../assets/Myassets/Images/bannerpng.png";

import Catalogue from "../components/Catalogue";
import Navbar from "../components/Navbar";

// REUSABLE SKELETON IMAGE
const SkeletonImage = ({
  src,
  alt,
  className = "",
  imageClassName = "",
  loading = "lazy",
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleLoad = () => {
    setTimeout(() => {
      setIsLoaded(true);
    }, 350);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoaded(true);
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>

      {!isLoaded && (
        <div className="skeleton-wave absolute inset-0 rounded-inherit" />
      )}

      {!hasError && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          fetchPriority={loading === "eager" ? "high" : "auto"}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={`${imageClassName} transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {hasError && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-sm text-gray-500">
          Image unavailable
        </div>
      )}

    </div>
  );
};

const Home = () => {
  return (
    <>
      <Navbar />

      <section className="w-full overflow-hidden bg-[#F4F6F2]">

        {/* BANNER */}
        <section className="bg-black">
          <div className="mx-auto w-full max-w-[1600px]">

            <SkeletonImage
              src={banner}
              alt="Potential Banner"
              loading="eager"
              className="w-full bg-black"
              imageClassName="h-auto w-full object-contain"
            />

          </div>
        </section>

        {/* PRODUCT CATALOGUE */}
        <section>
          <Catalogue />
        </section>

        {/* UNLOCK YOUR POTENTIAL */}
        <section>
          <div className="px-4 py-8 text-center sm:py-10">
            <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
              UNLOCK YOUR POTENTIAL
            </h1>

            <div className="mx-auto mt-5 h-1 w-40 rounded-full bg-[#8BEA20] sm:w-80 md:w-96 lg:w-[480px]"></div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">

          {/* WHO WE ARE */}
          <div className="flex flex-col items-center justify-around gap-8 py-8 md:gap-10 md:py-12 lg:flex-row lg:gap-12">

            <div className="flex w-full max-w-2xl flex-col">
              <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
                WHO WE ARE
              </h2>

              <h1 className="mb-5 text-2xl font-semibold sm:text-3xl">
                MORE THAN JUST FITNESS
              </h1>

              <p className="mb-5 text-base leading-relaxed sm:text-lg lg:text-xl">
                POTENTIAL is built for individuals who believe in pushing beyond
                their limits. We bring together sports nutrition, fitness
                essentials and athletic wear to support your journey towards
                becoming stronger and better.
              </p>

              <p className="mb-5 text-base leading-relaxed sm:text-lg lg:text-xl">
                We believe your potential isn't defined by where you start, but
                by how far you're willing to go.
              </p>

              <h3 className="mb-5 text-xl font-semibold sm:text-2xl">
                UNLOCK YOUR POTENTIAL.
              </h3>
            </div>

            <div className="w-full max-w-2xl">
              <SkeletonImage
                src={new1}
                alt="Who We Are"
                className="w-full rounded-2xl bg-gray-100 sm:rounded-3xl"
                imageClassName="h-auto w-full rounded-2xl object-cover sm:rounded-3xl"
              />
            </div>

          </div>

          <div className="mx-auto h-1 w-full rounded-full bg-[#8BEA20]"></div>

          {/* OUR PHILOSOPHY */}
          <div className="flex flex-col items-center justify-around gap-8 py-8 md:gap-10 md:py-12 lg:flex-row lg:gap-12">

            <div className="w-full max-w-2xl lg:order-1">
              <SkeletonImage
                src={new2}
                alt="Our Philosophy"
                className="w-full rounded-2xl bg-gray-100 sm:rounded-3xl"
                imageClassName="h-auto w-full rounded-2xl object-cover sm:rounded-3xl"
              />
            </div>

            <div className="flex w-full max-w-2xl flex-col lg:order-2">
              <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
                OUR PHILOSOPHY
              </h2>

              <h1 className="mb-5 text-2xl font-semibold sm:text-3xl">
                PROGRESS IS BUILT, NOT GIVEN.
              </h1>

              <p className="mb-5 text-base leading-relaxed sm:text-lg lg:text-xl">
                Every workout has a purpose. Every small step matters. And every
                day is another opportunity to improve.
              </p>

              <p className="mb-5 text-base leading-relaxed sm:text-lg lg:text-xl">
                At POTENTIAL, we believe in three things: discipline to start,
                consistency to continue, and determination to achieve more.
              </p>

              <p className="mb-5 text-base leading-relaxed sm:text-lg lg:text-xl">
                It's not about being perfect. It's about getting better every
                single day.
              </p>

              <h3 className="mb-5 text-xl font-semibold sm:text-2xl">
                STAY FOCUSED. KEEP PROGRESSING.
              </h3>
            </div>

          </div>

          <div className="mx-auto h-1 w-full rounded-full bg-[#8BEA20]"></div>

          {/* OUR MISSION */}
          <div className="flex flex-col items-center justify-around gap-8 py-8 md:gap-10 md:py-12 lg:flex-row lg:gap-12">

            <div className="flex w-full max-w-2xl flex-col">
              <h2 className="mb-4 text-xl font-semibold sm:text-2xl">
                OUR MISSION
              </h2>

              <h1 className="mb-5 text-2xl font-semibold sm:text-3xl">
                BUILT TO SUPPORT YOUR JOURNEY
              </h1>

              <p className="mb-5 text-base leading-relaxed sm:text-lg lg:text-xl">
                Our mission is to bring fitness, nutrition and performance
                together in one place.
              </p>

              <p className="mb-5 text-base leading-relaxed sm:text-lg lg:text-xl">
                From your everyday nutrition to your training essentials,
                POTENTIAL aims to be part of every step of your fitness journey.
              </p>

              <p className="mb-5 text-base leading-relaxed sm:text-lg lg:text-xl">
                Whether you're taking your first step or chasing your next
                milestone, we're here to keep you moving forward.
              </p>

              <h3 className="mb-5 text-xl font-semibold sm:text-2xl">
                UNLOCK YOUR POTENTIAL.
              </h3>
            </div>

            <div className="w-full max-w-2xl">
              <SkeletonImage
                src={new3}
                alt="Our Mission"
                className="w-full rounded-2xl bg-gray-100 sm:rounded-3xl"
                imageClassName="h-auto w-full rounded-2xl object-cover sm:rounded-3xl"
              />
            </div>

          </div>

        </section>

        {/* NEW ARRIVAL */}
        <section className="mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-10">

          <div className="px-2 py-8 text-center sm:py-10">
            <h1 className="text-2xl font-semibold sm:text-3xl lg:text-4xl">
              NEW ARRIVAL
            </h1>
          </div>

          <div className="mx-auto h-1 w-40 rounded-full bg-[#8BEA20] sm:w-52"></div>

          <div className="flex flex-col items-center justify-around gap-8 py-8 md:gap-10 md:py-12 lg:flex-row lg:gap-12">

            <div className="w-full max-w-2xl">
              <SkeletonImage
                src={jog}
                alt="Potential Hybrid Utility Jogger"
                className="w-full rounded-2xl bg-gray-100 sm:rounded-3xl"
                imageClassName="h-auto w-full rounded-2xl object-cover sm:rounded-3xl"
              />
            </div>

            <div className="flex w-full max-w-2xl flex-col">

              <h2 className="mb-5 text-xl font-semibold sm:text-2xl">
                POTENTIAL Hybrid Utility Jogger
              </h2>

              <h1 className="mb-6 text-2xl font-semibold sm:text-3xl">
                Built for movement. Designed for performance.
              </h1>

              <h2 className="mb-3 text-xl font-semibold sm:text-2xl">
                Key Features
              </h2>

              <div className="h-1 w-40 rounded-full bg-[#8BEA20]"></div>

              <div className="my-5">
                <ul className="flex list-disc flex-col gap-3 pl-5 text-base sm:gap-4 sm:text-lg">
                  <li>Flexible and breathable.</li>
                  <li>Secure storage for essentials.</li>
                  <li>Comfortable adjustable fit.</li>
                  <li>Better freedom of movement.</li>
                  <li>Snug tapered fit.</li>
                  <li>Signature lime-green detail.</li>
                </ul>
              </div>

              <h3 className="mb-5 text-xl font-semibold sm:text-2xl">
                MOVE FREELY. PERFORM BETTER.
              </h3>

            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="w-full bg-black text-white">

          <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 gap-10 px-6 py-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-8 xl:px-10">

            {/* BRAND */}
            <div className="flex flex-col gap-4">
              <h1 className="text-2xl font-bold sm:text-3xl">
                POTENTIAL
              </h1>

              <p className="text-sm leading-relaxed sm:text-base">
                BUILD YOUR STRENGTH.
                <br />
                UNLOCK YOUR POTENTIAL.
              </p>
            </div>

            {/* QUICK LINKS */}
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-semibold sm:text-2xl">
                QUICK LINKS
              </h2>

              {["Home", "Products", "About Us", "Support", "Contact Us"].map(
                (item) => (
                  <div key={item} className="flex items-center gap-1">
                    <ChevronRight size={18} color="#8BEA20" />
                    <p>{item}</p>
                  </div>
                )
              )}
            </div>

            {/* SHOP CATEGORIES */}
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-semibold sm:text-2xl">
                Shop Categories
              </h2>

              {[
                "Whey Protein",
                "Creatine",
                "Pre-Workout",
                "Nutrition & Oats",
                "Accessories"
              ].map((item) => (
                <div key={item} className="flex items-center gap-1">
                  <ChevronRight size={18} color="#8BEA20" />
                  <p>{item}</p>
                </div>
              ))}
            </div>

            {/* CUSTOMER SUPPORT */}
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-semibold sm:text-2xl">
                Customer Support
              </h2>

              {[
                "FAQs",
                "Shipping & Delivery",
                "Return Policy",
                "Privacy Policy",
                "Terms & Conditions"
              ].map((item) => (
                <div key={item} className="flex items-center gap-1">
                  <ChevronRight size={18} color="#8BEA20" />
                  <p>{item}</p>
                </div>
              ))}
            </div>

            {/* STAY CONNECTED */}
            <div className="flex flex-col gap-5">
              <h2 className="text-xl font-semibold sm:text-2xl">
                STAY CONNECTED
              </h2>

              <p className="text-sm leading-relaxed sm:text-base">
                Get fitness tips,
                <br />
                product updates and exclusive offers.
              </p>

              <div className="flex w-full max-w-[360px] items-center rounded-full border border-gray-500 p-1 transition-colors duration-300 focus-within:border-[#8BEA20]">

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full min-w-0 bg-transparent px-3 py-3 text-sm text-white outline-none placeholder:text-gray-400 sm:px-4"
                />

                <button
                  type="button"
                  aria-label="Subscribe"
                  className="shrink-0 rounded-full bg-[#8BEA20] p-3 text-black transition-transform duration-200 hover:scale-105"
                >
                  <Send size={20} />
                </button>

              </div>
            </div>

          </div>

          {/* FOOTER BOTTOM */}
          <div className="mx-auto h-1 w-[90%] rounded-full bg-[#8BEA20]"></div>

          <div className="flex flex-col items-center justify-center gap-4 px-4 py-7 text-center sm:flex-row sm:justify-around sm:gap-6">

            <h2 className="text-xs sm:text-sm">
              © 2026 POTENTIAL. All Rights Reserved.
            </h2>

            <div className="hidden h-8 w-1 rounded-full bg-[#8BEA20] sm:block"></div>

            <h2 className="text-xs sm:text-sm">
              TRAIN HARD. STAY CONSISTENT. BE POTENTIAL.
            </h2>

          </div>

        </footer>

      </section>
    </>
  );
};

export default Home;
