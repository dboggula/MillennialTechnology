import { useState } from 'react'

const services = [
  {
    icon: 'code',
    title: 'Custom Software Engineering',
    text: 'Build and improve web applications with full-stack engineering across Java and modern front-end frameworks.',
    tags: ['Java', 'React', 'Angular'],
  },
  {
    icon: 'cloud',
    title: 'Cloud & DevOps',
    text: 'Improve how applications are built and run with cloud infrastructure, automated delivery pipelines, and container platforms.',
    tags: ['CI/CD', 'Containers', 'Infrastructure as Code', 'Cloud platforms'],
  },
  {
    icon: 'database',
    title: 'Data Engineering',
    text: 'Create and evolve data pipelines and platforms that make information useful for analytics and modern applications.',
    tags: ['Data pipelines', 'Analytics platforms', 'Modern data solutions'],
  },
]

const hiringModels = [
  {
    icon: 'bolt',
    title: 'Contract Staffing',
    label: 'Add focused expertise',
    text: 'Bring an engineering professional into your team for a defined project, workload, or skills gap.',
  },
  {
    icon: 'people',
    title: 'Contract-to-Hire',
    label: 'Build confidence through the work',
    text: 'Start with a contract engagement and consider a longer-term hire when the fit is right.',
  },
  {
    icon: 'target',
    title: 'Permanent Placement',
    label: 'Find your next full-time hire',
    text: 'Search for an engineering professional to join your organization in a permanent role.',
  },
]

const benefits = [
  { icon: 'code', title: 'Project Delivery', text: 'Work with an engineering team to plan, build, modernize, and support technology solutions.' },
  { icon: 'cloud', title: 'Connected Expertise', text: 'Bring software, cloud, DevOps, and data capabilities together around the work.' },
  { icon: 'people', title: 'Talent Solutions', text: 'Add relevant engineering professionals to your team through flexible hiring models.' },
  { icon: 'handshake', title: 'One Clear Partner', text: 'Discuss the business need and shape a delivery or talent approach to fit it.' },
]

const projectSteps = [
  { icon: 'search', title: 'Discover', label: 'Understand the need', text: 'Align on goals, users, constraints, and the outcome the work should support.' },
  { icon: 'clipboard', title: 'Plan', label: 'Shape the approach', text: 'Define scope, priorities, technical direction, and a practical delivery plan.' },
  { icon: 'code', title: 'Build', label: 'Engineer the solution', text: 'Develop and refine the software, cloud, or data solution with regular collaboration.' },
  { icon: 'flag', title: 'Deliver & Support', label: 'Move forward', text: 'Prepare the solution for release and discuss ongoing support as the work requires.' },
]

const talentSteps = [
  { icon: 'clipboard', title: 'Define the Role', label: 'Role intake', text: 'Align on skills, seniority, project goals, work setup, and team context.' },
  { icon: 'search', title: 'Find Relevant Talent', label: 'Focused search', text: 'Look for professionals whose background fits the work and technology needs.' },
  { icon: 'target', title: 'Review Technical Fit', label: 'Technical review', text: 'Discuss hands-on experience against the role requirements and confirm interest.' },
  { icon: 'people', title: 'Present & Coordinate', label: 'Next steps', text: 'Share relevant profiles and help coordinate interviews, feedback, and selection.' },
]

function Icon({ name, className = 'h-8 w-8' }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }
  const paths = {
    code: <><path d="m9 18-6-6 6-6M15 6l6 6-6 6"/><path d="m14 4-4 16"/></>,
    cloud: <><path d="M7 18h10a4 4 0 0 0 .4-8A6 6 0 0 0 6 8.5 4.7 4.7 0 0 0 7 18Z"/><path d="M12 14v7m-3-3 3 3 3-3"/></>,
    database: <><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/></>,
    bolt: <path d="m13 2-3 9h7L8 22l3-9H4l9-11Z"/>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/></>,
    handshake: <><path d="m11 17 2 2a2 2 0 0 0 3-3l-1-1"/><path d="m14 14 3 3a2 2 0 0 0 3-3l-5-5-3 1-3-2-4 4a2 2 0 0 0 3 3l2-2"/><path d="m2 12 4-4 4 1m12 3-3-3-4-3-5 1-4-1-4 4"/></>,
    clipboard: <><rect x="5" y="4" width="14" height="18" rx="2"/><path d="M9 4.5h6a1.5 1.5 0 0 0-3-1 1.5 1.5 0 0 0-3 1ZM9 11h6m-6 4h6m-6 4h3"/></>,
    search: <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></>,
    people: <><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/></>,
    flag: <><path d="M5 22V4m0 1c5-5 9 5 15 0v11c-6 5-10-5-15 0"/></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
    menu: <><path d="M4 6h16M4 12h16M4 18h16"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    nodes: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.4 7.5-4.4M12 12.2V21M8 5.2l8 4.6v5.7l-4 2.3-4-2.3V9.8"/><circle cx="12" cy="3" r="1.5"/><circle cx="4" cy="7.5" r="1.5"/><circle cx="20" cy="7.5" r="1.5"/><circle cx="4" cy="16.5" r="1.5"/><circle cx="20" cy="16.5" r="1.5"/><circle cx="12" cy="21" r="1.5"/></>,
  }
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" {...common}>{paths[name]}</svg>
}

