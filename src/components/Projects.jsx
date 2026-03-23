import { motion } from 'framer-motion'

const projects = [
  {
    title: 'Parkini – Smart Parking Management',
    description:
      'Full-stack intelligent parking app enabling users to search, reserve, and manage parking spots intuitively.',
    tags: ['React', 'Node.js', 'MongoDB', 'Docker'],
    github: '#',
    live: null,
    color: 'from-purple-600 to-violet-700',
    period: 'Jan – May 2025',
  },
  {
    title: 'Food Reservation – Microservices',
    description:
      'Containerized web app based on microservices for dish reservation, with Eureka service discovery and API Gateway.',
    tags: ['Angular', 'Spring Boot', 'Docker', 'Eureka', 'API Gateway', 'PostgreSQL'],
    github: '#',
    live: null,
    color: 'from-violet-600 to-indigo-700',
    period: 'Mar – May 2025',
  },
  {
    title: 'DevOps Architecture Pipeline',
    description:
      'Complete CI/CD pipeline with automated builds, SonarQube quality checks, Docker containerization, Nexus artifacts, and Grafana/Prometheus monitoring.',
    tags: ['Jenkins', 'Docker', 'SonarQube', 'Nexus', 'Grafana', 'Prometheus', 'Kubernetes'],
    github: '#',
    live: null,
    color: 'from-indigo-600 to-blue-700',
    period: '2025',
  },
  {
    title: 'Artyvenci – Auction Management',
    description:
      'Multi-platform online gallery enabling users to bid on artworks. Group university project (web + mobile).',
    tags: ['Symfony', 'JavaFX', 'FlutterFlow'],
    github: '#',
    live: null,
    color: 'from-pink-600 to-rose-700',
    period: 'Jan – May 2024',
  },
  {
    title: 'Ad Campaign Management App',
    description:
      "Centralized marketing campaign platform with planning, budgeting and real-time KPI tracking. Bachelor's final project.",
    tags: ['Spring Boot', 'Angular', 'MongoDB'],
    github: '#',
    live: null,
    color: 'from-purple-700 to-pink-700',
    period: 'Feb – May 2023',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="relative py-28 px-6">
      <div className="blob absolute bottom-0 left-0 w-80 h-80 bg-violet-800/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono tracking-widest uppercase mb-3">What I've built</p>
          <h2 className="text-4xl font-bold text-white">Projects</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-glow bg-gray-900/80 border border-gray-800 rounded-2xl overflow-hidden flex flex-col"
            >
              <div className={`h-1.5 bg-gradient-to-r ${project.color}`} />
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-white font-semibold text-base leading-snug flex-1">{project.title}</h3>
                </div>
                <p className="text-purple-400 text-xs font-mono mb-3">{project.period}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-5 flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 bg-purple-900/40 text-purple-300 rounded-full border border-purple-800/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 text-sm">
                  <a
                    href={project.github}
                    className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors"
                  >
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                    </svg>
                    Code
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-purple-400 hover:text-purple-300 transition-colors"
                    >
                      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                      </svg>
                      Live
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
