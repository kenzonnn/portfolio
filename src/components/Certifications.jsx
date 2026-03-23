import { motion } from 'framer-motion'

const certs = [
  {
    title: 'Certified Hashgraph Developer',
    issuer: 'Hedera',
    year: '2025',
    icon: '🔗',
    color: 'from-purple-600 to-violet-700',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'AWS Academy',
    year: '2025',
    icon: '☁️',
    color: 'from-orange-500 to-amber-600',
  },
  {
    title: 'Graphic Design',
    issuer: 'FormaLab',
    year: '2022',
    icon: '🎨',
    color: 'from-pink-600 to-rose-600',
  },
]

const education = [
  {
    degree: "Engineer's Degree in Computer Science",
    school: 'ESPRIT – Private Higher School of Engineering and Technology',
    period: '2023 – Present',
    icon: '🎓',
  },
  {
    degree: "Bachelor's Degree in Computer Science",
    school: 'ISAMM – Higher Institute of Multimedia Arts of Manouba',
    period: '2020 – 2023',
    icon: '📚',
  },
  {
    degree: 'Baccalaureate in Experimental Sciences',
    school: 'Ahmed Amine High School',
    period: '2016 – 2020',
    icon: '🏫',
  },
]

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-28 px-6">
      <div className="blob absolute top-10 right-10 w-72 h-72 bg-purple-700/15 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-purple-400 text-sm font-mono tracking-widest uppercase mb-3">Credentials</p>
          <h2 className="text-4xl font-bold text-white">Certifications & Education</h2>
          <div className="mt-4 w-16 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Certifications */}
          <div>
            <p className="text-gray-500 text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
              <span>🏆</span> Certifications
            </p>
            <div className="space-y-4">
              {certs.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="card-glow bg-gray-900/80 border border-gray-800 rounded-2xl overflow-hidden flex items-center gap-4 p-5"
                >
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl flex-shrink-0`}>
                    {cert.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm">{cert.title}</h3>
                    <p className="text-purple-400 text-xs mt-0.5">{cert.issuer}</p>
                    <p className="text-gray-600 text-xs mt-0.5">{cert.year}</p>
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs px-2.5 py-1 bg-green-900/30 text-green-400 rounded-full border border-green-800/40">
                      ✓ Verified
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <p className="text-gray-500 text-sm uppercase tracking-widest mb-6 flex items-center gap-2">
              <span>📖</span> Education
            </p>
            <div className="space-y-4">
              {education.map((edu, i) => (
                <motion.div
                  key={edu.degree}
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="card-glow bg-gray-900/80 border border-gray-800 rounded-2xl p-5 flex gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-900/50 border border-purple-700/40 flex items-center justify-center text-xl flex-shrink-0">
                    {edu.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-medium text-sm leading-snug">{edu.degree}</h3>
                    <p className="text-gray-400 text-xs mt-1">{edu.school}</p>
                    <p className="text-purple-400 text-xs mt-1 font-mono">{edu.period}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
