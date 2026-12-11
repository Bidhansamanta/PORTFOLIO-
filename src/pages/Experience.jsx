
import {
  GraduationCap,
  Code2,
  CalendarDays,
  MapPin,
  BriefcaseBusiness,
} from "lucide-react";

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#080914] px-5 pb-20 pt-28 sm:px-8 sm:pb-20 sm:pt-28 lg:px-16 lg:pb-16 lg:pt-32"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 right-1/4 h-96 w-96 rounded-full bg-[#7657FF]/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12 mt-8 lg:mt-12">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-[2px] w-10 bg-[#7657FF]" />

            <span className="text-xs font-semibold uppercase tracking-[4px] text-[#A78BFA]">
              Experience
            </span>
          </div>

          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            My Learning{" "}
            <span className="bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
              Journey.
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
            My journey of developing technical skills, gaining practical
            knowledge, and growing as a Full Stack Developer.
          </p>
        </div>

        {/* Experience Card */}
        <div className="relative max-w-4xl">

          {/* Timeline Line */}
          <div className="absolute left-[21px] top-12 hidden h-[calc(100%-48px)] w-px bg-gradient-to-b from-[#7657FF] to-transparent sm:block" />

          <div className="relative flex flex-col gap-6 sm:flex-row sm:gap-8">

            {/* Timeline Icon */}
            <div className="relative z-10 hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#7657FF]/40 bg-[#7657FF]/15 text-[#A78BFA] sm:flex">
              <GraduationCap size={21} />
            </div>

            {/* Main Card */}
            <div className="group w-full rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:border-[#7657FF]/40 hover:bg-[#7657FF]/[0.04] sm:p-8">

              {/* Top Information */}
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">

                <div>
                  <div className="mb-3 flex items-center gap-2">
                    <BriefcaseBusiness
                      size={16}
                      className="text-[#A78BFA]"
                    />

                    <span className="text-xs font-semibold uppercase tracking-[2px] text-[#A78BFA]">
                      Professional Training
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white sm:text-2xl">
                    MERN Stack Development
                  </h3>

                  <p className="mt-2 text-base font-medium text-gray-300">
                    Desun Academy
                  </p>
                </div>

                <span className="w-fit rounded-full border border-green-400/20 bg-green-400/10 px-4 py-2 text-xs font-medium text-green-400">
                  Currently Learning
                </span>

              </div>

              {/* Divider */}
              <div className="my-6 border-t border-white/10" />

              {/* Training Details */}
              <div className="mb-6 flex flex-wrap gap-5 text-xs text-gray-400 sm:text-sm">

                <div className="flex items-center gap-2">
                  <CalendarDays size={16} className="text-[#A78BFA]" />
                  Currently Pursuing
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#A78BFA]" />
                  Professional Training
                </div>

              </div>

              {/* Description */}
              <p className="text-sm leading-7 text-gray-400 sm:text-base">
                Currently pursuing MERN Stack Development training at
                Desun Academy, focusing on building modern web applications
                and strengthening my full-stack development skills.
              </p>

              {/* Technologies */}
              <div className="mt-7">
                <h4 className="mb-4 text-sm font-semibold text-white">
                  Technologies & Skills
                </h4>

                <div className="flex flex-wrap gap-2">
                  {[
                    "HTML",
                    "CSS",
                    "JavaScript",
                    "React.js",
                    "Node.js",
                    "Express.js",
                    "MongoDB",
                    "REST API",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-gray-300 transition hover:border-[#7657FF]/40 hover:text-white"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Learning Highlight */}
              <div className="mt-7 flex items-start gap-3 rounded-xl border border-[#7657FF]/20 bg-[#7657FF]/[0.07] p-4">
                <Code2
                  size={20}
                  className="mt-0.5 shrink-0 text-[#A78BFA]"
                />

                <p className="text-xs leading-6 text-gray-300 sm:text-sm">
                  Focused on improving problem-solving skills, writing
                  clean code, understanding application architecture,
                  and developing practical projects.
                </p>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Experience;
