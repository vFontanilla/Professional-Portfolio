import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  BriefcaseBusiness,
  Code,
  Database,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  Mail,
  Menu,
  Wrench,
  X,
} from 'lucide-react';
import TechBanner from './components/tech-banner';
import PointerHalo from './components/pointer-halo';
import GalaxyBackground from './components/galaxy-background';
import ContactForm from './components/contactform';
import { walkthrough } from './inquiries';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'Client work', id: 'portfolio' },
  { label: 'Services', id: 'services' },
  { label: 'Additional work', id: 'additional-work' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

const skillGroups = [
  {
    title: 'AI-Augmented Development',
    icon: <Code className="h-5 w-5" />,
    skills: ['AI-assisted software engineering', 'Prompt engineering', 'AI code review', 'AI debugging', 'Rapid prototyping', 'Workflow automation', 'AI documentation'],
  },
  {
    title: 'Full-Stack Development',
    icon: <Globe className="h-5 w-5" />,
    skills: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'Node.js', 'Express', 'PHP', 'REST APIs', 'MySQL', 'PostgreSQL', 'Supabase'],
  },
  {
    title: 'WordPress Solutions',
    icon: <Database className="h-5 w-5" />,
    skills: ['Elementor', 'WooCommerce', 'CPT / ACF', 'Plugin Development', 'Custom Code Snippets', 'Membership Systems', 'Performance Optimization'],
  },
  {
    title: 'Engineering & Delivery',
    icon: <BriefcaseBusiness className="h-5 w-5" />,
    skills: ['PHP', 'MySQL', 'PostgreSQL', 'Supabase', 'QA & Testing','Documentation', 'Troubleshooting', 'Remote Support', 'Technical Support'],
  },
];

const services = [
  {
    icon: <Globe className="h-8 w-8" />,
    title: 'Business Websites',
    description:
      'I build websites that explain your services, answer common customer questions, and give people a clear way to get in touch.',
  },
  {
    icon: <Code className="h-8 w-8" />,
    title: 'WordPress Booking and Member Portals',
    description:
      'I can build a WordPress portal where members sign in, check booking details, and find information specific to their account.',
  },
  {
    icon: <Wrench className="h-8 w-8" />,
    title: 'Internal Business Tools',
    description:
      'I can turn a spreadsheet or manual process into a tool for creating quotes, tracking inventory, or keeping records in one place.',
  },
];

const projectStatusStyles = {
  Complete: 'bg-green-50 text-green-700 ring-green-600/20',
  'In Progress': 'bg-amber-50 text-amber-700 ring-amber-600/20',
} as const;

type ProjectStatus = keyof typeof projectStatusStyles;

interface Project {
  title: string;
  status: ProjectStatus;
  summary: string;
  problem?: string;
  role?: string;
  impact: string;
  impactLabel?: string;
  image?: string;
  tags: string[];
  link?: string;
  actionLabel?: string;
}

const featuredProjects: Project[] = [
  {
    title: 'Quotation System Dashboard',
    status: 'Complete',
    summary: 'I built a quotation dashboard for an operations team that needed one place to manage quotes.',
    impactLabel: 'Walkthrough',
    impact: 'In a walkthrough, I can show how to create a quotation, check its status, and review quotation activity and reports.',
    tags: ['Next.js', 'Prisma', 'Supabase', 'Tailwind CSS'],
    link: '#contact',
    actionLabel: 'Request a Demo',
  },
  {
    title: 'StarLegends WordPress Booking and Incentives Plugin',
    status: 'Complete',
    summary: 'StarLegends needed a way for members to check confirmed domestic and international trips. I built a WordPress plugin for its travel incentives program.',
    impact: 'Members can sign in, check confirmed bookings, and manage their travel incentives.',
    tags: ['WordPress', 'PHP', 'JavaScript', 'CSS'],
    link: 'https://starlegends.com.ph/flights-tour-package-incentives-program/',
    actionLabel: 'Visit the incentives program',
  },
  {
    title: 'Inventory Management System',
    status: 'In Progress',
    summary: 'I’m developing an inventory tool for businesses that move stock between locations.',
    impactLabel: 'Planned scope',
    impact: 'The planned scope covers receiving, transfers, store inventory, and sales.',
    tags: ['Next.js', 'Prisma', 'Supabase', 'Tailwind CSS'],
  },
];

