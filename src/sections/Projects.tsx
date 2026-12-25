import cinebookImage from "../assets/cinebook.png";
import weatherImage from "../assets/weather-dashboard.png";
import aurashopImage from "../assets/aurashop.png";

const projects = [
  {
    title: "CineBook",
    category: "Movie Booking Platform",
    description:
      "A movie browsing and ticket booking application where users can explore movies, view showtimes, select seats, and manage their bookings.",
    image: cinebookImage,
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "daisyUI",
      "Express.js",
      "TMDB API",
      "TanStack Query",
      "Axios",
      "React Router",
      "React Hook Form",
      "Zod",
    ],
    github: "https://github.com/Kylian1592005/cinebook",
  },
  {
    title: "Weather Dashboard",
    category: "Weather Application",
    description:
      "A weather dashboard that lets users search for cities, check current weather conditions, save favorite cities, and view forecasts.",
    image: weatherImage,
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "daisyUI",
      "Weather API",
      "API Integration",
    ],
    github: "https://github.com/Kylian1592005/weather-dashboard",
  },
  {
    title: "AuraShop",
    category: "E-commerce Website",
    description:
      "An online shopping application featuring product browsing, category filtering, search functionality, and a shopping cart.",
    image: aurashopImage,
    technologies: [
      "React",
      "JavaScript",
      "React Router",
      "Axios",
      "Tailwind CSS",
      "daisyUI",
    ],
    github: "https://github.com/Kylian1592005/AuraShop-E-Commerce-Store",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-base-200 px-6 py-24 lg:px-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(99,102,241,0.10),transparent_40%),radial-gradient(circle_at_80%_80%,rgba(16,185,129,0.08),transparent_40%)]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <div className="mb-14 text-center">
          <p className="mb-3 font-mono text-sm text-primary">
            // things I've built
          </p>

          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            My <span className="text-primary">Projects</span>
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base-content/60">
            A collection of projects I've built while learning and improving my
            frontend development skills.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-base-content/10 bg-base-100/80 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-primary/40"
            >
              {/* Project Image */}
              <div className="relative aspect-video overflow-hidden bg-base-300">
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />

                <div className="badge badge-primary absolute left-4 top-4 border-0 px-3 py-3 font-mono backdrop-blur">
                  0{index + 1}
                </div>
              </div>

              {/* Project Information */}
              <div className="flex flex-1 flex-col p-6">
                <p className="mb-2 text-xs font-medium uppercase tracking-wider text-primary">
                  {project.category}
                </p>

                <h3 className="text-xl font-bold">{project.title}</h3>

                <p className="mt-3 text-sm leading-relaxed text-base-content/65">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="badge badge-outline border-base-content/10 bg-base-200/70 px-2.5 py-3 text-xs font-medium text-base-content/75"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                {project.github && (
                  <div className="mt-auto flex items-center gap-4 border-t border-base-content/10 pt-5">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-primary transition-colors hover:text-primary/70"
                    >
                      GitHub ↗
                    </a>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
