import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Code2, Menu, X, Download } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Experience", path: "/experience" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-[#080914]/95 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}
          <NavLink
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#7657FF] to-[#4930D5] shadow-lg shadow-purple-500/20 group-hover:scale-105 transition-transform">
              <Code2 size={23} className="text-white" />
            </div>

            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              Bidhan<span className="text-[#9275FF]"> Samanta</span>
            </h1>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `relative text-sm font-medium transition-all duration-300 group py-2 ${
                    isActive
                      ? "text-[#A58BFF]"
                      : "text-gray-400 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.name}

                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] bg-[#8B6CFF] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>

          {/* Resume Button */}
          <div className="hidden lg:block">
            <a
              href="/Bidhan-Samanta-Resume.pdf"
              download
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#7657FF]/40 text-white text-sm font-semibold hover:bg-[#7657FF] hover:border-[#7657FF] transition-all duration-300"
            >
              <Download size={16} />
              Download Resume
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white hover:text-[#9275FF] transition-colors"
            aria-label="Toggle navigation menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={27} /> : <Menu size={27} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? "max-h-[450px] opacity-100 pb-6" : "max-h-0 opacity-0"
          }`}
        >
          <div className="flex flex-col gap-2 pt-3 border-t border-white/10">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? "bg-[#7657FF]/15 text-[#A58BFF] border-l-2 border-[#9275FF]"
                      : "text-gray-400 hover:text-white hover:bg-white/5"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}

            {/* Mobile Resume Button */}
            <a
              href="/Bidhan-Samanta-Resume.pdf"
              download
              onClick={closeMenu}
              className="flex items-center justify-center gap-2 mt-3 px-5 py-3 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#5938D6] text-white text-sm font-semibold hover:opacity-90 transition-all"
            >
              <Download size={17} />
              Download Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