function Brand({ footer = false }) {
  return <a href="#home" className="flex shrink-0 items-center" aria-label="Millennial Technology Solutions home">
    <img src="/branding/millennial-mark.png" alt="" className={`mr-3 object-contain mix-blend-multiply ${footer ? 'h-11 w-11' : 'h-10 w-10'}`} />
    <span className="flex flex-col leading-none"><span className={`font-bold tracking-[-0.04em] text-navy ${footer ? 'text-base' : 'text-[17px]'}`}>Millennial</span><span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-cyan-700">Technology Solutions</span></span>
  </a>
}

function HeroArtwork() {
  return <figure className="relative mx-auto aspect-[1.18/1] w-full max-w-[600px] overflow-hidden rounded-[2rem] border border-white/15 bg-[#0b1c3a] shadow-[0_35px_100px_-42px_rgba(14,165,233,0.48)] sm:aspect-[1.25/1] sm:rounded-[2.5rem]">
    <img src="/branding/engineering-team-hero.jpg" alt="Technology professionals collaborating around a laptop" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[58%_center]" />
    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#07162d]/90 via-[#07162d]/10 to-[#07162d]/5" />
    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-7">
      <figcaption className="max-w-[17rem] text-sm font-medium leading-6 text-white sm:text-base">Engineering teams for the work ahead.</figcaption>
      <span className="hidden shrink-0 items-center gap-2 rounded-full border border-white/20 bg-[#07162d]/45 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-cyan-100 backdrop-blur-md xs:flex"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />Software · Cloud · Data</span>
    </div>
  </figure>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', inquiry: 'Discuss a project', projectArea: 'Not sure yet', timing: 'Exploring options', specialization: '', experience: '', profileUrl: '', candidateConsent: false, message: '' })
  const [formStatus, setFormStatus] = useState({ type: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [activeProcess, setActiveProcess] = useState('project')
  const nav = [['solutions', 'Solutions'], ['services', 'Capabilities'], ['for-engineers', 'For Engineers'], ['why-us', 'Why Us'], ['process', 'How We Work'], ['contact', 'Contact']]
  const messagePrompts = {
    'Discuss a project': 'Share the goal, systems involved, preferred technologies, or questions you are exploring.',
    'Hire talent': 'Share the role, skills, experience level, and team context you are hiring for.',
    'Join the talent network': 'Introduce yourself, your technology strengths, and the kinds of opportunities you are looking for.',
    'Other inquiry': 'Tell us a little about what you have in mind.',
  }

  async function submitContact(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setFormStatus({ type: '', message: '' })
    const payload = {
      name: form.name,
      email: form.email,
      inquiry: form.inquiry,
      message: form.message,
      _replyto: form.email,
      _subject: `${form.inquiry} — ${form.name}`,
    }
    if (form.inquiry === 'Discuss a project') {
      payload.project_area = form.projectArea
      payload.project_timing = form.timing
    }
    if (form.inquiry === 'Join the talent network') {
      payload.specialization = form.specialization
      payload.experience = form.experience || 'Not provided'
      payload.profile_url = form.profileUrl || 'Not provided'
      payload.candidate_consent = form.candidateConsent ? 'Yes' : 'No'
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/info@millennialtechnologysolutions.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      })
      const result = await response.json()
      if (!response.ok || !result.success) throw new Error(result.message || 'Submission failed')
      setFormStatus({ type: 'success', message: 'Thanks — your message has been sent. We’ll be in touch.' })
      setForm({ name: '', email: '', inquiry: 'Discuss a project', projectArea: 'Not sure yet', timing: 'Exploring options', specialization: '', experience: '', profileUrl: '', candidateConsent: false, message: '' })
    } catch {
      setFormStatus({ type: 'error', message: 'We couldn’t send your message just now. Please email us directly at info@millennialtechnologysolutions.com.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return <div className="min-h-screen bg-white text-slate-800">
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white shadow-[0_8px_28px_-24px_rgba(15,23,42,0.45)]">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Brand />
        <nav className="hidden items-center gap-6 lg:flex xl:gap-8" aria-label="Main navigation">
          {nav.map(([id, title]) => <a key={id} href={`#${id}`} className="mts-nav-link text-sm font-semibold text-slate-700 transition hover:text-blue-700">{title}</a>)}
            <a href="#contact" className="rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(37,99,235,.85)] transition hover:-translate-y-0.5 hover:bg-blue-700">Start a Project <span aria-hidden="true" className="ml-1">↗</span></a>
        </nav>
        <button type="button" className="rounded-lg p-2 text-slate-800 lg:hidden" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </div>
      {menuOpen && <nav className="border-t border-slate-100 bg-white px-5 py-3 lg:hidden" aria-label="Mobile navigation">
        {nav.map(([id, title]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)} className="block py-3 text-sm font-semibold text-slate-800">{title}</a>)}
        <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-2 block rounded-lg bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white">Start a Project</a>
      </nav>}
    </header>

    <main>
      <section id="home" className="scroll-mt-20 relative isolate overflow-hidden bg-[#07162d] text-white">
        <div className="pointer-events-none absolute -right-40 -top-64 h-[38rem] w-[38rem] rounded-full bg-blue-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-72 left-[-8rem] h-[36rem] w-[36rem] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-2 lg:gap-10 lg:py-24">
          <div className="relative z-10 max-w-2xl">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/[0.06] py-2 pl-2 pr-4 backdrop-blur">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white"><img src="/branding/millennial-mark.png" alt="" className="h-6 w-6 object-contain" /></span>
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-100">Millennial Technology Solutions</span>
            </div>
            <h1 className="max-w-none text-[clamp(2.55rem,4.15vw,4.3rem)] font-semibold leading-[1.02] tracking-[-0.065em] text-white"><span className="whitespace-normal sm:whitespace-nowrap">Build what’s next.</span><br/><span className="whitespace-normal sm:whitespace-nowrap bg-gradient-to-r from-sky-300 via-cyan-200 to-white bg-clip-text text-transparent">With the right team.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">We deliver software, cloud, and data projects with engineering teams—and help businesses add skilled technology professionals when they need them.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#contact" onClick={() => setForm({ ...form, inquiry: 'Discuss a project' })} className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-[#0b1c3a] shadow-lg shadow-cyan-950/30 transition hover:-translate-y-0.5 hover:bg-sky-50">Discuss a project <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white transition group-hover:translate-x-0.5"><Icon name="arrow" className="h-4 w-4"/></span></a>
              <a href="#contact" onClick={() => setForm({ ...form, inquiry: 'Hire talent' })} className="rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">Hire talent</a>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-xs font-medium text-slate-300 sm:text-sm"><span>Project delivery</span><span className="text-cyan-300">/</span><span>Software engineering</span><span className="text-cyan-300">/</span><span>Technology talent</span></div>
          </div>
          <HeroArtwork />
        </div>
      </section>

      <nav aria-label="Client journey" className="border-b border-slate-200 bg-[#f7f9fc] px-5 py-5 sm:px-8">
        <ol className="mx-auto grid max-w-7xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-0">
          {[
            ['01', 'Explore solutions', '#solutions'],
            ['02', 'Review capabilities', '#services'],
            ['03', 'Choose an approach', '#hiring-models'],
            ['04', 'Share your needs', '#contact'],
          ].map(([number, label, href], index) => <li key={number} className="relative">
            <a href={href} className="group flex min-h-14 items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-white sm:rounded-none sm:px-4 sm:first:pl-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-white font-mono text-xs font-semibold text-blue-700 transition group-hover:border-blue-600 group-hover:bg-blue-600 group-hover:text-white">{number}</span>
              <span className="text-xs font-semibold leading-4 text-slate-700 transition group-hover:text-blue-700 sm:text-sm">{label}</span>
            </a>
            {index < 3 && <span aria-hidden="true" className="absolute right-0 top-1/2 hidden h-px w-4 bg-slate-300 sm:block" />}
          </li>)}
        </ol>
      </nav>

      <section id="solutions" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto mb-14 grid max-w-7xl gap-6 md:grid-cols-[1fr_0.8fr] md:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">Our approach</p><h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-navy sm:text-5xl lg:text-6xl">Two ways to move technology forward.</h2></div><p className="max-w-xl text-base leading-7 text-slate-600 md:justify-self-end sm:text-lg">Engage an engineering team to deliver a project, or bring the right technology talent into your organization.</p></div>
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-2">
          <article className="group relative overflow-hidden rounded-[1.75rem] bg-[#0b1c3a] p-7 text-white shadow-xl shadow-blue-950/10 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full border border-sky-300/15"/><div className="pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full border border-sky-300/15"/>
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-sky-200"><Icon name="code" /></div>
            <p className="relative mt-8 text-xs font-bold uppercase tracking-[0.18em] text-sky-200">Technology services</p>
            <h3 className="relative mt-3 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">Project delivery</h3>
            <p className="relative mt-4 max-w-xl text-base leading-7 text-slate-300">Engage Millennial’s engineering team to plan and deliver software, cloud, DevOps, and data initiatives. Work together from discovery through implementation, with a scope shaped around your needs.</p>
            <a href="#project-delivery" className="relative mt-8 inline-flex items-center gap-3 text-sm font-semibold text-white transition group-hover:text-sky-200">Explore project delivery <span className="text-sky-300"><Icon name="arrow" className="h-4 w-4" /></span></a>
          </article>
          <article className="group relative overflow-hidden rounded-[1.75rem] border border-blue-100 bg-[#f2f8ff] p-7 shadow-sm sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-cyan-100/70 blur-2xl"/>
            <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-sm"><Icon name="people" /></div>
            <p className="relative mt-8 text-xs font-bold uppercase tracking-[0.18em] text-blue-700">Talent solutions</p>
            <h3 className="relative mt-3 text-3xl font-semibold tracking-[-0.04em] text-navy sm:text-4xl">Build your team</h3>
            <p className="relative mt-4 max-w-xl text-base leading-7 text-slate-600">Find engineering professionals for your team through contract staffing, contract-to-hire, or permanent placement. Start with the role, skills, and team context you need.</p>
            <a href="#hiring-models" onClick={() => setForm({ ...form, inquiry: 'Hire talent' })} className="relative mt-8 inline-flex items-center gap-3 text-sm font-semibold text-blue-700 transition group-hover:text-blue-900">Explore hiring models <span><Icon name="arrow" className="h-4 w-4" /></span></a>
          </article>
        </div>
      </section>

      <section id="project-delivery" className="scroll-mt-24 relative isolate overflow-hidden bg-[#07162d] px-5 py-20 text-white sm:px-8 sm:py-24">
        <div className="pointer-events-none absolute -right-48 top-[-12rem] h-[38rem] w-[38rem] rounded-full bg-blue-500/10 blur-3xl" />
        <div className="relative mx-auto mb-14 grid max-w-7xl gap-5 md:grid-cols-[1.1fr_0.9fr] md:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Project delivery <span className="px-2 text-white/30">/</span> 01</p><h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">Project work shaped around your goals.</h2></div><p className="max-w-xl text-base leading-7 text-slate-300 md:justify-self-end sm:text-lg">Bring us a defined initiative or an early-stage need. We’ll start by understanding the outcome and the work involved.</p></div>
        <div className="mx-auto grid max-w-7xl gap-0 border-y border-white/15 md:grid-cols-3">
          {[
            { icon: 'code', title: 'Build a New Solution', text: 'Discuss a new web application, product feature, or software capability your business needs.' },
            { icon: 'nodes', title: 'Improve Existing Systems', text: 'Explore enhancements, modernization, or focused engineering work for an application already in use.' },
            { icon: 'cloud', title: 'Strengthen Platforms', text: 'Talk through cloud, delivery-pipeline, or data-platform work that supports your applications and teams.' },
          ].map((item, index) => <article key={item.title} className="group relative border-b border-white/15 py-7 last:border-b-0 md:border-b-0 md:px-7 md:py-9 md:first:pl-0 md:last:pr-0 md:[&:not(:last-child)]:border-r">
            <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-200/20 bg-cyan-300/10 text-cyan-200 transition group-hover:bg-cyan-300 group-hover:text-[#07162d]"><Icon name={item.icon} className="h-5 w-5" /></span><span className="font-mono text-xs font-semibold tracking-[0.16em] text-cyan-200/70">0{index + 1}</span></div>
            <h3 className="mt-8 text-xl font-semibold tracking-[-0.02em] text-white">{item.title}</h3>
            <p className="mt-3 max-w-sm text-sm leading-6 text-slate-300">{item.text}</p>
          </article>)}
        </div>
        <p className="relative mx-auto mt-7 max-w-3xl text-center text-sm text-slate-400">Project scope, team, and delivery approach are shaped around the conversation and the needs of the work.</p>
        <div className="relative mt-7 text-center"><a href="#contact" onClick={() => setForm({ ...form, inquiry: 'Discuss a project' })} className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-cyan-50">Start a project conversation <span className="text-blue-600 transition group-hover:translate-x-1"><Icon name="arrow" className="h-4 w-4" /></span></a></div>
      </section>

      <section id="services" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto mb-14 grid max-w-7xl gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">Capabilities <span className="px-2 text-slate-300">/</span> 02</p><h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-navy sm:text-5xl lg:text-6xl">Engineering for what’s next.</h2></div><p className="max-w-2xl text-base leading-7 text-slate-600 md:justify-self-end sm:text-lg">Engage our team to deliver software, cloud, and data work—or find specialists to extend your own team.</p></div>
        <div className="mx-auto max-w-7xl border-t border-slate-200">
          {services.map((service, index) => <article key={service.title} className="group grid gap-5 border-b border-slate-200 py-8 transition-colors hover:bg-slate-50/70 sm:py-10 md:grid-cols-[0.55fr_1fr_1.2fr] md:items-center md:gap-10 md:px-5">
            <div className="flex items-center gap-4"><span className="font-mono text-sm font-semibold tracking-[0.16em] text-blue-600">0{index + 1}</span><span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white"><Icon name={service.icon} className="h-6 w-6" /></span></div>
            <div><h3 className="text-xl font-semibold tracking-[-0.03em] text-navy sm:text-2xl">{service.title}</h3><ul aria-label={`${service.title} focus areas`} className="mt-3 flex flex-wrap gap-2">{service.tags.map((tag) => <li key={tag} className="rounded-full border border-slate-200 px-3 py-1 text-xs font-medium text-slate-600">{tag}</li>)}</ul></div>
            <div><p className="max-w-xl text-sm leading-6 text-slate-600 sm:text-base">{service.text}</p><div className="mt-4 flex flex-wrap gap-x-5 gap-y-2"><a href="#contact" onClick={() => setForm({ ...form, inquiry: 'Discuss a project' })} className="inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900">Project delivery <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a><a href="#contact" onClick={() => setForm({ ...form, inquiry: 'Hire talent' })} className="text-sm font-medium text-slate-500 hover:text-blue-700">Hire talent</a></div></div>
          </article>)}
        </div>
      </section>

      <section id="hiring-models" className="scroll-mt-24 bg-[#f3f7fc] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl"><div className="mb-14 grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">Talent solutions <span className="px-2 text-slate-300">/</span> 03</p><h2 className="max-w-xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-navy sm:text-5xl lg:text-6xl">The right model for the role.</h2></div><p className="max-w-2xl text-base leading-7 text-slate-600 md:justify-self-end sm:text-lg">Choose an approach that fits your team, role, and hiring goals. Start with the need; we’ll help you explore the options.</p></div>
        <div className="grid border-y border-slate-200 md:grid-cols-3">
          {hiringModels.map((model, index) => <article key={model.title} className="group border-b border-slate-200 py-7 last:border-b-0 md:border-b-0 md:px-8 md:py-9 md:first:pl-0 md:last:pr-0 md:[&:not(:last-child)]:border-r">
            <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm transition group-hover:bg-blue-600 group-hover:text-white"><Icon name={model.icon} className="h-5 w-5" /></span><span className="font-mono text-sm tracking-[0.14em] text-blue-600">0{index + 1}</span></div>
            <p className="mt-8 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-700">{model.label}</p><h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-navy sm:text-2xl">{model.title}</h3><p className="mt-3 min-h-[72px] max-w-sm text-sm leading-6 text-slate-600">{model.text}</p>
            <a href="#contact" onClick={() => setForm({ ...form, inquiry: 'Hire talent' })} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-900">Discuss this option <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a>
          </article>)}
        </div>
        </div>
      </section>

      <section id="for-engineers" className="scroll-mt-24 bg-white px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">For engineers <span className="px-2 text-slate-300">/</span> Candidate journey</p>
            <h2 className="max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-navy sm:text-5xl lg:text-6xl">Put your expertise in the conversation.</h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-slate-600 sm:text-lg">Tell us what you work on and the opportunities you are open to. You can start with a short introduction; we can discuss a résumé when there is a relevant next step.</p>
            <ol className="mt-9 grid gap-0 border-y border-slate-200 sm:grid-cols-3">
              {[
                ['01', 'Choose your focus', 'Tell us your primary technology specialty.'],
                ['02', 'Share your profile', 'Add a brief introduction and optional experience or portfolio details.'],
                ['03', 'Discuss a fit', 'We will contact you about relevant opportunities and ask before sharing your details with a prospective employer.'],
              ].map(([number, title, text]) => <li key={number} className="border-b border-slate-200 py-5 last:border-0 sm:border-0 sm:px-4 sm:first:pl-0 sm:last:pr-0 sm:[&:not(:last-child)]:border-r">
                <span className="font-mono text-xs font-semibold tracking-[0.15em] text-blue-600">{number}</span><h3 className="mt-3 text-sm font-semibold text-navy">{title}</h3><p className="mt-2 text-xs leading-5 text-slate-600">{text}</p>
              </li>)}
            </ol>
            <button type="button" onClick={() => { setForm({ ...form, inquiry: 'Join the talent network' }); document.getElementById('contact-name')?.focus() }} className="mt-7 inline-flex items-center gap-3 rounded-full bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(37,99,235,.85)] transition hover:-translate-y-0.5 hover:bg-blue-700">Join the talent network <Icon name="arrow" className="h-4 w-4" /></button>
          </div>
          <aside className="relative overflow-hidden rounded-[1.75rem] bg-[#07162d] p-7 text-white sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-cyan-200/10" />
            <div className="relative"><span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-cyan-200"><Icon name="people" /></span><h3 className="mt-7 text-2xl font-semibold tracking-tight sm:text-3xl">A simple first step.</h3><p className="mt-3 max-w-md text-sm leading-6 text-slate-300">No résumé upload is needed to introduce yourself. Share only the professional details that help us understand your interests.</p>
              <ul className="mt-7 space-y-3 border-t border-white/15 pt-6 text-sm text-blue-50">
                <li className="flex gap-3"><span className="text-cyan-300">✓</span>Name and email to reply</li>
                <li className="flex gap-3"><span className="text-cyan-300">✓</span>Your technology focus</li>
                <li className="flex gap-3"><span className="text-cyan-300">✓</span>Optional experience and portfolio link</li>
              </ul>
              <p className="mt-6 text-xs leading-5 text-slate-400">Your information is sent to MTS through FormSubmit. Review its <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noreferrer" className="text-cyan-200 underline underline-offset-2 hover:text-white">privacy terms</a>. You may withdraw your permission for future contact by emailing info@millennialtechnologysolutions.com.</p>
            </div>
          </aside>
        </div>
      </section>

      <section id="why-us" className="scroll-mt-24 relative isolate overflow-hidden bg-[#07162d] px-5 py-20 text-white sm:px-8 sm:py-28">
        <div className="pointer-events-none absolute -left-48 top-[-12rem] h-[34rem] w-[34rem] rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="mx-auto max-w-7xl">
          <div className="relative mb-14 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end">
            <div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Why Millennial <span className="px-2 text-white/30">/</span> 04</p><h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">The right expertise.<br/><span className="text-cyan-200">For the work ahead.</span></h2></div>
            <p className="max-w-xl text-base leading-7 text-slate-300 md:justify-self-end sm:text-lg">A flexible partner for project delivery and engineering talent needs, grounded in the goals and context behind the work.</p>
          </div>
          <div className="relative grid border-y border-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => <article key={benefit.title} className="group border-b border-white/15 py-6 last:border-b-0 sm:px-6 sm:py-7 lg:border-b-0 lg:[&:not(:last-child)]:border-r first:sm:pl-0 last:sm:pr-0">
              <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-cyan-200 transition group-hover:bg-cyan-300 group-hover:text-[#07162d]"><Icon name={benefit.icon} className="h-6 w-6" /></span><span className="font-mono text-xs font-semibold tracking-[0.16em] text-cyan-200/70">0{index + 1}</span></div>
              <h3 className="mt-6 text-base font-bold text-white">{benefit.title}</h3><p className="mt-2 text-sm leading-6 text-slate-300">{benefit.text}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section id="process" className="scroll-mt-24 bg-[#f3f7fc] px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_0.8fr] md:items-end"><div><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">How we work <span className="px-2 text-slate-300">/</span> 05</p><h2 className="max-w-3xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] text-navy sm:text-5xl lg:text-6xl">A clear path from idea to outcome.</h2></div><p className="max-w-xl text-base leading-7 text-slate-600 md:justify-self-end sm:text-lg">The details change with the work. The first step is understanding what success needs to look like.</p></div>
          <div className="mb-9 flex flex-wrap gap-2" role="group" aria-label="Choose a process">{[['project', 'Project delivery'], ['talent', 'Talent solutions']].map(([key, title]) => <button key={key} type="button" aria-pressed={activeProcess === key} aria-controls="process-panel" onClick={() => setActiveProcess(key)} className={`rounded-full px-5 py-3 text-sm font-semibold transition ${activeProcess === key ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/15' : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:text-blue-700'}`}>{title}</button>)}</div>
          <div id="process-panel" aria-live="polite" className="rounded-[1.75rem] border border-blue-100 bg-white p-6 shadow-[0_24px_70px_-50px_rgba(15,23,42,.35)] sm:p-9 lg:p-12">
            <div className="mb-9 flex items-center gap-4"><span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700"><Icon name={activeProcess === 'project' ? 'code' : 'people'} className="h-5 w-5" /></span><div><p className="text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700">The journey</p><h3 className="mt-1 text-xl font-semibold tracking-tight text-navy sm:text-2xl">{activeProcess === 'project' ? 'Project delivery' : 'Talent solutions'}</h3></div></div>
            <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-4">{(activeProcess === 'project' ? projectSteps : talentSteps).map((step, index, flow) => <article key={step.title} className="group relative border-t border-slate-200 py-6 sm:px-5 sm:first:pl-0 lg:first:pl-0 lg:last:pr-0 lg:[&:not(:last-child)]:border-r">
              <div className="flex items-center justify-between"><span className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white"><Icon name={step.icon} className="h-5 w-5" /></span><span className="font-mono text-xs font-semibold tracking-[0.16em] text-blue-600">0{index + 1}<span className="text-slate-300"> / 0{flow.length}</span></span></div>
              <span className="mt-5 block text-[10px] font-bold uppercase tracking-[0.16em] text-blue-700">{step.label}</span><h4 className="mt-1 text-lg font-semibold tracking-tight text-navy">{step.title}</h4><p className="mt-2 max-w-[250px] text-sm leading-6 text-slate-600">{step.text}</p>
              {index < flow.length - 1 && <span aria-hidden="true" className="absolute -right-2 top-[3.25rem] z-10 hidden h-4 w-4 rotate-45 border-r border-t border-slate-300 bg-white lg:block" />}
            </article>)}</div>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-24 px-4 py-12 sm:px-6 sm:py-16">
        <div className="relative mx-auto grid max-w-7xl gap-9 overflow-hidden rounded-[2rem] bg-[#07162d] px-6 py-8 text-white shadow-[0_35px_90px_-45px_rgba(7,22,45,.65)] sm:px-10 sm:py-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start lg:gap-14 lg:px-14 lg:py-16">
          <div className="pointer-events-none absolute -right-20 -top-36 h-96 w-96 rounded-full border border-cyan-200/10"/><div className="pointer-events-none absolute -right-8 -top-24 h-72 w-72 rounded-full border border-cyan-200/10"/>
          <div className="relative"><p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Start a conversation <span className="px-2 text-white/30">/</span> 06</p><h2 className="max-w-lg text-4xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-5xl">Let’s make the next move.</h2><p className="mt-5 max-w-md text-base leading-7 text-slate-300">Tell us what you’re looking to build, the expertise you need, or how you’d like to join our talent network.</p><a href="mailto:info@millennialtechnologysolutions.com" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-white">Email us directly <Icon name="arrow" className="h-4 w-4" /></a></div>
          {formStatus.type === 'success' ? <div role="status" aria-live="polite" className="relative rounded-2xl border border-white/15 bg-white/[0.07] p-6 sm:p-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-300/15 text-emerald-200"><span aria-hidden="true" className="text-2xl">✓</span></span>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">Inquiry received</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Thanks for reaching out.</h3>
            <p className="mt-3 max-w-xl text-sm leading-6 text-slate-300">Your message has been sent to Millennial Technology Solutions. Our team will review the details and follow up with you.</p>
            <div className="mt-7 grid gap-3 border-t border-white/15 pt-6 sm:grid-cols-2">
              <div><span className="font-mono text-xs font-semibold text-cyan-200">01</span><p className="mt-2 text-sm font-semibold text-white">We review your request</p><p className="mt-1 text-xs leading-5 text-slate-300">We’ll use the information you shared to understand the need.</p></div>
              <div><span className="font-mono text-xs font-semibold text-cyan-200">02</span><p className="mt-2 text-sm font-semibold text-white">We continue the conversation</p><p className="mt-1 text-xs leading-5 text-slate-300">We’ll follow up to discuss relevant next steps.</p></div>
            </div>
            <button type="button" onClick={() => setFormStatus({ type: '', message: '' })} className="mt-7 rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10">Send another inquiry</button>
          </div> : <form onSubmit={submitContact} className="relative grid gap-x-4 gap-y-4 sm:grid-cols-2">
            <label className="grid gap-2 text-xs font-semibold text-blue-100" htmlFor="contact-name">Your name<input required id="contact-name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} placeholder="Name" className="min-w-0 rounded-xl border border-white/15 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50" /></label>
            <label className="grid gap-2 text-xs font-semibold text-blue-100" htmlFor="contact-email">Work email<input required type="email" id="contact-email" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="you@company.com" className="min-w-0 rounded-xl border border-white/15 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50" /></label>
            <label className="grid gap-2 text-xs font-semibold text-blue-100 sm:col-span-2" htmlFor="contact-inquiry">I’m reaching out about<select id="contact-inquiry" value={form.inquiry} onChange={(event) => setForm({ ...form, inquiry: event.target.value })} className="mts-select min-w-0 rounded-xl border border-white/15 bg-white px-4 py-3.5 pr-11 text-sm font-normal text-slate-800 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"><option>Discuss a project</option><option>Hire talent</option><option>Join the talent network</option><option>Other inquiry</option></select></label>
            {form.inquiry === 'Discuss a project' && <>
              <label className="grid gap-2 text-xs font-semibold text-blue-100" htmlFor="contact-project-area">Project area<select id="contact-project-area" value={form.projectArea} onChange={(event) => setForm({ ...form, projectArea: event.target.value })} className="mts-select min-w-0 rounded-xl border border-white/15 bg-white px-4 py-3.5 pr-11 text-sm font-normal text-slate-800 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"><option>Not sure yet</option><option>Custom software</option><option>Cloud & DevOps</option><option>Data engineering</option><option>Other project work</option></select></label>
              <label className="grid gap-2 text-xs font-semibold text-blue-100" htmlFor="contact-timing">Project timing<select id="contact-timing" value={form.timing} onChange={(event) => setForm({ ...form, timing: event.target.value })} className="mts-select min-w-0 rounded-xl border border-white/15 bg-white px-4 py-3.5 pr-11 text-sm font-normal text-slate-800 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"><option>Exploring options</option><option>Ready to start</option><option>Planning for later</option><option>Not sure yet</option></select></label>
            </>}
            {form.inquiry === 'Join the talent network' && <>
              <label className="grid gap-2 text-xs font-semibold text-blue-100 sm:col-span-2" htmlFor="contact-specialization">Primary technology focus<select required id="contact-specialization" value={form.specialization} onChange={(event) => setForm({ ...form, specialization: event.target.value })} className="mts-select min-w-0 rounded-xl border border-white/15 bg-white px-4 py-3.5 pr-11 text-sm font-normal text-slate-800 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"><option value="">Choose a specialization</option><option>Full-stack engineering</option><option>Cloud & DevOps</option><option>Data engineering</option><option>Other technology focus</option></select></label>
              <label className="grid gap-2 text-xs font-semibold text-blue-100" htmlFor="contact-experience">Years of experience <span className="font-normal text-blue-200">(optional)</span><select id="contact-experience" value={form.experience} onChange={(event) => setForm({ ...form, experience: event.target.value })} className="mts-select min-w-0 rounded-xl border border-white/15 bg-white px-4 py-3.5 pr-11 text-sm font-normal text-slate-800 outline-none focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50"><option value="">Prefer not to say</option><option>0–2 years</option><option>3–5 years</option><option>6–9 years</option><option>10+ years</option></select></label>
              <label className="grid gap-2 text-xs font-semibold text-blue-100" htmlFor="contact-profile-url">LinkedIn or portfolio <span className="font-normal text-blue-200">(optional)</span><input type="url" id="contact-profile-url" value={form.profileUrl} onChange={(event) => setForm({ ...form, profileUrl: event.target.value })} placeholder="https://" className="min-w-0 rounded-xl border border-white/15 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50" /></label>
              <label className="flex items-start gap-3 rounded-xl border border-white/15 bg-white/[0.04] p-4 text-xs leading-5 text-blue-50 sm:col-span-2"><input required type="checkbox" checked={form.candidateConsent} onChange={(event) => setForm({ ...form, candidateConsent: event.target.checked })} className="mt-1 h-4 w-4 shrink-0 accent-cyan-400" /><span>I agree that MTS may use these details to respond to me and contact me about relevant technology opportunities. MTS will ask before sharing my details with a prospective employer. I can withdraw permission for future contact by emailing <a href="mailto:info@millennialtechnologysolutions.com" className="underline underline-offset-2">info@millennialtechnologysolutions.com</a>.</span></label>
            </>}
            <label className="grid gap-2 text-xs font-semibold text-blue-100 sm:col-span-2" htmlFor="contact-message">A little context<textarea required id="contact-message" rows="4" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} placeholder={messagePrompts[form.inquiry]} className="min-w-0 resize-y rounded-xl border border-white/15 bg-white px-4 py-3.5 text-sm font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/50" /></label>
            <p className="text-xs leading-5 text-blue-100 sm:col-span-2">Messages are delivered through FormSubmit. See the <a href="https://formsubmit.co/privacy.pdf" target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-white">FormSubmit privacy terms</a>.</p>
            {formStatus.message && <p role="status" aria-live="polite" className={`text-sm leading-5 sm:col-span-2 ${formStatus.type === 'error' ? 'text-amber-200' : 'text-emerald-200'}`}>{formStatus.message}</p>}
            <button type="submit" disabled={isSubmitting} className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-navy transition hover:bg-cyan-100 disabled:cursor-wait disabled:opacity-70 sm:col-span-2 sm:justify-self-end">{isSubmitting ? 'Sending…' : 'Send message'} {!isSubmitting && <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white transition group-hover:translate-x-0.5"><Icon name="arrow" className="h-4 w-4" /></span>}</button>
          </form>}
        </div>
      </section>
    </main>

    <footer className="border-t border-slate-200 bg-[#f7f9fc]">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-5 py-8 sm:px-8 md:flex-row md:justify-between">
        <Brand footer />
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600" aria-label="Footer navigation">
          {nav.map(([id, title]) => <a key={id} href={`#${id}`} className="transition hover:text-blue-700">{title}</a>)}
        </nav>
        <a className="text-xs font-semibold text-slate-600 transition hover:text-blue-700" href="mailto:info@millennialtechnologysolutions.com">info@millennialtechnologysolutions.com</a>
      </div>
      <div className="border-t border-slate-200/80"><div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-4 text-[11px] text-slate-500 sm:px-8 sm:flex-row sm:justify-between"><span>Millennial Technology Solutions</span><span>Project delivery · Engineering talent</span></div></div>
    </footer>
  </div>
}

export default App
