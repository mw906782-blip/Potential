import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

import {
  Package,
  Dumbbell,
  CreditCard,
  RefreshCcw,
  ChevronDown,
  ArrowRight,
  MessageCircle,
  Mail,
  Headphones,
  HelpCircle,
} from "lucide-react";

const Support = () => {
  const navigate = useNavigate();

  const [activeFAQ, setActiveFAQ] = useState(null);
  const [showContent, setShowContent] = useState(false);

  // PAGE ENTRANCE ANIMATION
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // SUPPORT CATEGORIES
  const supportCategories = [
    {
      icon: Package,
      title: "Orders & Tracking",
      description: "Get help with your orders and delivery updates.",
    },
    {
      icon: Dumbbell,
      title: "Product Assistance",
      description: "Find information about our fitness products.",
    },
    {
      icon: CreditCard,
      title: "Payments",
      description: "Get assistance with payment-related questions.",
    },
    {
      icon: RefreshCcw,
      title: "Returns & Refunds",
      description: "Find guidance about returns and refunds.",
    },
  ];

  // FREQUENTLY ASKED QUESTIONS
  const faqs = [
    {
      question: "How can I place an order?",
      answer:
        "Browse our product catalogue, select your preferred product, and add it to your cart. Follow the checkout process to complete your order.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once order tracking is available, you can use your order details to check its delivery status. Contact our support team if you need assistance.",
    },
    {
      question: "How do I choose the right product?",
      answer:
        "Explore our product categories and read the product descriptions, details, and specifications before making your choice.",
    },
    {
      question: "Can I cancel or return my order?",
      answer:
        "Cancellation and return eligibility depends on the applicable store policy. Please contact our support team for assistance.",
    },
    {
      question: "What payment methods are accepted?",
      answer:
        "Available payment methods will be displayed during checkout. Choose from the options provided at the time of purchase.",
    },
    {
      question: "How can I contact customer support?",
      answer:
        "You can reach our team through the contact section. Share your question and relevant order details so we can assist you.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveFAQ(activeFAQ === index ? null : index);
  };

  return (
    <>
      <Navbar />

      <main
        className={`w-full overflow-hidden bg-[#F5F7F2] transition-all duration-700 ease-out ${
          showContent ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#101010] px-4 py-16 text-white sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#8BEA20]/10 blur-[100px] sm:h-96 sm:w-96" />

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-8 lg:gap-12">
            <div className="min-w-0">
              <p className="mb-5 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[3px] text-[#8BEA20] sm:mb-6 sm:text-sm sm:tracking-[5px]">
                <span className="h-[2px] w-7 shrink-0 bg-[#8BEA20] sm:w-10" />
                Customer Support
              </p>

              <h1 className="text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
                NEED
                <br />
                <span className="text-[#8BEA20]">HELP?</span>
                <br />
                WE'RE HERE.
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 sm:mt-7 sm:text-base sm:leading-8">
                Your experience matters to us. Find answers, explore helpful
                information, and get the assistance you need throughout your
                journey.
              </p>

              <button
                onClick={() =>
                  document.getElementById("faq")?.scrollIntoView({
                    behavior: "smooth",
                  })
                }
                className="mt-7 flex items-center gap-3 rounded-lg bg-[#8BEA20] px-5 py-3.5 text-sm font-bold text-black transition hover:bg-[#75d414] sm:mt-9 sm:px-7 sm:py-4 sm:text-base"
              >
                EXPLORE FAQs
                <ArrowRight size={19} />
              </button>
            </div>

            {/* HERO VISUAL */}
            <div className="flex min-h-[240px] items-center justify-center sm:min-h-[300px]">
              <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[#8BEA20]/30 bg-[#8BEA20]/5 sm:h-72 sm:w-72 md:h-64 md:w-64 lg:h-80 lg:w-80">
                <div className="absolute h-44 w-44 rounded-full border border-[#8BEA20]/20 sm:h-60 sm:w-60 md:h-52 md:w-52 lg:h-64 lg:w-64" />

                <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-[#8BEA20] text-black shadow-[0_0_70px_rgba(139,234,32,0.2)] sm:h-40 sm:w-40 md:h-36 md:w-36 lg:h-44 lg:w-44">
                  <Headphones
                    size={65}
                    strokeWidth={1.5}
                    className="sm:hidden"
                  />

                  <Headphones
                    size={85}
                    strokeWidth={1.5}
                    className="hidden sm:block"
                  />
                </div>

                <div className="absolute -bottom-3 -right-2 rounded-xl border border-white/10 bg-[#202020] px-3 py-3 sm:-right-5 sm:px-5 sm:py-4">
                  <p className="text-[9px] uppercase tracking-widest text-gray-400 sm:text-xs">
                    We're listening
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#8BEA20] sm:text-base">
                    Here to help.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SUPPORT CATEGORIES */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center sm:mb-14">
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#65B515] sm:mb-4 sm:text-sm sm:tracking-[4px]">
                How Can We Help?
              </p>

              <h2 className="text-3xl font-black text-gray-900 sm:text-4xl md:text-5xl">
                EXPLORE SUPPORT<span className="text-[#8BEA20]">.</span>
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500 sm:mt-5 sm:text-base">
                Find the right assistance for your questions and make your
                shopping experience easier.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {supportCategories.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={index}
                    className="group min-w-0 rounded-2xl border border-gray-100 bg-white p-5 transition duration-300 hover:-translate-y-2 hover:border-[#8BEA20] hover:shadow-[0_10px_30px_rgba(139,234,32,0.12)] sm:p-7"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#8BEA20]/20 text-gray-900 transition group-hover:bg-[#8BEA20] sm:mb-7 sm:h-14 sm:w-14">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-base font-bold text-gray-900 sm:text-lg">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-gray-500 sm:mt-3">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section
          id="faq"
          className="scroll-mt-20 bg-white px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-16"
        >
          <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-12 lg:gap-14">
            {/* FAQ HEADING */}
            <div>
              <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#65B515] sm:mb-5 sm:text-sm sm:tracking-[4px]">
                Got Questions?
              </p>

              <h2 className="text-3xl font-black leading-tight text-gray-900 sm:text-4xl md:text-5xl">
                FREQUENTLY
                <br />
                ASKED
                <br />
                QUESTIONS<span className="text-[#8BEA20]">.</span>
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500 sm:mt-7 sm:text-base sm:leading-8">
                Find quick answers to some of the most common questions about
                shopping with Potential.
              </p>

              <div className="mt-7 flex items-center gap-3 rounded-xl bg-[#F5F7F2] p-4 sm:mt-9 sm:gap-4 sm:p-5">
                <HelpCircle size={32} className="shrink-0 text-[#65B515]" />

                <div className="min-w-0">
                  <p className="text-sm font-bold text-gray-900 sm:text-base">
                    Still have questions?
                  </p>

                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                    Get in touch with our team.
                  </p>
                </div>
              </div>
            </div>

            {/* FAQ ACCORDION */}
            <div className="min-w-0 space-y-3 sm:space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`overflow-hidden rounded-xl border transition-all duration-300 ${
                    activeFAQ === index
                      ? "border-[#8BEA20] bg-[#F5F7F2]"
                      : "border-gray-200 bg-white"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={activeFAQ === index}
                    className="flex w-full items-center justify-between gap-3 p-4 text-left sm:gap-5 sm:p-5"
                  >
                    <span className="min-w-0 text-sm font-semibold leading-6 text-gray-900 sm:text-base">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={21}
                      className={`shrink-0 transition-transform duration-300 ${
                        activeFAQ === index
                          ? "rotate-180 text-[#65B515]"
                          : "text-gray-500"
                      }`}
                    />
                  </button>

                  {activeFAQ === index && (
                    <div className="px-4 pb-4 sm:px-5 sm:pb-5">
                      <div className="mb-4 h-[2px] w-12 bg-[#8BEA20]" />

                      <p className="text-sm leading-7 text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SUPPORT */}
        <section className="px-4 py-16 sm:px-6 sm:py-20 md:px-12 md:py-24 lg:px-16">
          <div className="mx-auto max-w-7xl rounded-2xl bg-[#101010] px-5 py-10 text-white sm:rounded-3xl sm:px-8 sm:py-14 md:px-12 md:py-16 lg:px-16">
            <div className="grid items-center gap-9 md:grid-cols-2 md:gap-10 lg:gap-12">
              <div className="min-w-0">
                <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#8BEA20] sm:mb-5 sm:text-sm sm:tracking-[4px]">
                  Need More Assistance?
                </p>

                <h2 className="text-3xl font-black leading-tight sm:text-4xl md:text-5xl">
                  LET'S TALK.
                  <br />
                  <span className="text-[#8BEA20]">WE'RE LISTENING.</span>
                </h2>

                <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base sm:leading-8">
                  Couldn't find what you were looking for? Reach out to us and
                  let us know how we can help.
                </p>

                <button
                  onClick={() => navigate("/contact")}
                  className="mt-7 flex items-center gap-3 rounded-lg bg-[#8BEA20] px-5 py-3.5 text-sm font-bold text-black transition hover:bg-[#75d414] sm:mt-8 sm:px-7 sm:py-4 sm:text-base"
                >
                  CONTACT US
                  <ArrowRight size={19} />
                </button>
              </div>

              {/* CONTACT OPTIONS */}
              <div className="min-w-0 space-y-4 sm:space-y-5">
                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:gap-5 sm:p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8BEA20] text-black sm:h-14 sm:w-14">
                    <Mail size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 sm:text-sm">
                      Email Support
                    </p>

                    <h3 className="mt-1 text-sm font-bold sm:text-base">
                      Get in touch with us
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4 sm:gap-5 sm:p-6">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#8BEA20] text-black sm:h-14 sm:w-14">
                    <MessageCircle size={23} />
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400 sm:text-sm">
                      Customer Assistance
                    </p>

                    <h3 className="mt-1 text-sm font-bold sm:text-base">
                      We're here to help
                    </h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="px-4 pb-16 text-center sm:px-6 sm:pb-20 md:px-12 md:pb-24 lg:px-16">
          <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#65B515] sm:mb-5 sm:text-sm sm:tracking-[4px]">
            Keep Moving Forward
          </p>

          <h2 className="text-3xl font-black text-gray-900 sm:text-4xl md:text-5xl">
            YOUR JOURNEY.
            <br />
            YOUR <span className="text-[#8BEA20]">POTENTIAL.</span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-500 sm:mt-6 sm:text-base">
            Discover products that support your goals and keep moving towards a
            better you.
          </p>

          <button
            onClick={() => navigate("/products")}
            className="mt-7 inline-flex items-center gap-3 rounded-lg bg-[#8BEA20] px-6 py-3.5 text-sm font-bold text-black transition hover:bg-[#75d414] sm:mt-8 sm:px-8 sm:py-4 sm:text-base"
          >
            EXPLORE PRODUCTS
            <ArrowRight size={20} />
          </button>
        </section>
      </main>
    </>
  );
};

export default Support;
