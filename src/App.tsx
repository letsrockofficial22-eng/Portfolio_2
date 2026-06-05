import { AnimatePresence, motion, useMotionValue, useSpring, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Github, Instagram, MoveUpRight } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'

const skills = [
  {
    number: '01',
    title: 'Concert Architecture',
    copy: 'Organizing various concerts with digital-first logistics, audience journeys, vendor orchestration, and stage-to-screen storytelling.',
  },
  {
    number: '02',
    title: 'Secure Architecture',
    copy: 'Robust, scalable systems engineered for trust, speed, clean data flow, and global growth without compromising craft.',
  },
  {
    number: '03',
    title: 'Real-Time Performance',
    copy: 'High-speed interfaces, ticketing flows, and operational dashboards tuned for live moments where every millisecond matters.',
  },
]

const projects = [
  {
    number: '01',
    name: 'Shopamingo',
    meta: 'E-commerce website',
    href: 'https://github.com/letsrockofficial22-eng',
    gradient: 'from-[#9cff2e] via-[#dfff82] to-[#101b0c]',
  },
  {
    number: '02',
    name: 'Pulsex',
    meta: 'Event ticketing website',
    href: 'https://github.com/letsrockofficial22-eng',
    gradient: 'from-[#2efcff] via-[#8d6bff] to-[#111018]',
  },
  {
    number: '03',
    name: 'Jarvis',
    meta: 'AI assistant',
    href: 'https://github.com/letsrockofficial22-eng',
    gradient: 'from-[#f5f5ef] via-[#9cff2e] to-[#141414]',
  },
]

const manifesto = [
  ['STRATEGY', 'MOTION THAT MATTERS'],
  ['TECH', 'SCALABLE ARCHITECTURE'],
  ['UX & UI', 'EMOTIONAL INTERFACES'],
  ['FUTURE', 'AI-DRIVEN LOGIC'],
  ['LOGISTICS', 'PRECISION IN MOTION — Seamless event & concert coordination'],
  ['PRODUCTION', 'THE ART OF CULMINATION — Immersive live experiences'],
  ['SAFETY', 'STEADFAST COMPOSURE — High-stakes event management'],
  ['IMPACT', 'BUILDING CONNECTIONS — Fostering communities through live events'],
]

const reveal = {
  hidden: { opacity: 0, y: 46, filter: 'blur(12px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)' },
}

function CustomCursor() {
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden] = useState(true)
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 500, damping: 38 })
  const springY = useSpring(cursorY, { stiffness: 500, damping: 38 })

  useEffect(() => {
    const move = (event: MouseEvent) => {
      cursorX.set(event.clientX - (hovering ? 28 : 10))
      cursorY.set(event.clientY - (hovering ? 28 : 10))
      setHidden(false)
    }
    const leave = () => setHidden(true)
    const enterInteractive = () => setHovering(true)
    const leaveInteractive = () => setHovering(false)

    window.addEventListener('mousemove', move)
    document.documentElement.addEventListener('mouseleave', leave)
    const interactive = document.querySelectorAll('a, button, [data-cursor="hover"]')
    interactive.forEach((node) => {
      node.addEventListener('mouseenter', enterInteractive)
      node.addEventListener('mouseleave', leaveInteractive)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
      interactive.forEach((node) => {
        node.removeEventListener('mouseenter', enterInteractive)
        node.removeEventListener('mouseleave', leaveInteractive)
      })
    }
  }, [cursorX, cursorY, hovering])

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden rounded-full border border-lime-300 mix-blend-difference md:block"
      style={{ x: springX, y: springY }}
      animate={{
        width: hovering ? 56 : 20,
        height: hovering ? 56 : 20,
        opacity: hidden ? 0 : 1,
        backgroundColor: hovering ? 'rgba(156,255,46,0.18)' : 'rgba(156,255,46,0.9)',
      }}
      transition={{ type: 'spring', stiffness: 420, damping: 30 }}
    />
  )
}

