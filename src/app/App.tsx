import { useState, useEffect, useMemo, memo, useRef } from 'react'
import { motion, useScroll, useTransform, useSpring } from 'motion/react'
import { Github, Linkedin, Mail, ExternalLink, Code2, Moon, Sun, ChevronDown, MessageCircle, Menu, X } from 'lucide-react'
import profileImg from '../imports/1766010566518.jpeg'
import project1 from '../imports/Screenshot_2025-06-04_035450.png'
import project2 from '../imports/Screenshot_2025-06-04_035549.png'
import project3 from '../imports/Screenshot_2025-06-04_035821.png'
import project4 from '../imports/Screenshot_2025-10-15_233822.png'
import project5 from '../imports/Screenshot_2026-03-04_231313.png'
import project6 from '../imports/Screenshot_2025-06-04_035751.png'
import backgroundMusic from '../imports/kYwpyIjiwXE.mp3'
import { Scene3D } from './components/Scene3D'

/* ─── Typewriter hook ─── */
function useTypewriter(words: string[], speed = 80, delSpeed = 45, pause = 2200) {
  const [text, setText] = useState('')
  const [wi, setWi] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) {
      const t = setTimeout(() => { setPaused(false); setDeleting(true) }, pause)
      return () => clearTimeout(t)
    }
    const word = words[wi]
    const t = setTimeout(() => {
      if (!deleting) {
        const next = word.slice(0, text.length + 1)
        setText(next)
        if (next === word) setPaused(true)
      } else {
        const next = word.slice(0, text.length - 1)
        setText(next)
        if (next === '') { setDeleting(false); setWi(p => (p + 1) % words.length) }
      }
    }, deleting ? delSpeed : speed)
    return () => clearTimeout(t)
  }, [text, deleting, paused, wi, words, speed, delSpeed, pause])

  return text
}

