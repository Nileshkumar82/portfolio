import { useEffect, useMemo, useState } from 'react';
import { motion as Motion } from 'framer-motion';
import profileImage from './assets/profile-photo.png';

const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'training', label: 'Training' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

const typingWords = ['Full Stack Developer', 'MERN Developer', 'AI-Integrated Web Developer'];

const aboutPoints = [
  'Passionate full stack developer focused on clean user experiences and reliable engineering.',
  'Skilled in the MERN stack with hands-on project experience across frontend, backend, and AI API integrations.',
  'Strong problem-solving mindset built through DSA training and consistent coding challenge practice.',
  'Especially interested in backend systems, REST APIs, authentication, and scalable architecture.',
];

const skillGroups = [
  { title: 'Languages', items: ['C', 'C++', 'Python', 'JavaScript', 'PHP', 'Java'] },
  { title: 'Frontend', items: ['HTML', 'CSS', 'Tailwind CSS', 'React.js'] },
  { title: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'JWT'] },
  { title: 'Database', items: ['MongoDB', 'MySQL'] },
  { title: 'Tools & Platforms', items: ['Postman', 'Figma', 'Git', 'GitHub'] },
  { title: 'Soft Skills', items: ['Problem Solving', 'Teamwork', 'Adaptability', 'Leadership'] },
];

const projects = [
  {
    title: 'Fair Slot',
    description:
      'Full-stack slot booking system that allocates available slots transparently, reduces booking conflicts, and improves access to limited resources.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt.js'],
    github: 'https://github.com/Nileshkumar82',
  },
  {
    title: 'AI Career Path',
    description:
      'AI-driven career guidance platform that analyzes user input to generate personalized career paths, role suggestions, learning paths, and future career insights.',
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Google Gemini API', 'JWT'],
    github: 'https://github.com/Nileshkumar82',
  },
  {
    title: 'Traffic and Accident Management System',
    description:
      'Traffic workflow platform built to optimize traffic flow, reduce congestion, and support centralized accident reporting.',
    tech: ['HTML', 'CSS', 'JavaScript', 'PHP', 'SQL'],
    github: 'https://github.com/Nileshkumar82',
  },
];

const training = [
  {
    title: 'Data Structure and Algorithm',
    provider: 'Cipher School',
    detail:
      'Learned core DSA concepts including arrays, linked lists, stacks, queues, trees, heaps, graphs, recursion, backtracking, greedy methods, and dynamic programming.',
  },
];

const certificates = [
  { title: 'The Bits and Bytes of Computer Networking', provider: 'Coursera', link: '#' },
  { title: 'Introduction to Hardware and Operating Systems', provider: 'Coursera', link: '#' },
  { title: 'Introduction to Cloud Computing', provider: 'NPTEL', link: '#' },
];

const achievements = [
  { value: '50', suffix: 'Days', label: 'LeetCode Challenge' },
  { value: '5', suffix: 'Star', label: 'HackerRank' },
  { value: '93', suffix: '%', label: 'CodeChef Java' },
  { value: '86', suffix: '%', label: 'CodeChef C++' },
];

const education = [
  { title: 'B.Tech CSE - LPU', detail: 'CGPA: 7.54' },
  { title: 'Intermediate', detail: '82.2%' },
  { title: 'Matriculation', detail: '85%' },
];

const resumeHighlights = [
  'Full Stack Developer with a strong foundation in MERN development, backend systems, and REST API design.',
  'Comfortable building responsive interfaces, authentication flows, and database-driven web apps with MongoDB and MySQL.',
  'Focused on scalable engineering, clean UI, secure data handling, and problem solving through DSA practice.',
];

const quickSkills = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Python', 'Java'];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

function useTyping(words) {
  const [text, setText] = useState('');
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const speed = isDeleting ? 50 : 90;

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        const nextText = current.slice(0, text.length + 1);
        setText(nextText);

        if (nextText === current) {
          window.setTimeout(() => setIsDeleting(true), 900);
        }
      } else {
        const nextText = current.slice(0, text.length - 1);
        setText(nextText);

        if (nextText.length === 0) {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [isDeleting, text, wordIndex, words]);

  return text;
}

function MouseGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    function handleMove(event) {
      setPosition({ x: event.clientX, y: event.clientY });
    }

    window.addEventListener('pointermove', handleMove);
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 opacity-70"
      style={{
        background: `radial-gradient(320px circle at ${position.x}px ${position.y}px, rgba(88, 104, 255, 0.20), transparent 60%)`,
      }}
    />
  );
}

function Starfield() {
  const stars = useMemo(
    () =>
      Array.from({ length: 55 }, (_, index) => ({
        id: index,
        size: 1 + (index % 3),
        left: `${(index * 17) % 100}%`,
        top: `${(index * 29) % 100}%`,
        delay: `${(index % 9) * 0.4}s`,
        duration: `${3 + (index % 4)}s`,
      })),
    []
  );

  return (
    <div className="star-layer" aria-hidden="true">
      {stars.map((star) => (
        <span
          key={star.id}
          className="star-dot"
          style={{
            width: `${star.size}px`,
            height: `${star.size}px`,
            left: star.left,
            top: star.top,
            animationDelay: star.delay,
            animationDuration: star.duration,
          }}
        />
      ))}
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <Motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      variants={fadeUp}
      className="mx-auto mb-14 max-w-3xl text-center"
    >
      <p className="section-eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">{title}</h2>
      <p className="mt-5 text-base leading-8 text-slate-300 md:text-lg">{description}</p>
    </Motion.div>
  );
}

function TiltCard({ children, className = '' }) {
  const [transform, setTransform] = useState(
    'perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)'
  );

  function handleMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 14;
    const rotateX = (0.5 - y / rect.height) * 14;

    setTransform(
      `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`
    );
  }

  function reset() {
    setTransform('perspective(1200px) rotateX(0deg) rotateY(0deg) translateY(0px)');
  }

  return (
    <Motion.div
      className={className}
      style={{ transform }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </Motion.div>
  );
}

