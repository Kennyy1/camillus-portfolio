import { SectionShell } from "@/components/home/section-shell";
import { profile } from "@/data/profile";

export function Projects() {
  return (
    <SectionShell
      id="projects"
      eyebrow="Applied Work"
      title="Selected work spanning research, teaching, and software delivery."
      description="A concise cross-section of projects that show how the portfolio translates research and classroom expertise into practical outcomes."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {profile.projects.map((project) => {
          const projectHref =
            "href" in project && typeof project.href === "string" ? project.href : undefined;

          return (
            <article key={project.title} className="glass-panel lift-card flex h-full flex-col rounded-[2rem] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-full border border-[color:var(--border-soft)] bg-[color:var(--accent-soft)] px-3 py-1 text-[0.72rem] font-semibold tracking-[0.18em] text-[color:var(--accent-strong)] uppercase">
                  {project.category}
                </span>
                {projectHref ? (
                  <a
                    href={projectHref}
                    className="text-sm font-semibold text-[color:var(--foreground)] hover:text-[color:var(--accent-strong)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
                  >
                    Open link
                  </a>
                ) : null}
              </div>

              <h3 className="mt-6 font-serif text-[1.75rem] leading-tight font-semibold text-[color:var(--foreground)]">
                {project.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[color:var(--muted-foreground)] sm:text-base">
                {project.summary}
              </p>

              <div className="mt-7 rounded-[1.5rem] border border-[color:var(--border-soft)] bg-white/50 p-5">
                <p className="muted-label">Why it matters</p>
                <p className="mt-3 text-sm leading-7 font-medium text-[color:var(--foreground)] sm:text-base">
                  {project.outcome}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap gap-2.5">
                {project.stack.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
