
import {
  Code2,
  Server,
  Wrench,
  Layers3,
  Database,
  Workflow,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      number: "01",
      title: "Frontend",
      icon: Code2,
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Tailwind CSS",
        "Bootstrap",
      ],
    },
    {
      number: "02",
      title: "Backend",
      icon: Server,
      skills: [
        "Node.js",
        "Express.js",
        "MongoDB",
      ],
    },
    {
      number: "03",
      title: "Tools",
      icon: Wrench,
      skills: [
        "Git",
        "GitHub",
        "VS Code",
        "Postman",
        "Vite",
        "NPM",
      ],
    },
    {
      number: "04",
      title: "Additional Skills",
      icon: Layers3,
      skills: [
        "Redux Toolkit",
        "React Router",
        "Axios",
        "REST API",
        "Context API",
        "Responsive Design",
      ],
    },
  ];

  const focusAreas = [
    {
      icon: Database,
      title: "Data Management",
      description:
        "Working with APIs, database operations and application data.",
    },
    {
      icon: Workflow,
      title: "Application Development",
      description:
        "Building reusable components and structured web applications.",
    },
    {
      icon: Sparkles,
      title: "Continuous Learning",
      description:
        "Exploring modern technologies and improving development skills.",
    },
  ];

  return (
    <section
      id="skills"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-[#080914] px-5 py-20 sm:px-8 lg:px-16 lg:py-16"
    >
      {/* Background Effects */}
      <div className="pointer-events-none absolute -top-40 left-1/4 h-96 w-96 rounded-full bg-[#7657FF]/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-7xl">

        {/* Section Heading */}
        <div className=" mt-10 mb-8 flex flex-col justify-between gap-5 sm:mb-12 lg:flex-row lg:items-end">

          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#7657FF]" />

              <span className="text-xs font-semibold uppercase tracking-[4px] text-[#A78BFA]">
                Expertise
              </span>
            </div>

            <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              Technologies I{" "}
              <span className="bg-gradient-to-r from-[#A78BFA] to-[#60A5FA] bg-clip-text text-transparent">
                Work With.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-400">
            A focused stack for building responsive interfaces,
            full-stack web applications, and streamlined developer workflows.
          </p>

        </div>

        {/* Skills Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">

          {skillCategories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.number}
                className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-2 hover:border-[#7657FF]/40 hover:bg-[#7657FF]/[0.04] sm:p-7"
              >

                {/* Card Header */}
                <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-5">

                  <div className="flex items-center gap-3">
                    <Icon
                      size={21}
                      className="text-[#A78BFA] transition duration-300 group-hover:text-[#60A5FA]"
                    />

                    <h3 className="text-lg font-semibold text-white">
                      {category.title}
                    </h3>
                  </div>

                  <span className="text-xs font-semibold tracking-[2px] text-[#A78BFA]">
                    {category.number}
                  </span>

                </div>

                {/* Skills List */}
                <div className="grid grid-cols-2 gap-x-4 gap-y-4">
                  {category.skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-2 text-sm text-gray-300 transition duration-300 hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-[#A78BFA] to-[#60A5FA]" />

                      <span>{skill}</span>
                    </div>
                  ))}
                </div>

              </div>
            );
          })}

        </div>

        {/* Development Focus */}
        <div className="mt-16 sm:mt-20">

          <div className="mb-8">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[2px] w-8 bg-[#7657FF]" />

              <span className="text-xs font-semibold uppercase tracking-[3px] text-[#A78BFA]">
                What I Focus On
              </span>
            </div>

            <h3 className="text-2xl font-bold text-white sm:text-3xl">
              Beyond Just Writing Code.
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

            {focusAreas.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#7657FF]/40 sm:p-7"
                >
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-[#7657FF]/15 text-[#A78BFA] transition duration-300 group-hover:bg-[#7657FF]/25">
                    <Icon size={22} />
                  </div>

                  <h4 className="mb-3 text-lg font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              );
            })}

          </div>
        </div>

        {/* Bottom Highlight */}
        <div className="mt-12 flex flex-col justify-between gap-5 rounded-2xl border border-[#7657FF]/20 bg-gradient-to-r from-[#7657FF]/10 to-blue-500/[0.05] p-6 sm:flex-row sm:items-center sm:p-8">

          <div>
            <h3 className="text-xl font-bold text-white">
              Always Learning. Always Building.
            </h3>

            <p className="mt-2 text-sm leading-6 text-gray-400">
              Exploring new technologies and turning ideas into meaningful projects.
            </p>
          </div>

          <a
            href="#projects"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#A78BFA] transition hover:text-white"
          >
            Explore My Projects
            <ArrowUpRight size={18} />
          </a>

        </div>

      </div>
    </section>
  );
};

export default Skills;
