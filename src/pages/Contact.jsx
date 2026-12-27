
import { useState } from "react";
import Navbar from "../components/Navbar";
import {
  Phone,
  Mail,
  MessageCircle,
  Send,
  ArrowRight,
} from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(formData.subject);

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage: ${formData.message}`
    );

    window.location.href = `mailto:mw906782@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full overflow-hidden bg-[#F5F7F2]">

        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-[#101010] px-5 py-16 text-white sm:px-8 sm:py-20 md:px-16 md:py-24">

          <div className="absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#8BEA20]/10 blur-3xl sm:h-72 sm:w-72"></div>

          <div className="relative mx-auto max-w-6xl">

            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#8BEA20] sm:mb-5 sm:text-sm sm:tracking-[4px]">
              Get In Touch
            </p>

            <h1 className="max-w-3xl text-3xl font-black leading-tight sm:text-4xl md:text-6xl">
              LET'S START A
              <span className="text-[#8BEA20]"> CONVERSATION.</span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:mt-6 sm:text-base">
              Have a question about our products or need assistance?
              We're here to help you every step of the way.
            </p>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="px-4 py-12 sm:px-8 sm:py-16 md:px-16 md:py-20">

          <div className="mx-auto grid w-full max-w-6xl gap-10 lg:grid-cols-2 lg:gap-12">

            {/* CONTACT INFORMATION */}
            <div className="min-w-0">

              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-green-700 sm:text-sm">
                Contact Information
              </p>

              <h2 className="text-2xl font-black leading-tight text-gray-900 sm:text-3xl md:text-4xl">
                We'd Love To Hear From You.
              </h2>

              <p className="mt-4 text-sm leading-7 text-gray-600 sm:mt-5 sm:text-base">
                Whether you have a question, feedback, or need help
                with an order, feel free to reach out to us.
              </p>

              <div className="mt-7 space-y-4 sm:mt-10 sm:space-y-6">

                {/* PHONE */}
                <a
                  href="tel:+918778341586"
                  className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:gap-5 sm:p-5"
                >

                  <div className="shrink-0 rounded-lg bg-[#8BEA20]/20 p-3 sm:p-4">
                    <Phone className="text-gray-900" size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                      Phone Number
                    </h3>

                    <p className="mt-1 break-all text-sm text-gray-600 sm:text-base">
                      +91 8778341586
                    </p>
                  </div>

                </a>

                {/* EMAIL */}
                <a
                  href="mailto:mw906782@gmail.com"
                  className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:gap-5 sm:p-5"
                >

                  <div className="shrink-0 rounded-lg bg-[#8BEA20]/20 p-3 sm:p-4">
                    <Mail className="text-gray-900" size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                      Email Address
                    </h3>

                    <p className="mt-1 break-all text-sm text-gray-600 sm:text-base">
                      mw906782@gmail.com
                    </p>
                  </div>

                </a>

                {/* WHATSAPP */}
                <a
                  href="https://wa.me/918778341586"
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-w-0 items-center gap-3 rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md sm:gap-5 sm:p-5"
                >

                  <div className="shrink-0 rounded-lg bg-[#8BEA20]/20 p-3 sm:p-4">
                    <MessageCircle className="text-gray-900" size={22} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-gray-900 sm:text-base">
                      WhatsApp
                    </h3>

                    <p className="mt-1 text-sm text-gray-600 sm:text-base">
                      Chat with us directly
                    </p>
                  </div>

                </a>

              </div>
            </div>

            {/* CONTACT FORM */}
            <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:p-7 md:p-10">

              <h2 className="text-xl font-black text-gray-900 sm:text-2xl">
                Send Us A Message
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Fill in the details below and we'll get in touch.
              </p>

              <form onSubmit={handleSubmit} className="mt-7 space-y-5 sm:mt-8">

                {/* NAME */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Your Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20 sm:text-base"
                  />
                </div>

                {/* EMAIL */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20 sm:text-base"
                  />
                </div>

                {/* SUBJECT */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Subject
                  </label>

                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Enter subject"
                    required
                    className="w-full min-w-0 rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20 sm:text-base"
                  />
                </div>

                {/* MESSAGE */}
                <div>
                  <label className="mb-2 block text-sm font-semibold text-gray-700">
                    Message
                  </label>

                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    rows={5}
                    required
                    className="w-full min-w-0 resize-y rounded-lg border border-gray-200 px-4 py-3 text-sm outline-none transition focus:border-[#8BEA20] focus:ring-2 focus:ring-[#8BEA20]/20 sm:text-base"
                  />
                </div>

                {/* SUBMIT */}
                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-lg bg-[#8BEA20] px-5 py-3.5 text-sm font-bold text-gray-900 transition hover:bg-[#75d414] sm:py-4 sm:text-base"
                >
                  SEND MESSAGE
                  <Send size={18} />
                </button>

              </form>
            </div>

          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="bg-[#101010] px-5 py-12 text-center text-white sm:px-8 sm:py-16">

          <h2 className="text-2xl font-black leading-tight sm:text-3xl md:text-4xl">
            NEED SOMETHING?
            <span className="text-[#8BEA20]"> WE'RE HERE.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
            Your fitness journey matters. Let's make it better together.
          </p>

          <a
            href="/products"
            className="mt-7 inline-flex items-center justify-center gap-3 rounded-lg bg-[#8BEA20] px-6 py-3.5 text-sm font-bold text-gray-900 transition hover:bg-[#75d414] sm:mt-8 sm:px-7 sm:py-4 sm:text-base"
          >
            EXPLORE PRODUCTS
            <ArrowRight size={19} />
          </a>

        </section>

      </div>
    </>
  );
};

export default Contact;
