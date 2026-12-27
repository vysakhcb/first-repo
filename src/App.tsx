import { useState, type ReactNode } from "react";
import { Link } from "react-router";

const ArrowUpRight = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M5 19 19 5M8 5h11v11"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ArrowDown = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 4v16m0 0 6-6m-6 6-6-6"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const MenuIcon = ({ open }: { open: boolean }) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {open ? (
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    ) : (
      <path
        d="M4 7h16M4 12h16M4 17h16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    )}
  </svg>
);

const Check = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m5 12 4 4L19 6"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const navItems = ["About", "Projects", "Skills", "Contact"];

const projects = [
  {
    number: "01",
    title: "Enterprise IAM & Governance",
    description:
      "Guided complex SSO/SAML and SCIM implementations across Azure, Okta, ADFS, Duo and Ping Identity—turning high-stakes escalations into durable customer outcomes.",
    image:
      "https://images.unsplash.com/photo-1644088379091-d574269d422f?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200&h=800",
    alt: "Abstract blue network of connected points",
    tags: ["SSO / SAML", "SCIM", "IAM"],
  },
  {
    number: "02",
    title: "Data-led Root Cause Analysis",
    description:
      "Used SQL in Snowflake, API testing in Postman and log analysis to isolate recurring issues, validate authentication flows and give engineering actionable evidence.",
    image:
      "https://images.unsplash.com/photo-1792164559462-425260f43099?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200&h=800",
    alt: "Dark geometric server infrastructure",
    tags: ["Snowflake", "Postman", "RCA"],
  },
  {
    number: "03",
    title: "Support Excellence Programme",
    description:
      "Mentored 15 specialists, authored knowledge resources and redesigned escalation workflows—lifting first-contact resolution while reducing complaint lifecycle time.",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&q=85&w=1200&h=800",
    alt: "Technical team collaborating around a laptop",
    tags: ["Mentorship", "Enablement", "Process"],
  },
];

const skillGroups = [
  {
    index: "01",
    title: "Identity & Access",
    items: [
      "SSO & SAML",
      "SCIM & Directory Integration",
      "OAuth & LDAP",
      "MFA & certificate validation",
    ],
  },
  {
    index: "02",
    title: "Cloud & Platforms",
    items: [
      "Google Cloud Platform",
      "Azure / Entra ID",
      "Okta, ADFS & Ping Identity",
      "Smartsheet & Airtable",
    ],
  },
  {
    index: "03",
    title: "Technical Toolkit",
    items: ["SQL & Snowflake", "Postman & REST APIs", "OpenSearch / Kibana", "Python, Git & Linux"],
  },
  {
    index: "04",
    title: "Leadership",
    items: [
      "Escalation management",
      "Root cause analysis",
      "Team mentorship",
      "Knowledge development",
    ],
  },
];

function SectionLabel({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`section-label ${light ? "text-white/50" : "text-[#6d6d67]"}`}>
      <span className={light ? "bg-[#c9ff52]" : "bg-[#17221a]"} />
      {children}
    </div>
  );
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f3f2eb] text-[#17221a]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#17221a]/10 bg-[#f3f2eb]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            onClick={closeMenu}
            className="flex items-center gap-3"
            aria-label="Vysakh C B, home"
          >
            <span className="grid size-9 place-items-center rounded-full bg-[#17221a] text-xs font-bold tracking-wider text-white">
              VC
            </span>
            <span className="text-sm font-semibold tracking-[-0.01em]">Vysakh C B</span>
          </a>

          <nav
            className="hidden items-center gap-6 lg:flex xl:gap-9"
            aria-label="Primary navigation"
          >
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link text-sm">
                {item}
              </a>
            ))}
            <Link to="/recommendations" className="nav-link text-sm">
              Recommendations
            </Link>
          </nav>

          <a
            href="mailto:vysakh.cb99@gmail.com"
            className="hidden items-center gap-2 rounded-full bg-[#52745b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#63866c] lg:flex"
          >
            Let’s talk <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-[#17221a]/20 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        {menuOpen && (
          <nav
            className="border-t border-[#17221a]/10 bg-[#f3f2eb] px-5 py-5 lg:hidden"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={closeMenu}
                className="flex items-center justify-between border-b border-[#17221a]/10 py-4 text-lg font-medium"
              >
                {item} <ArrowUpRight size={17} />
              </a>
            ))}
            <Link
              to="/recommendations"
              onClick={closeMenu}
              className="flex items-center justify-between border-b border-[#17221a]/10 py-4 text-lg font-medium"
            >
              Recommendations <ArrowUpRight size={17} />
            </Link>
          </nav>
        )}
      </header>

      <main>
        <section
          id="home"
          className="relative flex min-h-[760px] items-center overflow-hidden px-5 pb-14 pt-32 sm:px-8 lg:px-12 lg:pt-28"
        >
          <div className="pointer-events-none absolute -right-24 top-28 size-[430px] rounded-full border border-[#17221a]/10 lg:size-[620px]" />
          <div className="pointer-events-none absolute -right-4 top-48 size-[270px] rounded-full border border-[#17221a]/10 lg:right-20 lg:size-[400px]" />

          <div className="mx-auto grid w-full max-w-[1380px] items-center gap-16 lg:grid-cols-[1.12fr_.88fr] lg:gap-12">
            <div className="relative z-10">
              <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-[#17221a]/15 bg-white/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em]">
                <span className="size-2 rounded-full bg-[#62a46d] shadow-[0_0_0_4px_rgba(98,164,109,.14)]" />
                Available for meaningful work
              </div>

              <h1 className="max-w-[850px] text-[clamp(3.4rem,7.2vw,7.5rem)] font-semibold leading-[.89] tracking-[-0.065em]">
                Solving complex
                <span className="mt-1 block font-serif font-normal italic tracking-[-0.04em] text-[#476f52]">
                  technical problems.
                </span>
              </h1>

              <div className="mt-10 flex max-w-[760px] flex-col gap-8 border-t border-[#17221a]/20 pt-7 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-[530px] text-base leading-7 text-[#5b625c] sm:text-lg">
                  I’m Vysakh, a Technical Quality Engineer and enterprise support specialist with
                  10+ years of experience making complex SaaS systems feel clear, reliable and
                  human.
                </p>
                <a
                  href="#projects"
                  className="group flex shrink-0 items-center gap-3 text-sm font-semibold"
                >
                  View my work
                  <span className="grid size-11 place-items-center rounded-full border border-[#17221a]/25 transition group-hover:bg-[#17221a] group-hover:text-white">
                    <ArrowDown />
                  </span>
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[520px] lg:justify-self-end">
              <div className="absolute -left-8 top-20 z-20 hidden rounded-2xl bg-[#c9ff52] px-5 py-4 shadow-xl shadow-black/10 sm:block">
                <strong className="block text-2xl tracking-[-0.04em]">98%</strong>
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Customer satisfaction
                </span>
              </div>
              <div className="portrait-frame relative ml-auto aspect-[4/4.7] w-[88%] overflow-hidden bg-[#dce2d8]">
                <img
                  src="/vysakh-headshot.jpg"
                  alt="Portrait of Vysakh C B"
                  className="h-full w-full scale-[1.02] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#17221a]/30 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-white">
                  <div>
                    <span className="block text-xs uppercase tracking-[0.16em] text-white/70">
                      Based in
                    </span>
                    <strong className="mt-1 block text-base">Wokingham, UK</strong>
                  </div>
                  <span className="grid size-11 place-items-center rounded-full border border-white/40 bg-black/10 backdrop-blur-md">
                    <ArrowUpRight />
                  </span>
                </div>
              </div>
              <div className="absolute -bottom-8 right-[70%] z-20 rounded-2xl bg-[#17221a] px-5 py-4 text-white sm:right-[75%]">
                <strong className="block text-2xl tracking-[-0.04em]">10+</strong>
                <span className="whitespace-nowrap text-xs text-white/60">Years in support</span>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-white px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-[1380px]">
            <div className="grid gap-12 lg:grid-cols-[.42fr_1fr] lg:gap-20">
              <div>
                <SectionLabel>About me</SectionLabel>
              </div>
              <div>
                <h2 className="max-w-[960px] text-4xl font-medium leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  I bring clarity to the space between{" "}
                  <span className="font-serif font-normal italic text-[#52745b]">
                    customers, products and engineering.
                  </span>
                </h2>
                <div className="mt-14 grid gap-8 border-t border-[#17221a]/15 pt-8 md:grid-cols-2">
                  <p className="text-base leading-7 text-[#626862]">
                    Today, I work as a Technical Quality Engineer at Figma, where I own complex
                    customer issues, sharpen bug diagnosis and translate support trends into
                    actionable product feedback.
                  </p>
                  <p className="text-base leading-7 text-[#626862]">
                    My background spans enterprise IAM, SaaS governance, data investigation and
                    technical enablement. I pair deep analysis with thoughtful communication so
                    teams move forward with confidence.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-20 grid overflow-hidden rounded-[28px] border border-[#17221a]/10 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ["2,718+", "Cases managed"],
                ["98%", "CSAT achieved"],
                ["Top 5%", "Quality rating"],
                ["9", "Industry certifications"],
              ].map(([value, label], index) => (
                <div
                  key={label}
                  className={`bg-[#f3f2eb] p-7 lg:p-9 ${index > 0 ? "border-t border-[#17221a]/10 sm:border-l sm:border-t-0" : ""} ${index === 2 ? "sm:border-l-0 sm:border-t lg:border-l lg:border-t-0" : ""}`}
                >
                  <strong className="block text-4xl font-semibold tracking-[-0.05em] lg:text-5xl">
                    {value}
                  </strong>
                  <span className="mt-3 block text-sm text-[#6a706b]">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-[1380px]">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <SectionLabel>Selected impact</SectionLabel>
                <h2 className="mt-6 text-5xl font-medium tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                  Work that{" "}
                  <span className="font-serif font-normal italic text-[#52745b]">
                    moves things forward.
                  </span>
                </h2>
              </div>
              <p className="max-w-[380px] text-sm leading-6 text-[#687069]">
                A selection of the systems, workflows and customer challenges I’ve helped transform.
              </p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.number}
                  className="project-card group overflow-hidden rounded-[24px] border border-[#17221a]/10 bg-white"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.alt}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-[#f3f2eb] px-3 py-1.5 text-xs font-bold">
                      {project.number}
                    </span>
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-semibold leading-tight tracking-[-0.035em]">
                        {project.title}
                      </h3>
                      <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#17221a]/15 transition group-hover:bg-[#c9ff52]">
                        <ArrowUpRight size={17} />
                      </span>
                    </div>
                    <p className="mt-5 text-sm leading-6 text-[#646a65]">{project.description}</p>
                    <div className="mt-7 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[#17221a]/12 px-3 py-1.5 text-xs text-[#535a54]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="skills"
          className="bg-[#17221a] px-5 py-24 text-white sm:px-8 lg:px-12 lg:py-32"
        >
          <div className="mx-auto max-w-[1380px]">
            <div className="grid gap-12 lg:grid-cols-[.62fr_1fr] lg:gap-24">
              <div>
                <SectionLabel light>Capabilities</SectionLabel>
                <h2 className="mt-7 text-5xl font-medium leading-[.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                  Deep expertise,
                  <span className="block font-serif font-normal italic text-[#c9ff52]">
                    human approach.
                  </span>
                </h2>
                <p className="mt-8 max-w-[470px] text-base leading-7 text-white/55">
                  Technical depth matters most when it helps people. My toolkit combines platform
                  expertise, analytical discipline and clear communication.
                </p>
                <a
                  href="/Vysakh-CB-Resume.pdf"
                  download
                  className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#c9ff52] px-6 py-3.5 text-sm font-bold text-[#17221a] transition hover:bg-white"
                >
                  Download resume <ArrowDown />
                </a>
              </div>

              <div className="border-t border-white/15">
                {skillGroups.map((group) => (
                  <div
                    key={group.index}
                    className="grid gap-5 border-b border-white/15 py-8 sm:grid-cols-[70px_1fr_1.15fr] sm:py-9"
                  >
                    <span className="text-xs font-semibold text-[#c9ff52]">{group.index}</span>
                    <h3 className="text-xl font-semibold tracking-[-0.02em]">{group.title}</h3>
                    <ul className="grid gap-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-sm text-white/60">
                          <span className="text-[#c9ff52]">
                            <Check />
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-24 border-t border-white/15 pt-14">
              <SectionLabel light>Career path</SectionLabel>
              <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[
                  ["2026 — Now", "Technical Quality Engineer", "Figma"],
                  ["2023 — 2026", "Senior Escalation Specialist", "Smartsheet"],
                  ["2022 — 2023", "Technical Support Engineer", "Smartsheet"],
                  ["2020 — 2022", "Helpdesk Technician", "DXC Technology"],
                ].map(([date, role, company]) => (
                  <div
                    key={role}
                    className="rounded-2xl border border-white/12 bg-white/[.035] p-6"
                  >
                    <span className="text-xs font-semibold text-[#c9ff52]">{date}</span>
                    <h3 className="mt-6 text-lg font-semibold leading-snug">{role}</h3>
                    <p className="mt-2 text-sm text-white/45">{company}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          id="contact"
          className="relative overflow-hidden bg-[#c9ff52] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
        >
          <div className="pointer-events-none absolute -bottom-52 -right-36 size-[540px] rounded-full border border-[#17221a]/15" />
          <div className="pointer-events-none absolute -bottom-32 -right-16 size-[360px] rounded-full border border-[#17221a]/15" />
          <div className="relative mx-auto max-w-[1380px]">
            <SectionLabel>Contact</SectionLabel>
            <div className="mt-8 grid items-end gap-12 lg:grid-cols-[1fr_auto]">
              <div>
                <h2 className="max-w-[950px] text-[clamp(3.3rem,7.5vw,7.3rem)] font-semibold leading-[.9] tracking-[-0.065em]">
                  Have a challenge?
                  <span className="block font-serif font-normal italic">Let’s solve it.</span>
                </h2>
                <p className="mt-8 max-w-[560px] text-base leading-7 text-[#334137]">
                  I’m always open to thoughtful conversations about technical quality, customer
                  experience and the systems that connect them.
                </p>
              </div>
              <a
                href="mailto:vysakh.cb99@gmail.com"
                className="group grid size-32 place-items-center rounded-full bg-[#17221a] text-white transition hover:scale-105 sm:size-40"
                aria-label="Email Vysakh"
              >
                <span className="flex flex-col items-center gap-2 text-sm font-semibold">
                  Get in touch
                  <ArrowUpRight size={23} />
                </span>
              </a>
            </div>

            <footer className="mt-24 flex flex-col gap-6 border-t border-[#17221a]/20 pt-7 text-sm sm:flex-row sm:items-center sm:justify-between">
              <span>© {new Date().getFullYear()} Vysakh C B</span>
              <div className="flex flex-wrap gap-6 font-medium">
                <a href="mailto:vysakh.cb99@gmail.com" className="hover:underline">
                  Email
                </a>
                <a
                  href="https://www.linkedin.com/in/vysakhcb/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  LinkedIn
                </a>
                <Link to="/recommendations" className="hover:underline">
                  Recommendations
                </Link>
                <a
                  href="/Vysakh-CB-Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  Resume
                </a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