/* ─── App ─── */
export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const { scrollYProgress } = useScroll()
  const progressWidth = useSpring(scrollYProgress, { stiffness: 100, damping: 28 })

  useEffect(() => {
    const saved = localStorage.getItem('theme') as 'dark' | 'light' | null
    if (saved) setTheme(saved)

    const audio = new Audio(backgroundMusic)
    audio.loop = true; audio.volume = 0.3
    const play = () => audio.play().catch(() => {})
    play()
    document.addEventListener('click', play, { once: true })
    return () => { audio.pause(); document.removeEventListener('click', play) }
  }, [])

  useEffect(() => {
    const onScroll = () => {
      const sections = ['home', 'about', 'skills', 'projects', 'contact']
      const cur = sections.find(s => {
        const el = document.getElementById(s)
        if (el) { const r = el.getBoundingClientRect(); return r.top <= 130 && r.bottom >= 130 }
        return false
      })
      if (cur) setActiveSection(cur)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next); localStorage.setItem('theme', next)
  }

  const isDark = theme === 'dark'

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${isDark ? 'bg-black text-white' : 'bg-slate-50 text-black'}`}>
      {/* Scroll progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left"
        style={{ scaleX: progressWidth, background: 'linear-gradient(90deg, #00f5ff, #bf00ff)' }}
      />

      <Scene3D isDark={isDark} />

      <Navigation activeSection={activeSection} scrollTo={scrollTo} isDark={isDark} toggleTheme={toggleTheme} />

      <div id="home"><Home isDark={isDark} scrollTo={scrollTo} /></div>
      <div id="about"><About isDark={isDark} /></div>
      <div id="skills"><Skills isDark={isDark} /></div>
      <div id="projects"><Projects isDark={isDark} /></div>
      <div id="contact"><Contact isDark={isDark} /></div>
    </div>
  )
}

/* ─── Navigation ─── */
const Navigation = memo(function Navigation({
  activeSection, scrollTo, isDark, toggleTheme,
}: {
  activeSection: string; scrollTo: (id: string) => void; isDark: boolean; toggleTheme: () => void
}) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollY } = useScroll()
  const bg = useTransform(
    scrollY, [0, 80],
    isDark ? ['rgba(0,0,0,0)', 'rgba(0,0,0,0.88)'] : ['rgba(248,250,252,0)', 'rgba(248,250,252,0.88)']
  )
  const sections = ['Home', 'About', 'Skills', 'Projects', 'Contact']

  return (
    <>
      <motion.nav
        style={{ backgroundColor: bg }}
        className="fixed top-[2px] left-0 right-0 z-50 backdrop-blur-xl"
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }}
            whileHover={{ scale: 1.05 }}
            onClick={() => scrollTo('home')}
            className="flex items-center gap-2.5 cursor-pointer select-none"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 rounded-lg flex items-center justify-center shadow-lg"
              style={{ background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', boxShadow: '0 0 18px rgba(0,245,255,0.4)' }}
            >
              <Code2 className="w-4 h-4 text-black" />
            </motion.div>
            <span
              className="font-bold tracking-widest font-[Aclonica] text-lg"
              style={{ background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
            >
              Portfolio
            </span>
          </motion.div>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-3">
            <div className={`flex items-center gap-0.5 rounded-full p-1 border ${isDark ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
              {sections.map((s, i) => (
                <motion.button
                  key={s}
                  onClick={() => scrollTo(s.toLowerCase())}
                  initial={{ opacity: 0, y: -15 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="relative px-5 py-2 rounded-full text-sm"
                >
                  {activeSection === s.toLowerCase() && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full"
                      style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.18), rgba(191,0,255,0.18))', border: '1px solid rgba(0,245,255,0.35)' }}
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}
                  <span
                    className="relative z-10 font-[Acme] font-semibold transition-colors"
                    style={activeSection === s.toLowerCase()
                      ? { background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                      : { color: isDark ? 'rgba(255,255,255,0.65)' : 'rgba(0,0,0,0.65)' }
                    }
                  >
                    {s}
                  </span>
                </motion.button>
              ))}
            </div>

            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.15, rotate: 20 }} whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-full border transition-colors ${isDark ? 'border-white/15 hover:border-white/35' : 'border-black/15 hover:border-black/35'}`}
            >
              {isDark ? <Sun className="w-5 h-5 text-white" /> : <Moon className="w-5 h-5 text-black" />}
            </motion.button>
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-2">
            <button onClick={toggleTheme} className="p-2">
              {isDark ? <Sun className="w-5 h-5 text-white" /> : <Moon className="w-5 h-5 text-black" />}
            </button>
            <button onClick={() => setMobileOpen(o => !o)} className="p-2">
              {mobileOpen
                ? <X className={`w-6 h-6 ${isDark ? 'text-white' : 'text-black'}`} />
                : <Menu className={`w-6 h-6 ${isDark ? 'text-white' : 'text-black'}`} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
            className={`md:hidden border-t px-6 py-4 space-y-1 ${isDark ? 'border-white/10 bg-black/95' : 'border-black/10 bg-white/95'}`}
          >
            {sections.map(s => (
              <button
                key={s}
                onClick={() => { scrollTo(s.toLowerCase()); setMobileOpen(false) }}
                className={`w-full text-left py-3 px-4 rounded-xl font-[Acme] transition-colors ${
                  activeSection === s.toLowerCase()
                    ? 'text-transparent bg-clip-text'
                    : (isDark ? 'text-white/70' : 'text-black/70')
                }`}
                style={activeSection === s.toLowerCase()
                  ? { background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                  : {}}
              >
                {s}
              </button>
            ))}
          </motion.div>
        )}
      </motion.nav>
    </>
  )
})

/* ─── Home ─── */
function Home({ isDark, scrollTo }: { isDark: boolean; scrollTo: (id: string) => void }) {
  const [showWelcome, setShowWelcome] = useState(true)
  const typedText = useTypewriter(['Front-End Developer', 'React Developer', 'UI/UX Enthusiast', 'Web Designer'])

  useEffect(() => {
    const t = setTimeout(() => setShowWelcome(false), 3000)
    return () => clearTimeout(t)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: isDark
            ? 'linear-gradient(rgba(0,245,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.04) 1px, transparent 1px)'
            : 'linear-gradient(rgba(0,0,150,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,150,0.04) 1px, transparent 1px)',
          backgroundSize: '65px 65px',
        }}
      />

      {/* Welcome splash */}
      {showWelcome && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 flex items-center justify-center z-50"
          style={{ background: isDark ? '#000' : '#f8fafc' }}
        >
          <motion.div
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center px-6"
          >
            <motion.h1
              className="text-4xl sm:text-6xl md:text-7xl font-bold font-[Aclonica]"
              style={{
                background: 'linear-gradient(135deg, #00f5ff 0%, #ffffff 40%, #bf00ff 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 35px rgba(0,245,255,0.5))',
              }}
              animate={{ filter: ['drop-shadow(0 0 20px rgba(0,245,255,0.4))', 'drop-shadow(0 0 50px rgba(191,0,255,0.6))', 'drop-shadow(0 0 20px rgba(0,245,255,0.4))'] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              Welcome to my portfolio
            </motion.h1>
          </motion.div>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: showWelcome ? 0 : 1 }}
        transition={{ duration: 0.9, delay: 0.2 }}
        className="container mx-auto max-w-6xl relative z-10"
      >
        <div className="grid md:grid-cols-2 gap-10 lg:gap-20 items-center">
          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: showWelcome ? 0 : 1, x: showWelcome ? -60 : 0 }}
            transition={{ duration: 0.7, delay: 3.2 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: showWelcome ? 0 : 1, y: 0 }}
              transition={{ delay: 3.25 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="h-px w-10" style={{ background: 'linear-gradient(90deg, #00f5ff, #bf00ff)' }} />
              <span className={`text-xs tracking-[0.25em] uppercase font-[Aclonica] ${isDark ? 'text-white/50' : 'text-black/50'}`}>
                Portfolio 2026
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }} animate={{ opacity: showWelcome ? 0 : 1, y: 0 }}
              transition={{ delay: 3.32 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 leading-tight font-[42dot_Sans]"
              style={{
                background: isDark
                  ? 'linear-gradient(135deg, #ffffff 0%, #ccefff 60%, #00f5ff 100%)'
                  : 'linear-gradient(135deg, #000000 0%, #001a44 60%, #0044cc 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
              }}
            >
              Ahmed<br />Mohamed
            </motion.h1>

            {/* Typewriter */}
            <motion.div
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: showWelcome ? 0 : 1, y: 0 }}
              transition={{ delay: 3.42 }}
              className="flex items-center gap-2 mb-9 h-10"
            >
              <span
                className="text-xl sm:text-2xl font-[Aclonica]"
                style={{ background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
              >
                {typedText}
              </span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 0.75, repeat: Infinity }}
                className="inline-block w-0.5 h-7 rounded-full"
                style={{ background: 'linear-gradient(to bottom, #00f5ff, #bf00ff)' }}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }} animate={{ opacity: showWelcome ? 0 : 1, y: 0 }}
              transition={{ delay: 3.52 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.button
                onClick={() => scrollTo('contact')}
                whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
                className="relative px-8 py-4 rounded-xl font-[Acme] font-semibold overflow-hidden group text-black"
                style={{ background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', boxShadow: '0 0 30px rgba(0,245,255,0.35)' }}
              >
                <span className="relative z-10">Get in Touch</span>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: 'linear-gradient(135deg, #bf00ff, #00f5ff)' }}
                />
              </motion.button>

              <motion.button
                onClick={() => scrollTo('projects')}
                whileHover={{ scale: 1.06, borderColor: 'rgba(0,245,255,0.55)' }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-xl font-[Acme] font-medium border-2 transition-all ${
                  isDark ? 'border-white/20 text-white hover:bg-white/5' : 'border-black/20 text-black hover:bg-black/5'
                }`}
              >
                View Work
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Profile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.55 }}
            animate={{ opacity: showWelcome ? 0 : 1, scale: showWelcome ? 0.55 : 1 }}
            transition={{ duration: 0.85, delay: 3.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center"
          >
            <ProfileImage3D isDark={isDark} />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: showWelcome ? 0 : 0.6 }}
          transition={{ delay: 4.2 }}
          className="flex flex-col items-center gap-1.5 mt-16 cursor-pointer"
          onClick={() => scrollTo('about')}
        >
          <span className={`text-[10px] tracking-[0.3em] uppercase font-[Acme] ${isDark ? 'text-white/40' : 'text-black/40'}`}>Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ChevronDown className={`w-5 h-5 ${isDark ? 'text-white/40' : 'text-black/40'}`} />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

