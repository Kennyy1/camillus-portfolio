import { profile } from "@/data/profile";

const navLinks = [
  { href: "#about", label: "Profile" },
  { href: "#research", label: "Research" },
  { href: "#skills", label: "Capabilities" },
  { href: "#experience", label: "Experience" },
  { href: "#education", label: "Education" },
  { href: "#projects", label: "Applied Work" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border-soft)] bg-[rgba(247,243,236,0.76)] backdrop-blur-2xl">
      <div className="site-container flex items-center justify-between gap-5 py-4.5 lg:py-5">
        <a
          href="#home"
          className="font-mono text-[0.72rem] font-semibold tracking-[0.3em] text-[color:var(--foreground)] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
        >
          {profile.name}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.95rem] font-semibold text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="secondary-link px-4.5 py-2.5 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
        >
          Collaborate <span aria-hidden="true">↗</span>
        </a>
      </div>

      <nav
        aria-label="Section shortcuts"
        className="site-container flex items-center gap-4 overflow-x-auto border-t border-[color:var(--border-soft)] py-3.5 text-sm lg:hidden"
      >
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="whitespace-nowrap font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  );
}
