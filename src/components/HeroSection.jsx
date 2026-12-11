import { ArrowRight } from "lucide-react";
import { FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import { NavLink } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="bg-[#080914] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-12">
          {/* Profile Image */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end mt-8 sm:mt-10 lg:mt-0">
            <div className="relative w-60 h-60 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] rounded-full p-1 bg-gradient-to-br from-purple-500 via-blue-500 to-purple-500 shadow-[0_0_50px_rgba(124,58,237,0.15)] shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#111321]">
                <img
                  src="/profile.jpeg"
                  alt="Bidhan Samanta"
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
            </div>
          </div>

          {/* Hero Content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              Hello, I'm a Software Developer
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Bidhan Samanta
              </span>
            </h1>

            {/* Designation */}
            <h2 className="text-lg sm:text-xl font-semibold text-gray-400 mt-4">
              Full Stack Developer
              <span className="text-purple-400 mx-2">|</span>
              MERN Stack Developer
            </h2>

            {/* Description */}
            <p className="text-gray-400 leading-7 mt-6 max-w-xl">
              I’m a passionate developer who loves transforming creative ideas
              into meaningful digital experiences. I focus on building modern
              web applications with clean code, intuitive design, and seamless
              functionality.
            </p>

            {/* Buttons */}
            <div className="flex items-center gap-3 sm:gap-4 mt-8 flex-nowrap">
              <NavLink
                to="/contact"
                className="flex items-center gap-2 px-5 sm:px-7 py-3 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 font-semibold hover:opacity-90 transition whitespace-nowrap text-sm sm:text-base"
              >
                Connect Me
                <ArrowRight size={18} />
              </NavLink>

              <NavLink
                to="/projects"
                className="px-5 sm:px-7 py-3 rounded-xl border border-white/10 bg-white/[0.03] font-semibold hover:bg-white/10 transition whitespace-nowrap text-sm sm:text-base"
              >
                View Projects
              </NavLink>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 sm:gap-4 mt-8 flex-nowrap">
              <span className="text-sm text-gray-400 shrink-0">Connect:</span>

              <a
                href="https://github.com/Bidhansamanta"
                target="_blank"
                aria-label="GitHub"
                className="p-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-purple-500 transition shrink-0"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://www.linkedin.com/in/bidhan-samanta-a87b6326b/"
                target="_blank"
                aria-label="LinkedIn"
                className="p-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-purple-500 transition shrink-0"
              >
                <FaLinkedin size={19} />
              </a>

              <a
                href="https://x.com/BidhanSamabgye"
                target="_blank"
                aria-label="Twitter"
                className="p-2.5 rounded-xl border border-white/10 text-gray-400 hover:text-white hover:border-purple-500 transition shrink-0"
              >
                <FaXTwitter size={19} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