/* ─── Profile Image 3D ─── */
function ProfileImage3D({ isDark }: { isDark: boolean }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)

  const particleData = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      angle: (i / 8) * Math.PI * 2,
      radius: 158 + (i % 3) * 16,
      color: i % 2 === 0 ? '#00f5ff' : '#bf00ff',
      glow: i % 2 === 0 ? '#00f5ff' : '#bf00ff',
      size: i % 3 === 0 ? 8 : i % 3 === 1 ? 6 : 4.5,
      duration: 7 + i * 0.9,
    })), [])

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return
    const r = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - r.left - r.width / 2) / (r.width / 2)
    const y = -(e.clientY - r.top - r.height / 2) / (r.height / 2)
    setTilt({ x: y * 20, y: x * 20 })
  }

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      className="relative flex items-center justify-center"
      style={{ width: 360, height: 360, perspective: 1000 }}
    >
      {/* Ambient glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ opacity: [0.4, 0.75, 0.4], scale: [0.88, 1.12, 0.88] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(circle, rgba(0,245,255,0.38) 0%, rgba(191,0,255,0.28) 45%, transparent 70%)',
          filter: 'blur(22px)',
        }}
      />

      {/* Orbital rings */}
      <div className="absolute inset-0" style={{ transformStyle: 'preserve-3d' }}>
        <div className="ring-1" />
        <div className="ring-2" />
        <div className="ring-3" />
      </div>

      {/* Profile image */}
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 280, damping: 24 }}
        className="relative z-10"
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      >
        <div
          className="w-56 h-56 sm:w-64 sm:h-64 rounded-full overflow-hidden"
          style={{
            border: '2px solid rgba(0,245,255,0.45)',
            boxShadow: '0 0 45px rgba(0,245,255,0.32), 0 0 90px rgba(191,0,255,0.18), inset 0 0 30px rgba(0,0,0,0.35)',
          }}
        >
          <img src={profileImg} alt="Ahmed Mohamed" className="w-full h-full object-cover" />
        </div>
        {/* Holographic sheen */}
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.18) 0%, transparent 50%, rgba(191,0,255,0.18) 100%)' }}
        />
      </motion.div>

      {/* Orbiting particles */}
      {particleData.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{
            width: p.size, height: p.size,
            top: '50%', left: '50%',
            marginTop: -p.size / 2, marginLeft: -p.size / 2,
            background: p.color,
            boxShadow: `0 0 ${p.size * 2}px ${p.glow}`,
          }}
          animate={{
            x: Array.from({ length: 5 }, (_, k) => Math.cos(p.angle + (k / 4) * Math.PI * 2) * p.radius),
            y: Array.from({ length: 5 }, (_, k) => Math.sin(p.angle + (k / 4) * Math.PI * 2) * p.radius),
            opacity: [0.6, 1, 0.6, 1, 0.6],
            scale: [1, 1.5, 1, 1.5, 1],
          }}
          transition={{ duration: p.duration, repeat: Infinity, ease: 'linear', delay: (i / 8) * p.duration }}
        />
      ))}
    </div>
  )
}

