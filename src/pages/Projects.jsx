import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Projects = () => {
  const projects = [
    {
      id: 1,
      number: "01",
      title: "GeoVista",
      category: "React Context API",
      description:
        "A React-based application focused on managing and sharing application data using Context API. Built with reusable components and a clean, responsive user interface.",
      technologies: ["React.js", "Context API", "JavaScript", "Tailwind CSS"],
      github: "https://github.com/Bidhansamanta/GeoVista",
      live: "https://geovista-bidhansamanta.netlify.app/",
      image: "/geovista.png",
    },
    {
      id: 2,
      number: "02",
      title: "ShopORA",
      category: "Full Stack E-commerce",
      description:
        "A full-stack e-commerce application where users can explore products, view product details, and manage their shopping experience. Includes product management and user authentication.",
      technologies: [
        "React.js",
        "Tailwind CSS",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "JWT",
      ],
      github: "https://github.com/Bidhansamanta/FULL-STACK-E-COMMERCE",
      // live: "#",
      image: "/commarce.png",
    },
  ];

  return (
    <section
      id="projects"
      className="relative min-h-screen overflow-hidden bg-[#080914] px-5 py-24 sm:px-8 lg:px-16"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-40 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-20 right-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#A78BFA]">
            Projects
          </p>

          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-3xl font-bold text-white sm:text-5xl">
              Featured <span className="text-[#A78BFA]">Projects.</span>
            </h2>

            <p className="max-w-md text-sm leading-7 text-gray-400 sm:text-base">
              Some of the projects I've built while learning and exploring
              modern web development technologies.
            </p>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition duration-500 hover:-translate-y-2 hover:border-[#7657FF]/50"
            >
              {/* Project Image */}
              <div
                className="relative flex h-56 items-center justify-center overflow-hidden bg-cover bg-center sm:h-64"
                style={{
                  backgroundImage: `url("${project.image}")`,
                }}
              >
                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-[#080914]/65 transition duration-500 group-hover:bg-[#080914]/40" />

                {/* Project Content */}
                <div className="relative z-10 text-center">
                  <p className="mb-3 text-sm font-medium tracking-[5px] text-[#A78BFA]">
                    PROJECT {project.number}
                  </p>

                  <h3 className="text-4xl font-bold tracking-wide text-white sm:text-5xl">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm text-gray-300">
                    {project.category}
                  </p>
                </div>

                <span className="absolute right-6 top-5 z-10 text-5xl font-bold text-white/20">
                  {project.number}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6 sm:p-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold text-white">
                    {project.title}
                  </h3>

                  <span className="rounded-full border border-[#7657FF]/30 bg-[#7657FF]/10 px-3 py-1 text-xs text-[#A78BFA]">
                    {project.category}
                  </span>
                </div>

                <p className="text-sm leading-7 text-gray-400">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-8 flex items-center gap-5 border-t border-white/10 pt-6">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-[#A78BFA]"
                  >
                    <FaGithub size={17} />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-[#A78BFA]"
                  >
                    Live Demo
                    <FaExternalLinkAlt size={12} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
