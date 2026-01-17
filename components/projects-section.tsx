import { ExternalLink, Github } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

const projects = [
  {
    title: "E-Commerce Dashboard",
    description:
      "A modern e-commerce admin dashboard with real-time analytics, inventory management, and beautiful data visualizations built with React and Tailwind CSS.",
    image: "/modern-e-commerce-dashboard-with-charts-and-analyt.jpg",
    tags: ["React", "TypeScript", "Tailwind CSS", "Chart.js"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Task Management App",
    description:
      "A collaborative task management application featuring drag-and-drop functionality, team workspaces, and real-time updates.",
    image: "/task-management-kanban-board-app-dark-theme-modern.jpg",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Weather Application",
    description:
      "A beautiful weather app with location-based forecasts, interactive maps, and stunning weather visualizations using modern APIs.",
    image: "/weather-application-with-forecast-and-beautiful-ui.jpg",
    tags: ["React", "OpenWeather API", "Mapbox", "CSS Modules"],
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    title: "Portfolio Website",
    description:
      "A minimalist personal portfolio website with smooth animations, dark theme, and fully responsive design showcasing modern web development skills.",
    image: "/minimalist-portfolio-website-dark-theme-developer.jpg",
    tags: ["Next.js", "Tailwind CSS", "Framer Motion"],
    liveUrl: "#",
    githubUrl: "#",
  },
]

export function ProjectsSection() {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-primary"></div>
            <span className="text-sm font-mono text-primary uppercase tracking-wider">Projects</span>
          </div>
          <h2 className="text-3xl font-bold text-foreground">Selected Work</h2>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="group bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-muted">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Link
                    href={project.liveUrl}
                    className="p-3 rounded-full bg-primary text-primary-foreground hover:scale-110 transition-transform"
                    aria-label="View live project"
                  >
                    <ExternalLink size={20} />
                  </Link>
                  <Link
                    href={project.githubUrl}
                    className="p-3 rounded-full bg-secondary text-secondary-foreground hover:scale-110 transition-transform"
                    aria-label="View source code"
                  >
                    <Github size={20} />
                  </Link>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 space-y-4">
                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-mono bg-secondary text-secondary-foreground rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