/* ─── Section Header ─── */
function SectionHeader({ title, subtitle, isDark }: { title: string; subtitle?: string; isDark: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 45 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }} transition={{ duration: 0.75 }}
      className="text-center mb-16"
    >
      <h2
        className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 font-[Aclonica]"
        style={{
          background: isDark
            ? 'linear-gradient(135deg, #ffffff 0%, #80f7ff 40%, #bf00ff 100%)'
            : 'linear-gradient(135deg, #000000 0%, #0044cc 50%, #6600cc 100%)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
        }}
      >
        {title}
      </h2>
      <div className="flex items-center justify-center gap-4 mb-4">
        <div className="h-px w-16 opacity-55" style={{ background: 'linear-gradient(90deg, transparent, #00f5ff)' }} />
        <motion.div
          className="w-2 h-2 rounded-full"
          animate={{ scale: [1, 1.5, 1], boxShadow: ['0 0 6px #00f5ff', '0 0 18px #bf00ff', '0 0 6px #00f5ff'] }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ background: 'linear-gradient(135deg, #00f5ff, #bf00ff)' }}
        />
        <div className="h-px w-16 opacity-55" style={{ background: 'linear-gradient(90deg, #bf00ff, transparent)' }} />
      </div>
      {subtitle && (
        <p className={`font-[Aclonica] ${isDark ? 'text-white/45' : 'text-black/45'}`}>{subtitle}</p>
      )}
    </motion.div>
  )
}

