import { TypeAnimation } from 'react-type-animation'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center px-6 overflow-hidden"
    >
      {/* Purple orb blobs */}
      <div className="blob absolute top-1/4 -left-32 w-80 h-80 bg-purple-700/30 rounded-full blur-3xl" />
      <div className="blob-delay absolute bottom-1/4 -right-20 w-64 h-64 bg-violet-600/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-12 items-center pt-20">
        {/* Left — text */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-2xl text-white mb-2">
              Hi There! <span className="inline-block animate-bounce">👋</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              I'M{' '}
              <span className="gradient-text">Kenza Ben Slimane</span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="text-2xl md:text-3xl font-semibold text-purple-400 mb-8 h-10"
          >
            <TypeAnimation
              sequence={[
                'Full Stack Developer', 2000,
                'AI Engineer', 2000,
                'DevOps Enthusiast', 2000,
                'Cloud & AWS Builder', 2000,
                'Final-year @ ESPRIT', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              cursor={true}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap gap-4"
          >
            <a
              href="#projects"
              className="px-7 py-3 bg-purple-600 text-white rounded-lg font-medium glow-btn"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-7 py-3 border border-purple-500 text-purple-300 rounded-lg font-medium hover:bg-purple-500/10 transition-colors"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex gap-5 mt-10"
          >
            {[
              {
                label: 'GitHub',
                href: 'https://github.com/kenzabenslimane',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.73.083-.73 1.205.085 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.418-1.305.762-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.605-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                  </svg>
                ),
              },
              {
                label: 'LinkedIn',
                href: 'https://linkedin.com/in/kenzabenslimane',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                ),
              },
              {
                label: 'Email',
                href: 'mailto:kenza.benslimane@esprit.tn',
                icon: (
                  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-none stroke-current" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                ),
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.label !== 'Email' ? '_blank' : undefined}
                rel="noreferrer"
                className="w-10 h-10 rounded-full border border-gray-700 flex items-center justify-center text-gray-400 hover:text-purple-400 hover:border-purple-500 transition-all hover:scale-110"
              >
                {social.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — illustration */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="hidden md:flex justify-center items-center"
        >
          <div className="float-anim relative">
            <div className="absolute inset-0 rounded-full bg-purple-600/20 blur-3xl scale-110" />
            <svg viewBox="0 0 400 400" className="w-80 h-80 relative z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="90" y="80" width="220" height="160" rx="12" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="3"/>
              <rect x="100" y="90" width="200" height="140" rx="6" fill="#0f0a2e"/>
              <rect x="100" y="90" width="200" height="140" rx="6" fill="url(#screenGlow)" opacity="0.6"/>
              <rect x="115" y="105" width="80" height="6" rx="3" fill="#a855f7"/>
              <rect x="115" y="118" width="120" height="5" rx="2.5" fill="#6366f1" opacity="0.7"/>
              <rect x="125" y="130" width="90" height="5" rx="2.5" fill="#8b5cf6" opacity="0.6"/>
              <rect x="125" y="142" width="60" height="5" rx="2.5" fill="#a855f7" opacity="0.5"/>
              <rect x="115" y="154" width="100" height="5" rx="2.5" fill="#6366f1" opacity="0.7"/>
              <rect x="125" y="166" width="70" height="5" rx="2.5" fill="#8b5cf6" opacity="0.6"/>
              <rect x="115" y="178" width="85" height="5" rx="2.5" fill="#a855f7" opacity="0.8"/>
              <rect x="125" y="190" width="55" height="5" rx="2.5" fill="#6366f1" opacity="0.5"/>
              <rect x="182" y="190" width="8" height="8" rx="1" fill="#a855f7" opacity="0.9"/>
              <rect x="185" y="240" width="30" height="30" rx="4" fill="#1e1b4b"/>
              <rect x="160" y="268" width="80" height="10" rx="5" fill="#1e1b4b" stroke="#7c3aed" strokeWidth="2"/>
              <ellipse cx="295" cy="290" rx="35" ry="50" fill="#4c1d95"/>
              <circle cx="295" cy="228" r="28" fill="#fbbf24"/>
              <ellipse cx="295" cy="208" rx="28" ry="12" fill="#1f2937"/>
              <circle cx="285" cy="228" r="4" fill="#1f2937"/>
              <circle cx="305" cy="228" r="4" fill="#1f2937"/>
              <circle cx="287" cy="226" r="1.5" fill="white"/>
              <circle cx="307" cy="226" r="1.5" fill="white"/>
              <path d="M285 238 Q295 246 305 238" stroke="#92400e" strokeWidth="2" fill="none" strokeLinecap="round"/>
              <rect x="240" y="270" width="20" height="60" rx="10" fill="#4c1d95" transform="rotate(-15 250 300)"/>
              <rect x="325" y="265" width="20" height="60" rx="10" fill="#4c1d95" transform="rotate(10 335 295)"/>
              <ellipse cx="248" cy="335" rx="14" ry="10" fill="#fbbf24"/>
              <ellipse cx="338" cy="330" rx="14" ry="10" fill="#fbbf24"/>
              <rect x="220" y="330" width="140" height="15" rx="6" fill="#312e81" stroke="#6d28d9" strokeWidth="2"/>
              {[230, 245, 260, 275, 290, 305, 320, 335].map((x, i) => (
                <rect key={i} x={x} y="333" width="10" height="6" rx="2" fill="#4c1d95"/>
              ))}
              <rect x="270" y="335" width="15" height="50" rx="7" fill="#6d28d9"/>
              <rect x="305" y="335" width="15" height="50" rx="7" fill="#6d28d9"/>
              <rect x="255" y="380" width="85" height="10" rx="5" fill="#4c1d95"/>
              <circle cx="60" cy="120" r="5" fill="#a855f7" opacity="0.7"/>
              <circle cx="350" cy="180" r="4" fill="#8b5cf6" opacity="0.6"/>
              <circle cx="70" cy="280" r="3" fill="#7c3aed" opacity="0.5"/>
              <circle cx="360" cy="310" r="6" fill="#a855f7" opacity="0.4"/>
              <circle cx="40" cy="200" r="2" fill="#c084fc" opacity="0.8"/>
              <text x="40" y="170" fill="#7c3aed" fontSize="20" opacity="0.6" fontFamily="monospace">{'</>'}</text>
              <text x="340" y="140" fill="#8b5cf6" fontSize="16" opacity="0.5" fontFamily="monospace">{'{ }'}</text>
              <defs>
                <radialGradient id="screenGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#7c3aed" stopOpacity="0"/>
                </radialGradient>
              </defs>
            </svg>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-gray-500 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-10 bg-gradient-to-b from-purple-500 to-transparent animate-pulse" />
      </motion.div>
    </section>
  )
}
