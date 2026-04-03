import { SectionShell } from "@/components/home/section-shell";
import { profile } from "@/data/profile";

export function Education() {
  return (
    <SectionShell
      id="education"
      eyebrow="Education"
      title="Academic training that supports advanced systems thinking."
      description="My education reflects long-term investment in computer engineering, software systems, and intelligent computing across undergraduate and postgraduate study."
    >
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {profile.education.map((item) => (
          <article key={item.title + item.institution} className="glass-panel lift-card rounded-[1.7rem] p-6 sm:p-7">
            <p className="muted-label">{item.period}</p>
            <h3 className="mt-4 font-serif text-[1.5rem] leading-tight font-semibold text-[color:var(--foreground)]">
              {item.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[color:var(--muted-foreground)] sm:text-base">
              {item.institution}
            </p>
            {item.detail ? (
              <p className="mt-5 inline-flex rounded-full border border-[color:var(--border-soft)] bg-white/60 px-4 py-2 text-sm font-semibold text-[color:var(--foreground)]">
                {item.detail}
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