/* ─── Holographic Card ─── */
function HolographicCard({
  children, isDark, className = '',
}: { children: React.ReactNode; isDark: boolean; className?: string }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [mp, setMp] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    setTilt({ x: -(y - 0.5) * 16, y: (x - 0.5) * 16 })
    setMp({ x: x * 100, y: y * 100 })
  }

  return (
    <div style={{ perspective: '1200px' }}>
      <motion.div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className={`relative rounded-2xl border overflow-hidden ${className}`}
        style={{
          transformStyle: 'preserve-3d', willChange: 'transform',
          background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.025)',
          borderColor: hovered ? 'rgba(0,245,255,0.3)' : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'),
          boxShadow: hovered
            ? '0 20px 60px rgba(0,245,255,0.12), 0 0 35px rgba(191,0,255,0.1)'
            : '0 4px 24px rgba(0,0,0,0.12)',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle at ${mp.x}% ${mp.y}%, rgba(0,245,255,0.11) 0%, rgba(191,0,255,0.08) 40%, transparent 70%)`,
          }}
        />
        <div className="relative z-10">{children}</div>
      </motion.div>
    </div>
  )
}

/* ─── About ─── */
function About({ isDark }: { isDark: boolean }) {
  const stats = [
    { label: 'Projects Done', value: '6+' },
    { label: 'Technologies', value: '10+' },
    { label: 'Commits', value: '200+' },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="container mx-auto max-w-4xl">
        <SectionHeader title="About Me" isDark={isDark} />

        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }} transition={{ duration: 0.7, delay: 0.1 }}
        >
          <HolographicCard isDark={isDark} className="p-8 md:p-12 mb-6">
            <div className={`space-y-5 leading-relaxed ${isDark ? 'text-white/78' : 'text-black/78'}`}>
              <p className="font-[Aclonica] text-base md:text-lg">
                I'm Ahmed Mohamed, a passionate Front-End Developer who loves building modern,
                user-friendly web interfaces. I enjoy creating clean and responsive designs that
                combine simplicity with functionality, using technologies like HTML, CSS, JavaScript,
                and React.
              </p>
              <p className="font-[Aclonica] text-base md:text-lg">
                I'm always eager to learn new tools and improve my skills through hands-on projects
                and continuous practice. My goal is to be part of a creative team that builds meaningful
                digital experiences and delivers real value to users.
              </p>
            </div>
          </HolographicCard>

          <div className="grid grid-cols-3 gap-4">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }} transition={{ delay: 0.2 + i * 0.1 }}
              >
                <HolographicCard isDark={isDark} className="p-5 md:p-7 text-center">
                  <div
                    className="text-3xl md:text-4xl font-bold mb-1.5 font-[Aclonica]"
                    style={{ background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                  >
                    {s.value}
                  </div>
                  <div className={`text-xs md:text-sm font-[Acme] ${isDark ? 'text-white/50' : 'text-black/50'}`}>{s.label}</div>
                </HolographicCard>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Skills ─── */
function Skills({ isDark }: { isDark: boolean }) {
  const skills = [
    { name: 'HTML / CSS', level: 95 },
    { name: 'JavaScript', level: 88 },
    { name: 'React', level: 85 },
    { name: 'TypeScript', level: 74 },
    { name: 'Tailwind CSS', level: 88 },
    { name: 'Next.js', level: 70 },
    { name: 'Git & GitHub', level: 82 },
    { name: 'Figma', level: 75 },
    { name: 'REST APIs', level: 78 },
    { name: 'Docker', level: 58 },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="container mx-auto max-w-5xl">
        <SectionHeader title="Skills" subtitle="Technologies and tools I work with" isDark={isDark} />

        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }} transition={{ duration: 0.7 }}
        >
          <HolographicCard isDark={isDark} className="p-8 md:p-12">
            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-6">
              {skills.map((skill, i) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: false }} transition={{ delay: i * 0.055 }}
                  className="space-y-2"
                >
                  <div className="flex justify-between items-center">
                    <span className={`font-[Acme] font-semibold text-sm md:text-base ${isDark ? 'text-white' : 'text-black'}`}>
                      {skill.name}
                    </span>
                    <span
                      className="text-xs font-[Acme] font-bold"
                      style={{ background: 'linear-gradient(135deg, #00f5ff, #bf00ff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                    >
                      {skill.level}%
                    </span>
                  </div>
                  <div className={`h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-black/10'}`}>
                    <motion.div
                      initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: false }} transition={{ duration: 1.1, delay: i * 0.055, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{ background: 'linear-gradient(90deg, #00f5ff, #bf00ff)', boxShadow: '0 0 8px rgba(0,245,255,0.5)' }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </HolographicCard>
        </motion.div>
      </div>
    </section>
  )
}

