
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#080914] px-5 py-6 sm:px-8 lg:px-16">

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 text-center sm:flex-row sm:gap-4 sm:text-left">

        <p className="text-xs leading-6 text-gray-500 sm:text-sm">
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold text-white">
            Bidhan Samanta.
          </span>{" "}
          All rights reserved.
        </p>

        <p className="text-xs text-gray-500 sm:text-sm">
          Designed & Built with{" "}
          <span className="font-medium text-[#A78BFA]">
            React & Tailwind CSS
          </span>
        </p>

      </div>
    </footer>
  );
};

export default Footer;
