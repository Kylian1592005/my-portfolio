import { Download, LampDesk } from "lucide-react";

type NavbarProps = {
  theme: "dark" | "light";
  onToggleTheme: () => void;
};

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-base-content/10 bg-base-100/75 backdrop-blur-md">
      <div className="navbar max-w-7xl mx-auto px-4 lg:px-10">
        <div className="navbar-start">
          <div className="dropdown">
            <button
              type="button"
              tabIndex={0}
              aria-label="Open navigation menu"
              className="btn btn-ghost btn-square lg:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </button>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-200/95 backdrop-blur-md border border-base-content/10 rounded-box z-10 mt-3 w-52 p-2 shadow-2xl"
            >
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <a href="#home" className="btn btn-ghost text-xl font-extrabold tracking-tight gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-content text-sm font-black">
              NH
            </span>
            <span>NMH</span>
          </a>
        </div>

        <nav className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal gap-1 px-1 text-sm font-medium text-base-content/80">
            <li><a href="#home" className="hover:text-primary transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-primary transition-colors">About</a></li>
            <li><a href="#projects" className="hover:text-primary transition-colors">Projects</a></li>
            <li><a href="#skills" className="hover:text-primary transition-colors">Skills</a></li>
            <li><a href="#contact" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </nav>

        <div className="navbar-end gap-2">
          <button
            type="button"
            aria-label="Toggle light and dark mode"
            aria-pressed={theme === "light"}
            onClick={onToggleTheme}
            className="btn btn-ghost btn-square rounded-xl border border-base-content/10 transition-colors hover:border-warning/50 hover:bg-warning/10"
          >
            <LampDesk
              size={20}
              aria-hidden="true"
              className={
                theme === "dark"
                  ? "text-warning drop-shadow-[0_0_8px_rgba(251,191,36,0.65)]"
                  : "text-base-content/60"
              }
            />
          </button>
          <a
            href="/resume.pdf"
            download="resume.pdf"
            className="btn btn-primary btn-sm rounded-lg px-3 sm:px-4 shadow-md shadow-primary/20"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </header>
  );
}