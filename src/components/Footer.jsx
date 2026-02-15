import { FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-screen bg-[#5542ff] dark:bg-gray-900 py-8 text-black dark:text-white transition-colors duration-300">
      <div className="container mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row md:gap-4">
         
          <div className="flex-1 text-center md:text-left">
            <p className="text-sm font-light">
              ©Osagani 2026. All rights reserved
            </p>
          </div>

          
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://github.com/Osagani31"
              target="_blank"
              rel="noopener noreferrer"
              className="text-black dark:text-white transition-all duration-300 ease-in-out hover:text-white dark:hover:text-blue-300 hover:scale-110"
              aria-label="GitHub"
            >
              <FaGithub className="size-6" />
            </a>
          </div>

          <div className="flex-1 flex justify-center md:justify-end">
            <a
              href="#privacy-policy"
              className="text-sm font-light hover:underline transition-opacity duration-200 hover:opacity-80"
            >
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;