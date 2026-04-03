import { SectionShell } from "@/components/home/section-shell";
import { profile } from "@/data/profile";

export function Experience() {
  return (
    <SectionShell
      id="experience"
      eyebrow="Experience"
      title="A career path shaped by classrooms, labs, and real operating environments."
      description="My experience connects academic instruction, applied research, software delivery, and technical operations in settings where clarity and reliability matter."
      tone="contrast"
    >
      <div className="grid gap-5">
        {profile.experience.map((item) => (
          <article
            key={item.title + item.organization}
            className="glass-panel lift-card grid gap-6 rounded-[1.8rem] p-6 sm:p-7 lg:grid-cols-[220px_minmax(0,1fr)]"
          >
            <div className="border-b border-[color:var(--border-soft)] pb-5 lg:border-b-0 lg:border-r lg:pb-0 lg:pr-7">
              <p className="muted-label">{item.period}</p>
              <p className="mt-4 text-sm leading-7 text-[color:var(--muted-foreground)] sm:text-base">
                {item.organization}
              </p>
            </div>
            <div>
              <h3 className="font-serif text-[1.65rem] font-semibold text-[color:var(--foreground)]">
                {item.title}
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm leading-7 text-[color:var(--muted-foreground)] sm:text-base">
                {item.responsibilities.map((responsibility) => (
                  <li key={responsibility} className="flex gap-3">
                    <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                    <span>{responsibility}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
