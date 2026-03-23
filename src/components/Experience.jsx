import { motion } from 'framer-motion'

const experiences = [
  {
    role: 'Full Stack - AI Engineer Internship',
    company: 'Chosa',
    location: 'Tunis',
    period: 'June – September 2025',
    project: 'Carrière – Intelligent Recruitment Platform',
    description:
      'AI-powered recruitment platform automating interviews and analyzing candidate skills.',
    highlights: [
      'Dynamic Angular frontend + Python Chalice microservices with AWS Cognito',
      'LangChain/OpenAI integration for semantic response analysis',
      'Automated interview report generation',
      'AWS Lambda/API Gateway deployment with Terraform & K8s',
      'GitLab CI/CD pipelines — Team of 5 (Kanban)',
    ],
    tags: ['Angular', 'Python Chalice', 'LangChain', 'OpenAI', 'AWS', 'Terraform', 'K8s'],
    type: 'internship',
  },
  {
    role: 'DevOps Engineer',
    company: 'Chosa',
    location: 'Tunis',
    period: 'September 2025',
    project: 'Script-Server – Deployment & Containerization',
    description:
      'Deployed a web interface for script execution with full containerization and GitOps pipeline.',
    highlights: [
      'Custom Docker image + Docker Hub publishing',
      'Kubernetes deployment via Minikube',
      'Terraform infrastructure as code',
      'ArgoCD for GitOps & automatic synchronization',
      'K8s services, ingress & persistent volumes',
    ],
    tags: ['Docker', 'Kubernetes', 'Terraform', 'ArgoCD', 'GitLab CI/CD'],
    type: 'devops',
  },
  {
    role: 'Corporate Immersion Internship',
    company: 'Allence',
    location: 'Tunis',
    period: 'July – August 2024',
    project: 'Portago – HR, Accounting & Financial Management Platform',
    description:
      'Web application for centralized HR, finance and career management.',
    highlights: [
      'Backend migration Node.js → Python Chalice (AWS Lambda)',
      'Angular component development for management modules',
      'MongoDB REST API refactoring with endpoint optimization',
      'Serverless AWS architecture (Lambda, API Gateway, Cognito, S3)',
    ],
    tags: ['Angular', 'Node.js', 'Python Chalice', 'MongoDB', 'AWS', 'Postman'],
    type: 'internship',
  },
  {
    role: "Bachelor's Final Internship",
    company: 'Ijeni',
    location: 'Tunis',
    period: 'February – May 2023',
    project: 'Advertising Campaign Management Web Application',
    description:
      'Centralized marketing platform with planning, budgeting and real-time KPI reporting.',
    highlights: [
      'Responsive Angular frontend with interactive dashboards',
      'Spring Boot RESTful backend for campaign/budget/media management',
      'MongoDB for marketing data flexibility',
      'Real-time KPI tracking & analytical reports',
    ],
    tags: ['Angular', 'Spring Boot', 'MongoDB'],
    type: 'internship',
  },
]

const typeColor = {
  internship: 'from-purple-600 to-violet-700',
  devops: 'from-indigo-600 to-blue-700',
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 px-6">
      <div className="blob absolute top-0 left-0 w-80 h-80 bg-violet-800/15 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono tracking-widest uppercase mb-3">Where I've worked</p>
          <h2 className="text-4xl font-bold text-white">Experience</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-600 via-purple-600/50 to-transparent -translate-x-1/2" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot on timeline */}
                <div className="absolute left-6 md:left-1/2 top-6 w-4 h-4 rounded-full bg-purple-500 border-4 border-[#080818] -translate-x-1/2 z-10 shadow-[0_0_12px_rgba(168,85,247,0.8)]" />

                {/* Date side */}
                <div className={`hidden md:flex w-1/2 ${i % 2 === 0 ? 'justify-end pr-10' : 'justify-start pl-10'} items-start pt-4`}>
                  <span className="text-purple-400 text-sm font-mono">{exp.period}</span>
                </div>

                {/* Card */}
                <div className={`w-full md:w-1/2 ${i % 2 === 0 ? 'md:pl-10' : 'md:pr-10'} pl-12 md:pl-10`}>
                  <div className="card-glow bg-gray-900/80 border border-gray-800 rounded-2xl overflow-hidden">
                    <div className={`h-1 bg-gradient-to-r ${typeColor[exp.type] || typeColor.internship}`} />
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-1">
                        <h3 className="text-white font-semibold text-base">{exp.role}</h3>
                      </div>
                      <p className="text-purple-400 text-sm font-medium mb-1">
                        {exp.company} · {exp.location}
                      </p>
                      <p className="text-gray-500 text-xs mb-3 md:hidden">{exp.period}</p>
                      <p className="text-purple-300 text-sm font-medium mb-3">{exp.project}</p>
                      <p className="text-gray-400 text-sm mb-4">{exp.description}</p>
                      <ul className="space-y-1.5 mb-4">
                        {exp.highlights.map((h, j) => (
                          <li key={j} className="text-gray-500 text-xs flex gap-2">
                            <span className="text-purple-500 mt-0.5">▸</span>
                            {h}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-1.5">
                        {exp.tags.map((tag) => (
                          <span key={tag} className="text-xs px-2.5 py-1 bg-purple-900/30 text-purple-300 rounded-full border border-purple-800/40">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