/* ─── Projects ─── */
function Projects({ isDark }: { isDark: boolean }) {
  const projects = [
    {
      title: 'DevFolio',
      description: 'A modern portfolio website with clean design and smooth animations',
      image: project1, tech: ['React', 'TypeScript', 'Tailwind'],
      link: 'https://ahmedeltawel123.github.io/DevFolio/',
    },
    {
      title: 'Mealify',
      description: 'Food ordering platform with intuitive and beautiful UI',
      image: project2, tech: ['Next.js', 'React', 'CSS'],
      link: 'https://ahmedeltawel123.github.io/Mealify./',
    },
    {
      title: 'Weather App',
      description: 'Real-time weather app with location-based forecasts',
      image: project3, tech: ['React', 'REST API', 'JS'],
      link: 'https://ahmedeltawel123.github.io/weather/',
    },
    {
      title: 'E-commerce Store',
      description: 'Full-featured online store with cart functionality',
      image: project4, tech: ['React', 'Tailwind', 'JS'],
      link: 'https://fakhereldin.com/ar/',
    },
    {
      title: 'Developer Portfolio',
      description: 'Professional portfolio with stunning mountain background',
      image: project5, tech: ['HTML', 'CSS', 'JavaScript'],
      link: 'https://ahmedeltawel123.github.io/DANIELS/',
    },
    {
      title: 'Smart Login System',
      description: 'Secure auth system with modern and clean UI design',
      image: project6, tech: ['React', 'Node.js', 'Auth'],
      link: 'https://ahmedeltawel123.github.io/login/index.html',
    },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="container mx-auto max-w-6xl">
        <SectionHeader title="Projects" subtitle="Things I've built" isDark={isDark} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={i} project={p} index={i} isDark={isDark} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, isDark }: { project: any; index: number; isDark: boolean }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [mp, setMp] = useState({ x: 50, y: 50 })
  const [hovered, setHovered] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    setTilt({ x: -(y - 0.5) * 26, y: (x - 0.5) * 26 })
    setMp({ x: x * 100, y: y * 100 })
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 55 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false }} transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false) }}
      className="group"
      style={{ perspective: 1000 }}
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 290, damping: 24 }}
        className="relative rounded-2xl overflow-hidden border"
        style={{
          transformStyle: 'preserve-3d', willChange: 'transform',
          background: isDark ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.025)',
          borderColor: hovered ? 'rgba(0,245,255,0.35)' : (isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'),
          boxShadow: hovered
            ? '0 30px 70px rgba(0,245,255,0.15), 0 0 50px rgba(191,0,255,0.1)'
            : '0 4px 24px rgba(0,0,0,0.15)',
          transition: 'border-color 0.3s, box-shadow 0.3s',
        }}
      >
        {/* Holographic shimmer */}
        <div
          className="absolute inset-0 z-10 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(circle at ${mp.x}% ${mp.y}%, rgba(0,245,255,0.13) 0%, rgba(191,0,255,0.09) 40%, transparent 70%)`,
          }}
        />

        {/* Image */}
        <div className="relative overflow-hidden h-44 md:h-48" style={{ transform: 'translateZ(20px)' }}>
          <motion.img
            src={project.image} alt={project.title} loading="lazy"
            className="w-full h-full object-cover"
            animate={{ scale: hovered ? 1.08 : 1 }}
            transition={{ duration: 0.45 }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

          {/* View Live hover button */}
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.a
              href={project.link} target="_blank" rel="noopener noreferrer"
              whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.94 }}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl font-[Acme] font-semibold text-black text-sm backdrop-blur-sm"
              style={{
                background: 'linear-gradient(135deg, #00f5ff, #bf00ff)',
                boxShadow: '0 0 25px rgba(0,245,255,0.5)',
              }}
            >
              View Live <ExternalLink className="w-3.5 h-3.5" />
            </motion.a>
          </motion.div>
        </div>

        {/* Content */}
        <div className="p-5" style={{ transform: 'translateZ(32px)' }}>
          <h3 className={`text-lg font-bold mb-1.5 font-[Aclonica] ${isDark ? 'text-white' : 'text-black'}`}>
            {project.title}
          </h3>
          <p className={`text-sm mb-4 leading-relaxed font-[Alexandria] ${isDark ? 'text-white/55' : 'text-black/55'}`}>
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((t: string, i: number) => (
              <span
                key={i}
                className="px-3 py-1 rounded-lg text-xs font-[Acme]"
                style={{
                  background: 'linear-gradient(135deg, rgba(0,245,255,0.08), rgba(191,0,255,0.08))',
                  border: '1px solid rgba(0,245,255,0.2)',
                  color: isDark ? 'rgba(255,255,255,0.8)' : 'rgba(0,0,0,0.8)',
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/* ─── Contact ─── */
function Contact({ isDark }: { isDark: boolean }) {
  const socials = [
    { icon: <Github className="w-6 h-6" />, href: 'https://github.com/ahmedeltawel123', label: 'GitHub' },
    { icon: <Linkedin className="w-6 h-6" />, href: 'https://www.linkedin.com/in/ahmed-eltweel', label: 'LinkedIn' },
    { icon: <Mail className="w-6 h-6" />, href: 'mailto:engahmedeltweel@gmail.com', label: 'Email' },
  ]

  return (
    <section className="min-h-screen flex items-center justify-center px-6 py-24">
      <div className="container mx-auto max-w-2xl text-center">
        <SectionHeader
          title="Get in Touch"
          subtitle="Feel free to reach out for collaborations or just a friendly hello"
          isDark={isDark}
        />

        <motion.div
          className="flex justify-center gap-5 mb-12"
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }} transition={{ delay: 0.3 }}
        >
          {socials.map(({ icon, href, label }) => (
            <motion.a
              key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
              whileHover={{ scale: 1.18, y: -7 }} whileTap={{ scale: 0.9 }}
              className="w-14 h-14 flex items-center justify-center rounded-xl border-2 transition-all relative overflow-hidden group"
              style={{ borderColor: 'rgba(0,245,255,0.3)' }}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: 'linear-gradient(135deg, rgba(0,245,255,0.18), rgba(191,0,255,0.18))' }}
              />
              <div
                className={`relative z-10 transition-colors ${isDark ? 'text-white' : 'text-black'}`}
                style={{ filter: 'drop-shadow(0 0 8px rgba(0,245,255,0.4))' }}
              >
                {icon}
              </div>
            </motion.a>
          ))}
        </motion.div>

        <motion.a
          href="https://wa.me/201067166320"
          target="_blank" rel="noopener noreferrer"
          whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }} transition={{ delay: 0.5 }}
          className="inline-flex items-center gap-3 px-10 py-5 rounded-xl font-[Acme] font-semibold text-black text-lg"
          style={{
            background: 'linear-gradient(135deg, #00f5ff, #bf00ff)',
            boxShadow: '0 0 45px rgba(0,245,255,0.4), 0 0 90px rgba(191,0,255,0.2)',
          }}
        >
          <MessageCircle className="w-5 h-5" />
          Send Message
        </motion.a>
      </div>
    </section>
  )
}
