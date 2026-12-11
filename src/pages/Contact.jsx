
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen bg-[#080914] px-5 py-24 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-6xl">

        {/* Parent Div - Two Columns */}
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 lg:gap-20">

          {/* Left Side - Complete Contact Content */}
          <div className="space-y-8">

            {/* Heading */}
            <div>
              <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#A78BFA]">
                Contact
              </p>

              <h2 className="text-3xl font-bold text-white sm:text-5xl">
                Let's Work{" "}
                <span className="text-[#A78BFA]">Together.</span>
              </h2>

              <p className="mt-5 max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
                Have a project idea or an exciting opportunity? Feel free to
                get in touch. I'd love to hear from you.
              </p>
            </div>

            {/* Contact Information */}
            <div>
              <h3 className="mb-4 text-2xl font-semibold text-white">
                Get In Touch
              </h3>

              <p className="max-w-md text-sm leading-7 text-gray-400">
                I'm always interested in new projects, collaborations, and
                opportunities to grow as a developer.
              </p>
            </div>

            {/* Email */}
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-[#7657FF]/15 p-3 text-[#A78BFA]">
                <MdEmail size={22} />
              </div>

              <div>
                <p className="text-xs text-gray-500">Email</p>
                <p className="mt-1 text-sm text-white">
                  bidhansamanta2004@gmail.com
                </p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4">
              <div className="rounded-xl bg-[#7657FF]/15 p-3 text-[#A78BFA]">
                <MdLocationOn size={22} />
              </div>

              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="mt-1 text-sm text-white">
                  Kolkata, West Bengal, India
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <p className="mb-4 text-sm font-semibold text-white">
                Follow Me
              </p>

              <div className="flex gap-3">
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/10 p-3 text-gray-400 transition hover:border-[#7657FF] hover:text-white"
                >
                  <FaGithub size={20} />
                </a>

                <a
                  href="https://linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl border border-white/10 p-3 text-gray-400 transition hover:border-[#7657FF] hover:text-white"
                >
                  <FaLinkedin size={20} />
                </a>
              </div>
            </div>

          </div>

          {/* Right Side - Contact Form */}
          <div className="w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">

            <h3 className="mb-6 text-xl font-semibold text-white">
              Send Me a Message
            </h3>

            <div className="space-y-5">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Your Name
                </label>

                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full rounded-lg border border-white/10 bg-[#080914] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#7657FF]"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Email Address
                </label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-lg border border-white/10 bg-[#080914] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#7657FF]"
                />
              </div>

              {/* Subject */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Subject
                </label>

                <input
                  type="text"
                  placeholder="Enter subject"
                  className="w-full rounded-lg border border-white/10 bg-[#080914] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#7657FF]"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Message
                </label>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full resize-none rounded-lg border border-white/10 bg-[#080914] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#7657FF]"
                />
              </div>

              {/* Button */}
              <button
                type="button"
                className="w-full rounded-lg bg-[#7657FF] py-3 text-sm font-semibold text-white transition hover:bg-[#6345E8]"
              >
                Send Message
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
