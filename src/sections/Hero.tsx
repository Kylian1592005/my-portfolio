import { Download } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-[85vh] bg-base-200 px-6 lg:px-16 flex items-center"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(99,102,241,0.16),transparent_45%),radial-gradient(circle_at_80%_70%,rgba(16,185,129,0.12),transparent_40%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:36px_36px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_60%,transparent_100%)]" />

      <div className="relative max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 items-center py-20">
        <div>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-success/30 bg-success/10 px-4 py-1.5 text-sm font-medium text-success mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success" />
            </span>
            Available for Junior Frontend / Internship Roles
          </div>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-extrabold tracking-tight leading-[1.1]">
            Hi, I&apos;m{" "}
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-emerald-400 bg-clip-text text-transparent">
              Nyo Min Htin
            </span>
            .
          </h1>

          <p className="text-xl md:text-2xl font-semibold text-base-content/90 mt-4 tracking-tight">
            Junior Frontend Developer crafting fast, type-safe web interfaces.
          </p>

          <p className="mt-5 text-base-content/65 text-base md:text-lg leading-relaxed max-w-xl">
            Specializing in{" "}
            <span className="text-base-content font-medium">React</span>,{" "}
            <span className="text-base-content font-medium">TypeScript</span>,
            and{" "}
            <span className="text-base-content font-medium">Tailwind CSS</span>{" "}
            to build accessible, responsive products with a solid foundation in backend fundamentals.
          </p>

          <div className="flex flex-wrap gap-3 mt-8">
            <a
              href="#projects"
              className="btn btn-primary rounded-xl px-6 shadow-lg shadow-primary/25 hover:scale-[1.02] transition-transform"
            >
              View Projects
              <span aria-hidden="true">→</span>
            </a>

            <a
              href="https://github.com/Kylian1592005"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline border-base-content/20 hover:border-base-content/50 rounded-xl px-6"
            >
              GitHub ↗
            </a>

            <a
              href="/resume.pdf"
              download="resume.pdf"
              className="btn btn-outline border-base-content/20 hover:border-base-content/50 rounded-xl px-6"
            >
              <Download size={16} aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-8 pt-6 border-t border-base-content/10 text-xs font-mono text-base-content/60">
            <span className="mr-1">Core stack:</span>
            {[
              "React",
              "TypeScript",
              "Tailwind",
              "DaisyUI",
              "TanStack Query",
            ].map((item) => (
              <span
                key={item}
                className="badge badge-outline border-base-content/10 bg-base-100/70 px-2.5 py-3 text-base-content/80"
              >
                {item}
              </span>
            ))}
          </div>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-primary/30 via-transparent to-emerald-400/20 blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500" />

          <div className="relative rounded-2xl bg-base-100/90 backdrop-blur-xl border border-base-content/10 shadow-2xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 bg-base-200/60 border-b border-base-content/10">
              <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-error/80" />
                <span className="w-3 h-3 rounded-full bg-warning/80" />
                <span className="w-3 h-3 rounded-full bg-success/80" />
              </div>
              <span className="text-xs font-mono text-base-content/50 bg-base-100/80 px-3 py-1 rounded-md border border-base-content/10">
                developer.ts
              </span>
              <span className="text-[11px] font-mono text-success/80">TS</span>
            </div>

            <div className="p-6 md:p-8">
              <pre className="text-sm md:text-[15px] font-mono leading-8 overflow-x-auto">
                <code>
                  <span className="text-base-content/30 select-none mr-4">
                    1
                  </span>
                  <span className="text-secondary">const</span>{" "}
                  <span className="text-accent">developer</span>: Developer ={" "}
                  {"{\n"}
                  <span className="text-base-content/30 select-none mr-4">
                    2
                  </span>
                  {"  "}name:{" "}
                  <span className="text-primary">&quot;Nyo Min Htin&quot;</span>
                  ,{"\n"}
                  <span className="text-base-content/30 select-none mr-4">
                    3
                  </span>
                  {"  "}role:{" "}
                  <span className="text-primary">
                    &quot;Junior Frontend Dev&quot;
                  </span>
                  ,{"\n"}
                  <span className="text-base-content/30 select-none mr-4">
                    4
                  </span>
                  {"  "}stack: [
                  <span className="text-primary">&quot;React&quot;</span>,{" "}
                  <span className="text-primary">&quot;TS&quot;</span>,{" "}
                  <span className="text-primary">&quot;Tailwind&quot;</span>],
                  {"\n"}
                  <span className="text-base-content/30 select-none mr-4">
                    5
                  </span>
                  {"  "}openToRoles: <span className="text-info">true</span>,
                  {"\n"}
                  <span className="text-base-content/30 select-none mr-4">
                    6
                  </span>
                  {"}"};
                </code>
              </pre>

              <div className="mt-6 pt-4 border-t border-base-content/10 flex items-center justify-between">
                <p className="text-xs md:text-sm text-success font-mono">
                  // Ready to ship clean, typed UI.
                </p>
                <span className="h-4 w-2 bg-success/80 animate-pulse rounded-[1px]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
