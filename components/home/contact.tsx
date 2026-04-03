import { SectionShell } from "@/components/home/section-shell";
import { profile } from "@/data/profile";

const collaborationTopics = [
  "Research collaboration",
  "Academic partnerships",
  "Visiting lectures and seminars",
  "Applied AI and software initiatives",
];

export function Contact() {
  return (
    <SectionShell
      id="contact"
      eyebrow="Contact"
      title="Open to conversations that connect research, teaching, and institutional impact."
      description={profile.contact.description}
      tone="contrast"
    >
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <article className="glass-panel rounded-[2.2rem] p-7 sm:p-10">
          <p className="muted-label">Get in touch</p>
          <h3 className="mt-4 font-serif text-[2.15rem] font-semibold text-[color:var(--foreground)] sm:text-[2.5rem]">
            {profile.name}
          </h3>
          <p className="mt-6 max-w-xl text-base leading-8 text-[color:var(--muted-foreground)] sm:text-[1.05rem]">
            {profile.contact.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2.5">
            {collaborationTopics.map((topic) => (
              <span key={topic} className="evidence-chip">
                {topic}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <a
              href="mailto:camillusnjoku@gmail.com"
              className="primary-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
            >
              Email Camillus <span aria-hidden="true">↗</span>
            </a>
            <a
              href="/cv.pdf"
              download="Camillus-Ekene-Njoku-CV.pdf"
              className="secondary-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
            >
              Download CV <span aria-hidden="true">↓</span>
            </a>
          </div>
        </article>

        <div className="grid gap-4 sm:grid-cols-2">
          {profile.contact.items.map((item) => {
            const content = (
              <>
                <p className="muted-label">{item.label}</p>
                <p className="mt-3 font-serif text-[1.35rem] font-semibold text-[color:var(--foreground)] break-words">
                  {item.value}
                </p>
              </>
            );

            return item.href ? (
              <a
                key={item.label}
                href={item.href}
                className="soft-panel lift-card rounded-[1.7rem] p-5 sm:p-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
              >
                {content}
              </a>
            ) : (
              <div key={item.label} className="soft-panel rounded-[1.7rem] p-5 sm:p-6">
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
