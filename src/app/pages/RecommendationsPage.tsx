import { useState } from "react";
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

const recommendations = [
  {
    quote:
      "I highly recommend Vysakh. He worked with our tech support team and proved to be the most reliable person I know. Vysakh has an incredible work ethic, deep technical knowledge, and a true passion for his work. No matter how complex the issue, he was always available to help and support the team. Any company would be incredibly lucky to have him!",
    name: "Carmelina Modica Amore",
    role: "Account Executive Enterprise",
    initials: "CA",
  },
  {
    quote:
      "I had the pleasure of working closely with Vysakh on a high-stakes implementation for one of my most strategic global accounts. Facing significant technical complexities that threatened both build timelines and user adoption, Vysakh stepped in as more than just support - he was a true consultant. He has a rare ability to untangle deep technical frustrations while remaining incredibly responsive and composed under pressure. His expertise didn't just solve a ticket; it secured a long-term partnership. Any team would be lucky to have his technical brilliance and collaborative spirit!",
    name: "Maria Simonsen",
    role: "AI & Collaborative Work Management · Smartsheet",
    initials: "MS",
  },
  {
    quote:
      "I had the pleasure of working with Vysakh - what truly sets him apart is his dedication to the team. He possesses a rare willingness to assist whenever and wherever he is needed, consistently going above and beyond his core responsibilities. His collaborative mindset makes him a go-to resource for complex issues and a joy to work with. I learned so much from him. I would gladly work with Vysakh again in a heartbeat!",
    name: "Sonia (Kannengiesser) Birchley",
    role: "Senior Customer Success Leader · Enterprise SaaS",
    initials: "SB",
  },
  {
    quote:
      "I have worked with Vysakh on multiple occasions over the years, and he remains my #1 go-to for technical escalations. What sets him apart isn't just his technical ability (which is top-tier) but his speed and constant willingness to jump in and help. He has a natural knack for building rapport and trust with customers, making even the most difficult resolutions seem seamless. Vysakh is a true team-player and a massive asset to the organisation.",
    name: "Alexander Peek",
    role: "Senior Commercial Account Executive · ex Smartsheet",
    initials: "AP",
  },
  {
    quote:
      "Vyshak was my senior at DXC technology, it was great working with him as he helped me a lot to learn the process well, as he is very good at technical and has lot of knowledge on IT. You can reach out to him for anything anytime and he will help you with easiest solution for complicated task!",
    name: "Shabnam Sabu",
    role: "Compliance Professional · KYC/AML · Trust & Safety",
    initials: "SS",
  },
];

export default function RecommendationsPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f3f2eb] text-[#17221a]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#17221a]/10 bg-[#f3f2eb]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link to="/" className="flex items-center gap-3" aria-label="Vysakh C B, return home">
            <span className="grid size-9 place-items-center rounded-full bg-[#17221a] text-xs font-bold tracking-wider text-white">
              VC
            </span>
            <span className="text-sm font-semibold tracking-[-0.01em]">Vysakh C B</span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary navigation">
            <Link to="/" className="nav-link text-sm">
              Home
            </Link>
            <a href="/#projects" className="nav-link text-sm">
              Projects
            </a>
            <a href="/#skills" className="nav-link text-sm">
              Skills
            </a>
            <span className="text-sm font-semibold text-[#52745b]" aria-current="page">
              Recommendations
            </span>
          </nav>

          <a
            href="mailto:vysakh.cb99@gmail.com"
            className="hidden items-center gap-2 rounded-full bg-[#52745b] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#63866c] md:flex"
          >
            Let’s talk <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-[#17221a]/20 md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>

        {menuOpen && (
          <nav
            className="border-t border-[#17221a]/10 bg-[#f3f2eb] px-5 py-5 md:hidden"
            aria-label="Mobile navigation"
          >
            <Link
              to="/"
              className="flex items-center justify-between border-b border-[#17221a]/10 py-4 text-lg font-medium"
            >
              Home <ArrowUpRight size={17} />
            </Link>
            <a
              href="/#projects"
              className="flex items-center justify-between border-b border-[#17221a]/10 py-4 text-lg font-medium"
            >
              Projects <ArrowUpRight size={17} />
            </a>
            <a
              href="/#contact"
              className="flex items-center justify-between border-b border-[#17221a]/10 py-4 text-lg font-medium"
            >
              Contact <ArrowUpRight size={17} />
            </a>
          </nav>
        )}
      </header>

      <main className="px-5 pb-24 pt-32 sm:px-8 lg:px-12 lg:pb-32 lg:pt-40">
        <div className="mx-auto max-w-[1380px]">
          <div className="grid gap-10 border-b border-[#17221a]/15 pb-14 lg:grid-cols-[.42fr_1fr] lg:gap-20">
            <div className="section-label text-[#6d6d67]">
              <span className="bg-[#17221a]" />
              Recommendations
            </div>
            <div>
              <h1 className="max-w-[930px] text-[clamp(3.4rem,7vw,7rem)] font-medium leading-[.92] tracking-[-0.06em]">
                Words from people{" "}
                <span className="font-serif font-normal italic text-[#52745b]">
                  I’ve worked with.
                </span>
              </h1>
              <div className="mt-9 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-[580px] text-base leading-7 text-[#626862]">
                  Colleagues and partners reflecting on technical leadership, collaboration and
                  customer impact across enterprise support.
                </p>
                <a
                  href="https://www.linkedin.com/in/vysakhcb/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex shrink-0 items-center gap-2 text-sm font-semibold"
                >
                  Verify on LinkedIn
                  <span className="grid size-9 place-items-center rounded-full border border-[#17221a]/20 transition group-hover:bg-[#17221a] group-hover:text-white">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {recommendations.map((recommendation, index) => (
              <blockquote
                key={recommendation.name}
                className={`flex h-full flex-col rounded-[24px] border border-[#17221a]/10 p-6 sm:p-8 ${
                  index === 1 ? "bg-[#dce8de] lg:row-span-2" : "bg-white"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="font-serif text-6xl leading-none text-[#52745b]/35"
                >
                  “
                </span>
                <p
                  className={`-mt-2 leading-7 tracking-[-0.01em] text-[#3f4741] ${
                    index === 1 ? "text-lg sm:text-xl sm:leading-8" : "text-base"
                  }`}
                >
                  {recommendation.quote}
                </p>
                <footer className="mt-8 flex items-center gap-4 border-t border-[#17221a]/10 pt-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[#17221a] text-xs font-bold tracking-wider text-white">
                    {recommendation.initials}
                  </span>
                  <cite className="not-italic">
                    <strong className="block text-sm">{recommendation.name}</strong>
                    <span className="mt-1 block text-xs leading-5 text-[#687069]">
                      {recommendation.role}
                    </span>
                  </cite>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </main>

      <footer className="bg-[#17221a] px-5 py-8 text-white sm:px-8 lg:px-12">
        <div className="mx-auto flex max-w-[1380px] flex-col gap-5 text-sm sm:flex-row sm:items-center sm:justify-between">
          <span className="text-white/55">© {new Date().getFullYear()} Vysakh C B</span>
          <div className="flex gap-6">
            <Link to="/" className="hover:underline">
              Home
            </Link>
            <a
              href="https://www.linkedin.com/in/vysakhcb/"
              target="_blank"
              rel="noreferrer"
              className="hover:underline"
            >
              LinkedIn
            </a>
            <a href="mailto:vysakh.cb99@gmail.com" className="hover:underline">
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