const additionalProjects: Project[] = [
  {
    title: 'Wedding RSVP and E-Invitation',
    status: 'Complete',
    summary: 'A polished invitation website with guest RSVP flow and event details.',
    problem: 'The couple needed a digital invitation that could collect guest responses cleanly.',
    role: 'Frontend and integration developer',
    impact: 'Delivered a responsive event experience with RSVP handling and a client-friendly layout.',
    image: '/assets/rsvp-preview.webp',
    tags: ['Next.js', 'Tailwind CSS', 'Supabase', 'Prisma'],
    link: 'https://von-and-sal-rsvp.vercel.app/',
  },
  {
    title: 'Weather Dashboard App',
    status: 'Complete',
    summary: 'A responsive weather dashboard app with real-time updates and location-based forecasts.',
    problem: 'Users needed a simple and intuitive way to access weather information for their location.',
    role: 'Frontend Developer',
    impact: 'Developed a user-friendly weather dashboard with seamless integration of real-time data and a clean, modern design.',
    image: '/assets/weather-preview.webp',
    tags: ['React', 'ShadCN UI', 'TypeScript', 'CSS'],
    link: 'https://weather-dashboard-app-gamma.vercel.app/',
  },
];

const experienceItems = [
  {
    title: 'Full-Stack Developer (AI-Augmented Engineering)',
    company: 'StarLegends Adventures Inc.',
    period: 'December 2025 - Present',
    summary:
      'I developed and maintained web applications, WordPress platforms, and development workflows for the travel and membership teams.',
    contributions: [
      'Built and maintained WordPress websites, WooCommerce stores, and Elementor-powered landing pages for travel, membership, and business platforms.',
      'Developed custom WordPress plugins, checkout enhancements, membership features, and reusable PHP components to support evolving business requirements.',
      'Engineered AI-assisted development workflows to accelerate feature delivery, debugging, documentation, testing, and code reviews while maintaining production-quality software.',
      'Optimized website performance, accessibility, SEO, and user experience through technical improvements and frontend enhancements.',
      'Applied problem-solving discipline from engineering and support work to web development projects.',
    ],
    technologies: ['WordPress', 'WooCommerce', 'PHP', 'Elementor', 'WordPress REST APIs', 'AI-Assisted Development', 'Bootstrap'],
  },
  {
    title: 'Full-Stack Developer (AI-Augmented Engineering)',
    company: 'Freelance / Independent',
    period: 'June 2025 - December 2025',
    summary:
      'I built responsive web applications and dashboard prototypes using React, Next.js, TypeScript, Tailwind CSS, API integrations, and database-backed workflows.',
    contributions: [
      'Created responsive interfaces for dashboards, RSVP flows, quotation systems, and portfolio projects.',
      'Integrated frontend experiences with Supabase, Prisma, APIs, and authentication-oriented workflows.',
      'Structured reusable project data, status indicators, and project cards for clearer portfolio storytelling.',
      'Improved code quality through TypeScript checks, linting, accessibility updates, and build verification.',
      'Applied problem-solving discipline from engineering and support work to web development projects.',
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Prisma', 'Supabase', 'Vercel'],
  },
  {
    title: 'WordPress Developer (Independent Contractor)',
    company: 'Wingman',
    period: 'January 2025 - May 2025',
    summary:
      'I built and customized WordPress websites, Elementor layouts, plugin features, and user-facing workflows with a focus on maintainability, usability, and business needs.',
    contributions: [
      'Developed WordPress pages and layouts using Elementor and custom styling.',
      'Customized plugin behavior and implemented feature improvements using PHP, JavaScript, and CSS.',
      'Performed bug fixing, content updates, QA checks, and basic SEO configuration.',
      'Documented changes and coordinated implementation details for clearer handoff and support.',
    ],
    technologies: ['WordPress', 'Elementor', 'PHP', 'JavaScript', 'CSS','Plugin Development'],
  },
  {
    title: 'Software Engineer (Android Developer)',
    company: 'Npax Cebu Inc.',
    period: 'December 2023 - December 2024',
    summary:
      'I maintained enterprise Android applications, developed new features, resolved production issues, and supported AWS-hosted services.',
    contributions: [
      'Maintained and enhanced existing Android applications using Android Studio.',
      'Designed and implemented new application features and modules based on business requirements.',
      'Diagnosed and resolved software defects to improve application stability and performance.',
      'Supported applications integrated with AWS-hosted infrastructure and services.',
      'Wrote and maintained MS SQL queries for data management and application support.',
      'Used AI-assisted development to accelerate debugging, code reviews, documentation, and feature delivery while following engineering best practices.',
    ],
    technologies: ['Java', 'Android Studio', 'AWS', 'MS SQL', 'Git', 'AI-Assisted Development'],
  },
];

function ProjectCard({ project, onWalkthrough }: { project: Project; onWalkthrough?: () => void }) {
  const isWalkthrough = project.link === '#contact';
  return (
    <article
      className={`depth-surface ${isWalkthrough ? 'walkthrough-card' : ''} flex h-full flex-col overflow-clip focus-within:border-brand-500 hover:border-brand-500`}
    >
      {isWalkthrough && <div className="walkthrough-edge" aria-hidden="true" />}
      {project.image && <div className="aspect-[16/10] overflow-hidden">
        <img
          src={project.image}
          alt={`${project.title} screenshot`}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span
            className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${projectStatusStyles[project.status]}`}
          >
            {project.status}
          </span>
        </div>
        <h3 className="project-title text-xl font-bold text-slate-950">{project.title}</h3>
        <p className="mt-3 text-slate-600">{project.summary}</p>
        <div className="mt-5 space-y-3 text-sm leading-6 text-slate-600">
          {project.problem && <p><span className="block font-semibold text-slate-900">Need</span> {project.problem}</p>}
          {project.role && <p><span className="block font-semibold text-slate-900">My role</span> {project.role}</p>}
          <p>
            <span className="block font-semibold text-slate-900">{project.impactLabel ?? 'Workflow'}</span> {project.impact}
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700">
              {tag}
            </span>
          ))}
        </div>
        {project.link && (
          <a
            href={project.link}
            target={project.link === '#contact' ? undefined : '_blank'}
            onClick={project.link === '#contact' ? onWalkthrough : undefined}
            aria-label={project.actionLabel ?? ('View ' + project.title)}
            rel="noreferrer"
            className="mt-6 inline-flex w-fit items-center gap-2 font-semibold text-brand-600 transition hover:text-brand-800"
          >
            {project.actionLabel ?? 'View Project'}
            {project.link === '#contact' ? <ArrowRight className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
          </a>
        )}
      </div>
    </article>
  );
}

function App() {
  const [inquiry, setInquiry] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('main > section[id]');
    // Track the section just below the fixed navigation, including direct anchor visits.
    let activeObserver: IntersectionObserver;
    const observeNavigation = () => {
      activeObserver?.disconnect();
      const lowerMargin = Math.max(0, window.innerHeight - 121);
      activeObserver = new IntersectionObserver((entries) => {
        const current = entries.find((entry) => entry.isIntersecting);
        if (current) setActiveSection(current.target.id);
      }, { rootMargin: `-120px 0px -${lowerMargin}px 0px` });
      sections.forEach((section) => activeObserver.observe(section));
    };

    observeNavigation();
    const initialSection = document.getElementById(window.location.hash.slice(1));
    if (initialSection) initialSection.scrollIntoView({ behavior: 'instant' });
    window.addEventListener('resize', observeNavigation);

    return () => {
      activeObserver.disconnect();
      window.removeEventListener('resize', observeNavigation);
    };
  }, []);

  return (
    <div className="relative isolate min-h-screen bg-ink text-slate-950">
      <GalaxyBackground />
      <PointerHalo />
      <nav className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a
              href="#home"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex size-14 shrink-0 items-center justify-center rounded-full"
              aria-label="VonDev homepage"
            >
              <img src="/assets/vondev-emblem.webp" alt="" width={56} height={56} />
            </a>

            <div className="hidden lg:block">
              <div className="flex items-center gap-5 xl:gap-7">
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={'#' + item.id}
                    onClick={() => setIsMenuOpen(false)}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                    className={`border-b-2 px-1 py-2 text-sm font-medium transition-colors duration-200 ${
                      activeSection === item.id
                        ? 'border-brand-600 text-brand-600'
                        : 'border-transparent text-slate-700 hover:text-brand-600'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsMenuOpen((value) => !value)}
              className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:text-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-500 lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white lg:hidden">
            <div className="space-y-1 px-2 pb-3 pt-2">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={'#' + item.id}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                  className="block w-full aria-[current=location]:bg-brand-50 aria-[current=location]:text-brand-700 rounded-md px-3 py-2 text-left text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-brand-600"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main>
        <section id="home" className="hero pt-16">
          <div className="hero-orbit" aria-hidden="true" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-7 px-4 py-10 sm:px-6 sm:py-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-12 lg:px-8 lg:py-16">
            <div className="flex flex-col justify-center">
              <h1 className="text-balance text-[clamp(2rem,5vw,3.75rem)] font-bold leading-tight text-white lg:leading-[1.1]">
                I build websites and tools that help small teams manage quotes, bookings, and everyday work.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 sm:text-lg text-slate-200">
                I built a quotation dashboard so teams can create a quote and check its status. My WordPress booking portal gives members one place to review their confirmed trips.
              </p>

              <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-300"
                >
                  Discuss my project
                  <ArrowRight className="h-5 w-5" />
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-full px-7 py-3 text-base font-semibold text-brand-100 underline underline-offset-4 transition hover:text-white focus:outline-none focus:ring-2 focus:ring-brand-300"
                >
                  See client work
                </a>
              </div>

            </div>

            <figure className="flex items-center gap-4 lg:block lg:w-full lg:max-w-72 lg:justify-self-center">
                  <img
                    src="/assets/profile pic.jpeg"
                    alt="Von Cedric Fontanilla"
                    className="size-14 shrink-0 rounded-full object-cover object-top lg:size-72 lg:rounded-2xl"
                  />
                <figcaption className="text-white lg:mt-4">
                  <p className="font-semibold lg:text-xl">Von Cedric Fontanilla</p>
                  <p className="text-sm leading-6 text-slate-200">
                    Full-stack and WordPress developer
                  </p>
                </figcaption>
            </figure>
          </div>
        </section>

        <TechBanner />

        <section id="portfolio">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-10 text-3xl font-bold sm:text-4xl">Featured client work</h2>
            <div className="featured-grid">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.title} project={project} onWalkthrough={() => setInquiry(walkthrough)} />
              ))}
            </div>
          </div>
        </section>

        <section id="services">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-3xl">
              <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">
                How I can help your business
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {services.map((service) => (
                <div key={service.title} className="depth-surface p-5 lg:p-8">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
                  <p className="mt-4 leading-7 text-slate-600">{service.description}</p>
                </div>
              ))}
            </div>
            <a href="#contact" className="mt-8 inline-flex items-center gap-2 font-semibold text-brand-700">Discuss my project <ArrowRight className="h-4 w-4" /></a>
          </div>
        </section>

        <section id="additional-work">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-10 text-3xl font-bold sm:text-4xl">Additional work</h2>
            <div className="grid gap-7 md:grid-cols-2">
              {additionalProjects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          </div>
        </section>

        <section id="about">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="about-panel max-w-3xl">
              <h2 className="text-3xl font-bold sm:text-4xl">About me and how I work</h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">I start by learning how your team works. Who prepares the quote? Who checks the booking? Those details help me choose the technology and decide what the people using it need to see.</p>
              <p className="mt-4 text-lg leading-8 text-slate-600">I’m a licensed electronics engineer. I use AI-assisted development alongside hands-on engineering, testing, and code review. My background also includes troubleshooting, documentation, technical support, and virtual assistant work.</p>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-3xl font-bold sm:text-4xl">Technical skills</h2>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {skillGroups.map((group) => (
                <div key={group.title} className="depth-surface p-6">
                  <div className="mb-5 flex items-center gap-3 text-brand-600">
                    {group.icon}
                    <h3 className="font-semibold text-slate-950">{group.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span key={skill} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 max-w-3xl">
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">My professional experience</h2>
              <p className="mt-4 text-lg leading-8 text-slate-300">
                I’ve worked in Android engineering, WordPress development, and full-stack web development.
              </p>
            </div>

            <a className="mb-8 inline-block font-semibold text-brand-200 underline" href="/assets/Von_Cedric_Fontanilla_Resume.pdf">Read My Resume (PDF)</a>
            <div className="experience-panel divide-y divide-white/20">
              {experienceItems.map((item, index) => (
                <details key={item.company} className="experience-entry" open={index === 0}>
                  <summary className="flex cursor-pointer items-center justify-between gap-5 py-6">
                    <div className="min-w-0">
                      <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                      <p className="text-lg font-semibold text-slate-100">{item.company}</p>
                      <p className="font-semibold text-brand-200">{item.period}</p>
                    </div>
                    <ChevronDown aria-hidden="true" className="experience-chevron size-5 shrink-0 text-brand-300" />
                  </summary>
                  <div className="pb-8">
                    <p className="max-w-3xl text-base leading-8 text-slate-200">
                      {item.summary}
                    </p>

                    <div className="mt-8">
                      <h4 className="font-bold text-white">Key Contributions</h4>
                      <ul className="mt-5 list-disc space-y-3 pl-6 text-base leading-7 text-slate-200">
                        {item.contributions.map((contribution) => (
                          <li key={contribution}>{contribution}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <h4 className="font-bold text-white">Technologies</h4>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {item.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="rounded-md bg-white/15 px-3 py-1.5 font-mono text-sm font-semibold text-white ring-1 ring-white/10"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h2 className="mt-3 text-3xl font-bold text-slate-950 sm:text-4xl">What would you like to work on?</h2>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-600">
                Tell me about your project, request a walkthrough, or share a role you’re hiring for.
              </p>
            </div>

            <div className="mx-auto grid max-w-5xl gap-6 grid-cols-1 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <div className="depth-surface p-5 lg:p-8">
                <h3 className="text-2xl font-bold text-slate-950">Get in Touch</h3>
                <p className="mt-4 leading-7 text-slate-600">
                  Prefer email? You can reach me directly or find my professional profiles below.
                </p>

                <div className="mt-8 space-y-5">
                  <a
                    href="mailto:vonfontanilla22@gmail.com"
                    className="flex items-center gap-4 rounded-xl p-2 text-slate-700 transition hover:bg-slate-50 hover:text-brand-700"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                      <Mail className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-semibold text-slate-950">Email</span>
                      <span className="break-all">vonfontanilla22@gmail.com</span>
                    </span>
                  </a>

                  <a
                    href="https://github.com/vFontanilla"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 rounded-xl p-2 text-slate-700 transition hover:bg-slate-50 hover:text-brand-700"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                      <Github className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-semibold text-slate-950">GitHub</span>
                      <span>vFontanilla</span>
                    </span>
                  </a>

                  <a
                    href="https://www.linkedin.com/in/von-cedric-fontanilla-9ba47327b/"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-4 rounded-xl p-2 text-slate-700 transition hover:bg-slate-50 hover:text-brand-700"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                      <Linkedin className="h-6 w-6" />
                    </span>
                    <span>
                      <span className="block font-semibold text-slate-950">LinkedIn</span>
                      <span>Von Cedric Fontanilla</span>
                    </span>
                  </a>
                </div>
              </div>

              <ContactForm inquiry={inquiry} onInquiryChange={setInquiry} />
            </div>
          </div>
        </section>
      </main>

      <footer className="portfolio-footer bg-ink py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 text-center sm:px-6 md:flex-row md:text-left lg:px-8">
          <div>
            <a href="#home" aria-label="VonDev homepage" className="inline-flex rounded-full">
              <img src="/assets/vondev-emblem.webp" alt="" width={64} height={64} />
            </a>
            <p className="mt-2 text-slate-400">Business-focused web development and technical support.</p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href="https://github.com/vFontanilla"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 transition hover:text-white"
              aria-label="Visit Von Cedric Fontanilla on GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://www.linkedin.com/in/von-cedric-fontanilla-9ba47327b/"
              target="_blank"
              rel="noreferrer"
              className="text-slate-400 transition hover:text-white"
              aria-label="Visit Von Cedric Fontanilla on LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="mailto:vonfontanilla22@gmail.com"
              className="text-slate-400 transition hover:text-white"
              aria-label="Email Von Cedric Fontanilla"
            >
              <Mail className="h-6 w-6" />
            </a>
          </div>

          <p className="text-sm text-slate-400">&copy; 2025 Von Cedric Fontanilla. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
