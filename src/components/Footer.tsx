import { ArrowUp, GitBranch } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-base-content/10 bg-base-100 px-6 py-8 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 sm:flex-row">
        {/* Logo */}
        <a href="#home" className="text-xl font-extrabold tracking-tight">
          NYO<span className="text-primary">.</span>
        </a>

        {/* Copyright */}
        <p className="text-center text-sm text-base-content/50">
          © {currentYear} Nyo Min Htin. All rights reserved.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/Kylian1592005"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-content/10 text-base-content/60 transition-all hover:border-primary/40 hover:text-primary"
          >
            <GitBranch size={19} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-base-content/10 text-base-content/60 transition-all hover:border-primary/40 hover:text-primary"
          >
            <ArrowUp size={19} />
          </a>
        </div>
      </div>
    </footer>
  );
}
