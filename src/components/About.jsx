import { motion } from 'framer-motion'

const skillGroups = [
  {
    label: 'Languages',
    icon: '💻',
    skills: ['Java', 'TypeScript', 'JavaScript', 'Python', 'PHP', 'C', 'C#'],
  },
  {
    label: 'Frameworks',
    icon: '⚛️',
    skills: ['Angular', 'React', 'Spring Boot', 'Node.js', 'FastAPI', 'Flask', 'Symfony'],
  },
  {
    label: 'Databases',
    icon: '🗄️',
    skills: ['MySQL', 'MongoDB', 'PostgreSQL'],
  },
  {
    label: 'Cloud & DevOps',
    icon: '☁️',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'ArgoCD', 'CI/CD'],
  },
  {
    label: 'AI & Tools',
    icon: '🤖',
    skills: ['LangChain', 'OpenAI', 'Prompt Engineering', 'Cognito', 'Vault'],
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const item = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1 },
}

export default function About() {
  return (
    <section id="about" className="relative py-28 px-6">
      <div className="blob absolute top-10 right-0 w-72 h-72 bg-purple-800/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono tracking-widest uppercase mb-3">Who am I</p>
          <h2 className="text-4xl font-bold text-white">About Me</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-start mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-gray-400 text-lg leading-relaxed mb-5">
              Final-year engineer at <span className="text-purple-400 font-medium">ESPRIT</span> specializing
              in web development and AI. Experienced in full-stack development, microservices architecture,
              AWS cloud deployments, and generative AI integration.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Passionate about technological innovation and building scalable solutions.
              Currently open to new opportunities — internships, freelance, or full-time.
            </p>

            {/* Stats */}
            <div className="flex gap-4 flex-wrap">
              {[
                { num: '3+', label: 'Internships' },
                { num: '5+', label: 'Academic Projects' },
                { num: '3', label: 'Certifications' },
              ].map((stat) => (
                <div key={stat.label} className="px-5 py-3 bg-purple-900/30 border border-purple-700/40 rounded-xl text-center min-w-[90px]">
                  <p className="text-2xl font-bold gradient-text">{stat.num}</p>
                  <p className="text-gray-500 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Languages */}
            <div className="mt-8">
              <p className="text-gray-500 text-sm uppercase tracking-widest mb-3">Languages</p>
              <div className="flex gap-3 flex-wrap">
                {[
                  { lang: '🇸🇦 Arabic', level: 'Native' },
                  { lang: '🇫🇷 French', level: 'B2' },
                  { lang: '🇬🇧 English', level: 'B2' },
                ].map((l) => (
                  <span key={l.lang} className="px-3 py-1.5 bg-gray-900 border border-gray-700 rounded-lg text-sm text-gray-300">
                    {l.lang} <span className="text-purple-400 text-xs ml-1">{l.level}</span>
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="space-y-6"
          >
            {skillGroups.map((group) => (
              <div key={group.label}>
                <p className="text-gray-500 text-xs uppercase tracking-widest mb-3 flex items-center gap-2">
                  <span>{group.icon}</span> {group.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <motion.span
                      key={skill}
                      variants={item}
                      className="skill-badge px-3 py-1.5 bg-gray-900/80 text-gray-300 rounded-lg text-sm border border-gray-700 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
