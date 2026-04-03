import { SectionShell } from "@/components/home/section-shell";
import { profile } from "@/data/profile";

export function Skills() {
  return (
    <SectionShell
      id="skills"
      eyebrow="Capabilities"
      title="Capability areas that support teaching, applied research, and production-minded software work."
      description="The profile is intentionally broad enough for collaboration across academia and industry, but specific enough to show where deep technical value is strongest."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {profile.skillGroups.map((group) => (
          <article key={group.title} className="glass-panel lift-card rounded-[1.9rem] p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="muted-label">Capability area</p>
                <h3 className="mt-3 font-serif text-[1.6rem] font-semibold text-[color:var(--foreground)]">
                  {group.title}
                </h3>
              </div>
              <span className="rounded-full border border-[color:var(--border-soft)] bg-white/70 px-3 py-1 text-xs font-semibold tracking-[0.14em] text-[color:var(--muted-foreground)] uppercase">
                {group.skills.length} focus areas
              </span>
            </div>
            <p className="mt-5 min-h-24 text-sm leading-7 text-[color:var(--muted-foreground)] sm:text-base">
              {group.summary}
            </p>
            <div className="mt-7 flex flex-wrap gap-2.5">
              {group.skills.map((skill) => (
                <span key={skill} className="chip">
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