function Header() {
  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 2.1, duration: 0.7, ease: 'easeOut' }}
      className="fixed left-0 right-0 top-0 z-50 flex items-center justify-between px-5 py-5 text-xs uppercase tracking-[0.24em] text-stone-200/80 md:px-9"
    >
      <a href="#top" className="group font-extrabold text-white" aria-label="Tamim Ahmed home">
        TA<span className="text-lime-300 transition group-hover:ml-1">.</span>
      </a>
      <div className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-3 rounded-full border border-white/10 bg-black/30 px-4 py-2 backdrop-blur-xl md:flex">
        <span className="relative flex size-2.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-lime-300 opacity-70" />
          <span className="relative inline-flex size-2.5 rounded-full bg-lime-300" />
        </span>
        <span>I'm Always available</span>
      </div>
      <nav className="flex items-center gap-3">
        <a className="rounded-full border border-white/10 p-2 transition hover:border-lime-300 hover:text-lime-300" href="https://www.instagram.com/_tamb0/" target="_blank" rel="noreferrer" aria-label="Instagram">
          <Instagram size={16} />
        </a>
        <a className="rounded-full border border-white/10 p-2 transition hover:border-lime-300 hover:text-lime-300" href="https://github.com/letsrockofficial22-eng" target="_blank" rel="noreferrer" aria-label="GitHub">
          <Github size={16} />
        </a>
      </nav>
    </motion.header>
  )
}

function Hero() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const rotateX = useTransform(mouseY, [-250, 250], [8, -8])
  const rotateY = useTransform(mouseX, [-250, 250], [-10, 10])
  const imageX = useSpring(useTransform(mouseX, [-400, 400], [-22, 22]), { stiffness: 120, damping: 18 })
  const imageY = useSpring(useTransform(mouseY, [-400, 400], [-18, 18]), { stiffness: 120, damping: 18 })

  return (
    <section
      id="top"
      className="relative flex min-h-screen overflow-hidden px-5 pb-16 pt-28 md:px-9 md:pt-32"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        mouseX.set(event.clientX - rect.left - rect.width / 2)
        mouseY.set(event.clientY - rect.top - rect.height / 2)
      }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_24%,rgba(156,255,46,0.18),transparent_28%),radial-gradient(circle_at_15%_75%,rgba(255,255,255,0.09),transparent_24%)]" />
      <motion.div
        className="pointer-events-none absolute inset-x-0 top-24 h-px bg-gradient-to-r from-transparent via-lime-300/70 to-transparent"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 2.35, duration: 1.4, ease: 'easeInOut' }}
      />

      <div className="relative z-10 grid w-full items-end gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            className="mb-10 text-sm uppercase tracking-[0.5em] text-stone-300 md:text-base"
            variants={reveal}
            initial="hidden"
            animate="visible"
            transition={{ delay: 2.25, duration: 0.7 }}
          >
            👋 Hi, my name is <span className="text-white">Tamim Ahmed</span>
          </motion.p>
          <div className="space-y-1">
            {['01 Developer', '02 & UI/UX Designer', '03 Founder of MBMFC'].map((line, index) => (
              <motion.h1
                key={line}
                className="kinetic text-[14vw] font-extrabold uppercase leading-[0.83] tracking-[-0.09em] text-stone-100 md:text-[10vw] lg:text-[8.5vw]"
                variants={reveal}
                initial="hidden"
                animate="visible"
                transition={{ delay: 2.38 + index * 0.14, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              >
                {line}
              </motion.h1>
            ))}
          </div>
          <motion.div
            className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.9, duration: 0.7 }}
          >
            <a href="mailto:hello@tamimahmed.dev" className="group inline-flex w-fit items-center gap-4 rounded-full bg-lime-300 px-7 py-4 text-sm font-extrabold uppercase tracking-[0.2em] text-black transition hover:bg-white">
              Let's Talk
              <span className="grid size-9 place-items-center rounded-full bg-black text-lime-300 transition group-hover:rotate-45">
                <ArrowUpRight size={18} />
              </span>
            </a>
            <p className="max-w-sm text-sm leading-6 text-stone-400">
              Designing premium digital products and live-event systems where strategy, interface, and logistics move as one.
            </p>
          </motion.div>
        </div>

        <motion.div
          data-cursor="hover"
          className="relative mx-auto aspect-[4/5] w-full max-w-[460px] rounded-[2rem] border border-white/10 bg-stone-950 p-3 shadow-[0_0_90px_rgba(156,255,46,0.16)] [transform-style:preserve-3d]"
          style={{ rotateX, rotateY, x: imageX, y: imageY }}
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(18px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ delay: 2.55, duration: 1, ease: 'easeOut' }}
        >
          <div className="absolute -inset-3 -z-10 rounded-[2.5rem] bg-lime-300/10 blur-2xl" />
          <img src="/uploads/upload_1.jpg" alt="Portrait of Tamim Ahmed" className="h-full w-full rounded-[1.5rem] object-cover grayscale-[20%] contrast-110" />
          <div className="absolute inset-3 rounded-[1.5rem] bg-gradient-to-t from-black/70 via-transparent to-white/10" />
          <div className="absolute bottom-7 left-7 right-7 flex items-center justify-between rounded-full border border-white/15 bg-black/45 px-4 py-3 text-xs uppercase tracking-[0.28em] text-white backdrop-blur-xl">
            <span>Portrait / 2026</span>
            <span className="text-lime-300">Parallax</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 py-5 text-[12vw] font-extrabold uppercase leading-none tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.26)] md:text-[7vw]">
      <motion.div className="flex whitespace-nowrap" animate={{ x: ['0%', '-50%'] }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}>
        {Array.from({ length: 4 }).map((_, index) => (
          <span key={index} className="pr-12">W H A T&nbsp; S E T S&nbsp; M E&nbsp; A P A R T&nbsp;</span>
        ))}
      </motion.div>
    </div>
  )
}

