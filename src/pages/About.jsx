import { ArrowUpRight, Code2, GraduationCap } from "lucide-react";

const About = () => {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#080914] px-5 pb-12 pt-28 sm:px-8 sm:py-20 lg:px-16 lg:py-12"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#7657FF]/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Heading */}
        <div className="mb-8 mt-0 sm:mb-10 lg:mb-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#7657FF]" />

            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#A78BFA]">
              About Me
            </span>
          </div>
        </div>

        {/* Main About Content */}
        <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
          {/* Left Side */}
          <div className="min-w-0">
            <h3 className="mb-6 text-2xl font-bold leading-snug text-white sm:text-3xl lg:text-4xl">
              I'm Bidhan Samanta,
              <span className="text-gray-500">
                {" "}
                a passionate Software Developer who loves building for the web.
              </span>
            </h3>

            <div className="space-y-4 text-sm leading-7 text-gray-400 sm:text-base">
              <p>
                I enjoy building modern, responsive, and user-friendly web
                applications using React.js and Tailwind CSS.
              </p>

              <p>
                I’m expanding my skills in backend development with Node.js,
                Express.js, and MongoDB to become a skilled Full Stack
                Developer.
              </p>

              <p>
                Passionate about clean code, problem-solving, and continuous
                learning.
              </p>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="mt-7 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#536DFF] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#7657FF]/20 transition duration-300 hover:-translate-y-1 hover:shadow-[#7657FF]/40"
            >
              Let's Connect
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Right Side - Education */}
          <div className="min-w-0 space-y-4">
            {/* B.Tech */}
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-[#7657FF]/40 sm:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7657FF]/15 text-[#A78BFA]">
                <GraduationCap size={23} />
              </div>

              <div className="min-w-0">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                  University Education
                </p>

                <h4 className="text-base font-semibold text-white">
                  B.Tech in Computer Science Engineering
                </h4>

                <p className="mt-1 text-sm text-gray-400">
                  AI & ML · Brainware University
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Expected Graduation: 2026
                </p>
              </div>
            </div>

            {/* MERN Stack Course */}
            <div className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:border-[#7657FF]/40 sm:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7657FF]/15 text-[#A78BFA]">
                <Code2 size={23} />
              </div>

              <div className="min-w-0">
                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-[#A78BFA]">
                  Professional Training
                </p>

                <h4 className="text-base font-semibold text-white">
                  MERN Stack Development Course
                </h4>

                <p className="mt-1 text-sm text-gray-400">Desun Academy</p>

                <p className="mt-1 text-xs text-gray-500">Currently Learning</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
