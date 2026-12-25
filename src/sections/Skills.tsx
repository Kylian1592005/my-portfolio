export default function Skills() {
  const skillGroups = [
    {
      title: "Frontend Development",
      description: "Building responsive and interactive user interfaces.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "DaisyUI",
      ],
    },
    {
      title: "Backend & Database",
      description: "Working with server-side fundamentals and APIs.",
      skills: ["Node.js", "Express.js", "REST APIs", "MySQL", "Axios"],
    },
    {
      title: "Tools & Libraries",
      description: "Tools and libraries used in my development workflow.",
      skills: [
        "Git",
        "GitHub",
        "Vite",
        "TanStack Query",
        "React Hook Form",
        "Zod",
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-base-100 px-6 py-24 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(99,102,241,0.10),transparent_40%),radial-gradient(circle_at_85%_50%,rgba(16,185,129,0.08),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-3 font-mono text-sm text-primary">
            // what I work with
          </p>
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            My <span className="text-primary">Skills</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base-content/60">
            Technologies and tools I use to build modern web applications and
            continue improving my development skills.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="group rounded-2xl border border-base-content/10 bg-base-200/70 p-7 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-primary/40"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 font-mono text-primary">
                  0{index + 1}
                </span>
                <h3 className="text-lg font-bold">{group.title}</h3>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-base-content/60">
                {group.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="badge badge-outline border-base-content/10 bg-base-100/70 px-3 py-3 text-sm font-medium text-base-content/80 transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