function Skills() {
  return (
    <section className="relative px-5 py-24 md:px-9 md:py-36">
      <Marquee />
      <div className="mx-auto mt-16 grid max-w-7xl gap-4 md:grid-cols-3">
        {skills.map((skill, index) => (
          <motion.article
            key={skill.title}
            data-cursor="hover"
            className="group min-h-[310px] rounded-[2rem] border border-white/10 bg-white/[0.035] p-7 transition duration-500 hover:-translate-y-2 hover:border-lime-300/60 hover:bg-lime-300/[0.06]"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-120px' }}
            transition={{ delay: index * 0.12, duration: 0.7 }}
          >
            <div className="mb-20 flex items-center justify-between text-sm uppercase tracking-[0.3em] text-stone-500">
              <span>{skill.number}</span>
              <MoveUpRight className="transition group-hover:rotate-45 group-hover:text-lime-300" size={20} />
            </div>
            <h3 className="text-3xl font-extrabold uppercase tracking-[-0.06em] text-white md:text-4xl">{skill.title}</h3>
            <p className="mt-5 text-sm leading-7 text-stone-400">{skill.copy}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Sandbox() {
  const [point, setPoint] = useState({ x: 50, y: 50 })
  const particles = useMemo(() => Array.from({ length: 34 }, (_, index) => ({
    id: index,
    size: 5 + (index % 5) * 4,
    left: (index * 17) % 100,
    top: (index * 29) % 100,
  })), [])

  return (
    <section
      data-cursor="hover"
      className="relative mx-5 my-14 min-h-[78vh] overflow-hidden rounded-[2.5rem] border border-lime-300/20 bg-[#10120f] px-6 py-20 md:mx-9 md:px-12"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect()
        setPoint({ x: ((event.clientX - rect.left) / rect.width) * 100, y: ((event.clientY - rect.top) / rect.height) * 100 })
      }}
    >
      <div className="absolute inset-0" style={{ background: `radial-gradient(circle at ${point.x}% ${point.y}%, rgba(156,255,46,0.32), transparent 26%), radial-gradient(circle at ${100 - point.x}% ${100 - point.y}%, rgba(255,255,255,0.1), transparent 22%)` }} />
      {particles.map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute rounded-full bg-lime-300/70 blur-[1px]"
          style={{ width: particle.size, height: particle.size, left: `${particle.left}%`, top: `${particle.top}%` }}
          animate={{
            x: (point.x - 50) * (particle.id % 2 ? 0.7 : -0.45),
            y: (point.y - 50) * (particle.id % 3 ? -0.55 : 0.8),
            opacity: [0.18, 0.9, 0.18],
            scale: [1, 1.6, 1],
          }}
          transition={{ duration: 2.8 + particle.id * 0.03, repeat: Infinity, repeatType: 'mirror' }}
        />
      ))}
      <div className="relative z-10 flex min-h-[56vh] flex-col justify-between">
        <p className="text-sm uppercase tracking-[0.45em] text-lime-300">Move the mouse</p>
        <motion.h2
          className="max-w-5xl text-[13vw] font-extrabold uppercase leading-[0.82] tracking-[-0.09em] text-white md:text-[8vw]"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Bring your Imagination into reality
        </motion.h2>
      </div>
    </section>
  )
}

function Portfolio() {
  const [active, setActive] = useState<number | null>(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })

  return (
    <section className="relative px-5 py-24 md:px-9 md:py-36" onMouseMove={(event) => setPosition({ x: event.clientX, y: event.clientY })}>
      <motion.div
        className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.45em] text-lime-300">Selected work</p>
          <h2 className="text-[16vw] font-extrabold uppercase leading-[0.8] tracking-[-0.1em] text-white md:text-[8vw]">The Artworks</h2>
        </div>
        <p className="max-w-sm text-sm leading-7 text-stone-400">Hover project titles for a live preview card that follows your cursor.</p>
      </motion.div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="pointer-events-none fixed z-40 hidden h-64 w-96 overflow-hidden rounded-3xl border border-white/15 bg-stone-950 p-3 shadow-2xl md:block"
            initial={{ opacity: 0, scale: 0.86 }}
            animate={{ opacity: 1, scale: 1, x: position.x + 24, y: position.y - 140 }}
            exit={{ opacity: 0, scale: 0.86 }}
            transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          >
            <div className={`h-full w-full rounded-2xl bg-gradient-to-br ${projects[active].gradient} p-5`}>
              <div className="flex h-full flex-col justify-between rounded-xl border border-black/20 bg-black/20 p-4 text-black backdrop-blur-sm">
                <span className="text-xs font-extrabold uppercase tracking-[0.3em]">Preview</span>
                <strong className="text-5xl font-extrabold uppercase tracking-[-0.08em]">{projects[active].name}</strong>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="border-t border-white/10">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            data-cursor="hover"
            className="group grid gap-6 border-b border-white/10 py-8 transition hover:bg-white/[0.025] md:grid-cols-[120px_1fr_190px] md:items-center md:py-10"
            onMouseEnter={() => setActive(index)}
            onMouseLeave={() => setActive(null)}
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: index * 0.1, duration: 0.65 }}
          >
            <span className="text-2xl font-extrabold text-lime-300">{project.number}</span>
            <div>
              <h3 className="text-[13vw] font-extrabold uppercase leading-[0.82] tracking-[-0.1em] text-stone-100 transition group-hover:translate-x-3 group-hover:text-lime-300 md:text-[6.8vw]">{project.name}</h3>
              <p className="mt-3 text-sm uppercase tracking-[0.28em] text-stone-500">{project.meta}</p>
            </div>
            <a href={project.href} target="_blank" rel="noreferrer" className="inline-flex w-fit items-center gap-3 rounded-full border border-white/15 px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] text-white transition hover:border-lime-300 hover:text-lime-300">
              Visit Site <ArrowUpRight size={16} />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  )
}