function CountBadge({ value, suffix, label, delay }) {
  return (
    <Motion.div
      custom={delay}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="achievement-card"
    >
      <div className="achievement-orb" />
      <p className="text-4xl font-bold text-white md:text-5xl">
        {value}
        <span className="text-xl text-indigo-200">{suffix}</span>
      </p>
      <p className="mt-3 text-sm uppercase tracking-[0.22em] text-slate-300">{label}</p>
    </Motion.div>
  );
}

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const typedText = useTyping(typingWords);

  useEffect(() => {
    const sections = document.querySelectorAll('section[data-section]');

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (current?.target?.id) {
          setActiveSection(current.target.id);
        }
      },
      { threshold: [0.25, 0.45, 0.7], rootMargin: '-10% 0px -25% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio-shell">
      <MouseGlow />
      <Starfield />

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(76,98,255,0.14),transparent_24%),radial-gradient(circle_at_70%_10%,rgba(168,85,247,0.12),transparent_24%),radial-gradient(circle_at_50%_100%,rgba(56,189,248,0.10),transparent_26%)]" />

      <header className="sticky top-0 z-50 mx-auto w-[min(96%,1240px)] px-3 pt-4">
        <div className="nav-shell">
          <a href="#home" className="brand-mark">
            <span className="brand-accent">NK</span> Portfolio
          </a>

          <nav className="hidden items-center gap-2 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`nav-link ${activeSection === item.id ? 'nav-link-active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="menu-button lg:hidden"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {mobileOpen ? (
          <div className="mobile-menu lg:hidden">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="mobile-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        ) : null}
      </header>

      <main className="relative z-10 mx-auto flex w-[min(96%,1240px)] flex-col gap-8 px-3 pb-20 pt-6 md:gap-10">
        <section
          id="home"
          data-section
          className="section-card hero-grid min-h-[94vh] items-center overflow-hidden"
        >
          <Motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10"
          >
            <span className="hero-kicker">Full Stack Developer Portfolio</span>
            <h1 className="hero-title mt-6">Nilesh Kumar Singh</h1>
            <div className="mt-5 flex min-h-[60px] items-center gap-3">
              <p className="hero-role">{typedText}</p>
              <span className="hero-cursor" aria-hidden="true" />
            </div>
            <p className="hero-copy mt-8 max-w-2xl">
              I build scalable and efficient web applications with a strong focus on backend
              architecture, REST API development, authentication, and polished frontend experiences.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {quickSkills.map((item) => (
                <span key={item} className="tech-pill">
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#projects" className="hero-button hero-button-primary">
                View Projects
              </a>
              <a href="#contact" className="hero-button hero-button-secondary">
                Contact Me
              </a>
            </div>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, x: 30, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="relative flex items-center justify-center"
          >
            <div className="floating-orb orb-one" />
            <div className="floating-orb orb-two" />
            <TiltCard className="w-full max-w-md">
              <div className="glass-panel feature-card">
                <div className="absolute inset-0 bg-[linear-gradient(140deg,rgba(255,255,255,0.14),transparent_40%,rgba(88,104,255,0.18))]" />
                <img
                  src={profileImage}
                  alt="Nilesh Kumar Singh"
                  className="relative z-10 mx-auto h-64 w-64 rounded-full border border-white/10 object-cover object-top shadow-[0_18px_80px_rgba(0,0,0,0.4)] md:h-72 md:w-72"
                />
                <div className="relative z-10 mt-8 grid gap-4 md:grid-cols-2">
                  <div className="mini-panel">
                    <p className="mini-label">Focus</p>
                    <p className="mini-value">MERN + REST APIs</p>
                  </div>
                  <div className="mini-panel">
                    <p className="mini-label">Strength</p>
                    <p className="mini-value">Backend Logic</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </Motion.div>
        </section>

        <section id="about" data-section className="section-card">
          <SectionHeading
            eyebrow="About Me"
            title="Passionate about full-stack systems and real-world problem solving"
            description="I enjoy building modern web applications that feel smooth on the frontend and stay dependable behind the scenes."
          />

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Motion.div
              custom={0.05}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="glass-panel content-card"
            >
              <div className="space-y-4">
                {aboutPoints.map((item) => (
                  <div key={item} className="flex items-start gap-4 rounded-2xl bg-white/4 p-4">
                    <span className="mt-1 h-3 w-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 shadow-[0_0_18px_rgba(96,165,250,0.85)]" />
                    <p className="text-base leading-8 text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
            </Motion.div>

            <Motion.div
              custom={0.12}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="grid gap-5"
            >
              <div className="glass-panel stat-card float-card">
                <p className="stat-label">Core Stack</p>
                <p className="stat-value">MERN</p>
              </div>
              <div className="glass-panel stat-card float-card">
                <p className="stat-label">Special Interest</p>
                <p className="stat-value">Backend & APIs</p>
              </div>
              <div className="glass-panel stat-card float-card">
                <p className="stat-label">Problem Solving</p>
                <p className="stat-value">DSA Driven</p>
              </div>
            </Motion.div>
          </div>
        </section>

        <section id="skills" data-section className="section-card">
          <SectionHeading
            eyebrow="Skills"
            title="A practical stack for modern product development"
            description="These are the technologies I use to design interfaces, implement backend systems, and ship dependable web apps."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group, index) => (
              <Motion.div
                key={group.title}
                custom={index * 0.07}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <TiltCard>
                  <div className="glass-panel skill-card h-full">
                    <div className="glow-border" />
                    <h3 className="text-2xl font-semibold text-white">{group.title}</h3>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {group.items.map((item) => (
                        <span key={item} className="chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </TiltCard>
              </Motion.div>
            ))}
          </div>
        </section>

        <section id="projects" data-section className="section-card">
          <SectionHeading
            eyebrow="Projects"
            title="Project work with implementation depth and clear purpose"
            description="These projects highlight how I work across frontend interfaces, backend logic, integrations, and system thinking."
          />

          <div className="grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <Motion.div
                key={project.title}
                custom={index * 0.08}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
              >
                <TiltCard>
                  <article className="glass-panel project-card h-full">
                    <div className="project-glow" />
                    <p className="section-eyebrow">Featured Project</p>
                    <h3 className="mt-4 text-3xl font-semibold text-white">{project.title}</h3>
                    <p className="mt-5 text-base leading-8 text-slate-300">{project.description}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.tech.map((item) => (
                        <span key={item} className="tech-pill">
                          {item}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="hero-button hero-button-primary"
                      >
                        GitHub
                      </a>
                    </div>
                  </article>
                </TiltCard>
              </Motion.div>
            ))}
          </div>
        </section>

        <section id="training" data-section className="section-card">
          <SectionHeading
            eyebrow="Training"
            title="Data structures practice that strengthens implementation choices"
            description="Focused training in problem solving, optimization, and core data structures used in everyday software engineering."
          />

          <div className="grid gap-6">
            {training.map((item, index) => (
              <Motion.div
                key={item.title}
                custom={index * 0.08}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                className="glass-panel content-card"
              >
                <p className="section-eyebrow">{item.provider}</p>
                <h3 className="mt-5 text-3xl font-semibold text-white">{item.title}</h3>
                <p className="mt-5 text-base leading-8 text-slate-300">{item.detail}</p>
              </Motion.div>
            ))}
          </div>
        </section>

        <section id="certificates" data-section className="section-card">
          <SectionHeading
            eyebrow="Certificates"
            title="Continuous learning across cloud, networking, and systems"
            description="A few areas where I have invested in strengthening technical fundamentals beyond project work."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {certificates.map((certificate, index) => (
              <Motion.a
                key={certificate.title}
                href={certificate.link}
                custom={index * 0.08}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                whileHover={{ scale: 1.03 }}
                className="glass-panel certificate-card"
              >
                <div className="certificate-icon">{certificate.provider.slice(0, 2)}</div>
                <h3 className="mt-6 text-2xl font-semibold text-white">{certificate.title}</h3>
                <p className="mt-2 text-slate-300">{certificate.provider}</p>
                <span className="mt-8 inline-flex text-sm font-semibold text-indigo-200">
                  View certificate
                </span>
              </Motion.a>
            ))}
          </div>
        </section>

        <section id="achievements" data-section className="section-card">
          <SectionHeading
            eyebrow="Achievements"
            title="Milestones that reflect consistency and competitive practice"
            description="These highlights represent steady coding practice and measurable progress across challenge platforms."
          />

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {achievements.map((item, index) => (
              <CountBadge
                key={item.label}
                value={item.value}
                suffix={item.suffix}
                label={item.label}
                delay={index * 0.08}
              />
            ))}
          </div>
        </section>

        <section id="education" data-section className="section-card">
          <SectionHeading
            eyebrow="Education"
            title="Academic foundation that supports engineering growth"
            description="A concise view of my educational journey and performance milestones."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {education.map((item, index) => (
              <Motion.div
                key={item.title}
                custom={index * 0.08}
                variants={fadeUp}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.25 }}
                className="glass-panel education-card"
              >
                <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                <p className="mt-4 text-lg text-indigo-200">{item.detail}</p>
              </Motion.div>
            ))}
          </div>
        </section>

        <section id="resume" data-section className="section-card">
          <SectionHeading
            eyebrow="Resume"
            title="A quick professional snapshot for recruiters and collaborators"
            description="This section highlights my profile, strengths, and direct access to my resume."
          />

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <Motion.div
              custom={0.04}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="glass-panel content-card"
            >
              <p className="section-eyebrow">Profile Summary</p>
              <h3 className="mt-5 text-3xl font-semibold text-white">Nilesh Kumar Singh</h3>
              <p className="mt-3 text-lg text-indigo-200">Full Stack Developer (MERN)</p>
              <div className="mt-6 space-y-4">
                {resumeHighlights.map((item) => (
                  <div key={item} className="flex items-start gap-4 rounded-2xl bg-white/4 p-4">
                    <span className="mt-1 h-3 w-3 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 shadow-[0_0_18px_rgba(96,165,250,0.85)]" />
                    <p className="text-base leading-8 text-slate-200">{item}</p>
                  </div>
                ))}
              </div>
            </Motion.div>

            <Motion.div
              custom={0.1}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="grid gap-4"
            >
              <div className="glass-panel contact-info-card">
                <p className="mini-label">Email</p>
                <p className="mini-value break-all">singhnilesh852117@gmail.com</p>
              </div>
              <div className="glass-panel contact-info-card">
                <p className="mini-label">Mobile</p>
                <a href="tel:+918521176974" className="mini-value hover:text-indigo-200">
                  +91-8521176974
                </a>
              </div>
              <div className="glass-panel contact-info-card">
                <p className="mini-label">GitHub</p>
                <a
                  href="https://github.com/Nileshkumar82"
                  target="_blank"
                  rel="noreferrer"
                  className="mini-value hover:text-indigo-200"
                >
                  github.com/Nileshkumar82
                </a>
              </div>
              <div className="glass-panel contact-info-card">
                <p className="mini-label">LinkedIn</p>
                <a
                  href="http://www.linkedin.com/in/nilesh-kumar-singh85"
                  target="_blank"
                  rel="noreferrer"
                  className="mini-value hover:text-indigo-200"
                >
                  linkedin.com/in/nilesh-kumar-singh85
                </a>
              </div>
              <a
                href="/nilesh-kumar-singh-cv.pdf"
                target="_blank"
                rel="noreferrer"
                className="hero-button hero-button-primary"
              >
                Download Resume
              </a>
            </Motion.div>
          </div>
        </section>

        <section id="contact" data-section className="section-card">
          <SectionHeading
            eyebrow="Contact"
            title="Let's build something strong, scalable, and user friendly"
            description="Whether you want a portfolio, a MERN app, or backend help, I'd love to connect."
          />

          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Motion.div
              custom={0.04}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.25 }}
              className="grid gap-4"
            >
              <div className="glass-panel contact-info-card">
                <p className="mini-label">Email</p>
                <p className="mini-value break-all">singhnilesh852117@gmail.com</p>
              </div>
              <div className="glass-panel contact-info-card">
                <p className="mini-label">Mobile</p>
                <a href="tel:+918521176974" className="mini-value hover:text-indigo-200">
                  +91-8521176974
                </a>
              </div>
              <div className="glass-panel contact-info-card">
                <p className="mini-label">GitHub</p>
                <a
                  href="https://github.com/Nileshkumar82"
                  target="_blank"
                  rel="noreferrer"
                  className="mini-value hover:text-indigo-200"
                >
                  github.com/Nileshkumar82
                </a>
              </div>
              <div className="glass-panel contact-info-card">
                <p className="mini-label">LinkedIn</p>
                <a
                  href="http://www.linkedin.com/in/nilesh-kumar-singh85"
                  target="_blank"
                  rel="noreferrer"
                  className="mini-value hover:text-indigo-200"
                >
                  linkedin.com/in/nilesh-kumar-singh85
                </a>
              </div>
            </Motion.div>

            <Motion.form
              custom={0.1}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="glass-panel contact-form"
              onSubmit={(event) => event.preventDefault()}
            >
              <div className="grid gap-5 md:grid-cols-2">
                <label className="form-field">
                  <span>Name</span>
                  <input type="text" placeholder="Your name" className="form-input" />
                </label>
                <label className="form-field">
                  <span>Email</span>
                  <input type="email" placeholder="your@email.com" className="form-input" />
                </label>
                <label className="form-field md:col-span-2">
                  <span>Subject</span>
                  <input
                    type="text"
                    placeholder="Project idea or collaboration"
                    className="form-input"
                  />
                </label>
                <label className="form-field md:col-span-2">
                  <span>Message</span>
                  <textarea
                    rows="6"
                    placeholder="Tell me about your project, goals, or what you want to build."
                    className="form-input resize-none"
                  />
                </label>
              </div>

              <button type="submit" className="hero-button hero-button-primary mt-8">
                Send Message
              </button>
            </Motion.form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
