
export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-base-100 px-6 py-24 lg:px-16"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-primary/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="mb-14">
          <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Get to know me
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            About Me<span className="text-primary">.</span>
          </h2>

          <p className="mt-4 max-w-2xl leading-relaxed text-base-content/60">
            A little introduction about my background, development journey,
            and the things I'm passionate about.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-5 lg:gap-14">
          {/* Introduction */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-base-content/10 bg-base-200/50 p-6 shadow-sm md:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 font-mono text-lg font-bold text-primary">
                  MK
                </div>

                <div>
                  <h3 className="font-semibold">Nyo Min Htin</h3>
                  <p className="text-sm text-base-content/50">
                    Junior Frontend Developer
                  </p>
                </div>
              </div>

              <p className="leading-8 text-base-content/75">
                I'm a frontend developer passionate about building modern,
                responsive, and user-friendly web applications. My main focus
                is working with React, TypeScript, and JavaScript to create
                clean and maintainable user interfaces.
              </p>

              <p className="mt-5 leading-8 text-base-content/75">
                I enjoy learning through hands-on projects and exploring
                different technologies. From integrating APIs to building
                interactive applications, I continuously challenge myself
                to improve my development skills.
              </p>

              <p className="mt-5 leading-8 text-base-content/75">
                My goal is to grow as a frontend developer, gain real-world
                experience, and contribute to meaningful software projects.
              </p>

              <div className="mt-8">
                <a
                  href="https://github.com/Kylian1592005"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline btn-primary rounded-xl"
                >
                  Explore My GitHub ↗
                </a>
              </div>
            </div>
          </div>

          {/* Education and training */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <p className="font-mono text-xs uppercase tracking-widest text-secondary">
                My Background
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                Education & Training
              </h3>
            </div>

            <div className="relative space-y-5 border-l border-base-content/10 pl-6">
              {/* GED */}
              <div className="relative">
                <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-success ring-4 ring-base-100" />

                <div className="rounded-xl border border-base-content/10 bg-base-200/50 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-success">
                    Completed
                  </span>
                  <h4 className="mt-2 font-bold">GED</h4>
                  <p className="mt-1 text-sm leading-relaxed text-base-content/60">
                    General Educational Development
                  </p>
                </div>
              </div>

              {/* NCC */}
              <div className="relative">
                <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-primary ring-4 ring-base-100" />

                <div className="rounded-xl border border-base-content/10 bg-base-200/50 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                    Currently Studying
                  </span>
                  <h4 className="mt-2 font-bold">
                    NCC Education
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-base-content/60">
                    Level 3 and Level 4 completed. Currently studying Level 5.
                  </p>
                </div>
              </div>

              {/* FairWay */}
              <div className="relative">
                <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full bg-secondary ring-4 ring-base-100" />

                <div className="rounded-xl border border-base-content/10 bg-base-200/50 p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
                    Completed
                  </span>
                  <h4 className="mt-2 font-bold">
                    FairWay Technology
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-base-content/60">
                    Programming Basic Training
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