function Manifesto() {
  return (
    <section className="px-5 py-24 md:px-9 md:py-36">
      <motion.h2
        className="mb-16 max-w-5xl text-[15vw] font-extrabold uppercase leading-[0.8] tracking-[-0.1em] text-white md:text-[7.5vw]"
        variants={reveal}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ duration: 0.75 }}
      >
        The Manifesto
      </motion.h2>
      <div className="mx-auto max-w-6xl border-t border-white/10">
        {manifesto.map(([title, value], index) => (
          <motion.div
            key={title}
            className="grid gap-4 border-b border-white/10 py-6 md:grid-cols-[90px_220px_1fr] md:items-center"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: index * 0.045, duration: 0.55 }}
          >
            <span className="text-sm font-extrabold text-lime-300">{String(index + 1).padStart(2, '0')} /</span>
            <span className="text-sm font-bold uppercase tracking-[0.28em] text-stone-400">{title}</span>
            <strong className="text-xl font-extrabold uppercase tracking-[-0.04em] text-white md:text-3xl">{value}</strong>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="relative min-h-screen overflow-hidden px-5 py-20 md:px-9">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_72%,rgba(156,255,46,0.22),transparent_30%)]" />
      <div className="relative z-10 flex min-h-[78vh] flex-col justify-between">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <p className="text-sm uppercase tracking-[0.45em] text-lime-300">Available for new projects</p>
          <div className="flex flex-wrap gap-3">
            <a href="https://www.instagram.com/_tamb0/" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.25em] transition hover:border-lime-300 hover:text-lime-300">Instagram</a>
            <a href="https://github.com/letsrockofficial22-eng" target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-5 py-3 text-xs uppercase tracking-[0.25em] transition hover:border-lime-300 hover:text-lime-300">GitHub</a>
            <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="rounded-full border border-lime-300/50 px-5 py-3 text-xs uppercase tracking-[0.25em] text-lime-300 transition hover:bg-lime-300 hover:text-black">↑ Back to Top</button>
          </div>
        </div>
        <a href="mailto:hello@tamimahmed.dev" className="group block" aria-label="Email Tamim Ahmed">
          <h2 className="text-[21vw] font-extrabold uppercase leading-[0.72] tracking-[-0.12em] text-white transition group-hover:text-lime-300 md:text-[17vw]">Let's Talk</h2>
        </a>
        <div className="flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs uppercase tracking-[0.26em] text-stone-500 md:flex-row">
          <span>© 2026 Tamim Ahmed</span>
          <span>Designed for motion / built with React</span>
        </div>
      </div>
    </footer>
  )
}

function App() {
  const [loading, setLoading] = useState(true)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1850)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <main className="min-h-screen bg-[#050505] text-stone-100 selection:bg-lime-300 selection:text-black">
      <CustomCursor />
      <motion.div className="fixed left-0 right-0 top-0 z-[80] h-1 origin-left bg-lime-300" style={{ scaleX: scrollYProgress }} />
      <AnimatePresence>
        {loading && (
          <motion.div
            className="fixed inset-0 z-[90] grid place-items-center bg-[#050505]"
            exit={{ opacity: 0, y: '-8%' }}
            transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          >
            <motion.div className="text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.p className="mb-6 text-xs uppercase tracking-[0.7em] text-lime-300" animate={{ opacity: [0.35, 1, 0.35] }} transition={{ duration: 1.2, repeat: Infinity }}>L O A D I N G&nbsp; P O R T F O L I O</motion.p>
              <div className="h-px w-72 overflow-hidden bg-white/10">
                <motion.div className="h-full bg-lime-300" initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ duration: 1.15, repeat: Infinity, ease: 'easeInOut' }} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <Header />
      <Hero />
      <Skills />
      <Sandbox />
      <Portfolio />
      <Manifesto />
      <Footer />
      <SpeedInsights />
    </main>
  )
}

export default App
