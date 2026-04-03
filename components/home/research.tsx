import { SectionShell } from "@/components/home/section-shell";
import { profile } from "@/data/profile";

const latestPublicationYear = profile.publications.reduce(
  (latest, publication) => Math.max(latest, Number.parseInt(publication.year, 10)),
  0,
);

export function Research() {
  return (
    <SectionShell
      id="research"
      eyebrow="Research"
      title="Peer-reviewed publications in intelligent systems, predictive modelling, and secure computing."
      description="Selected publications that demonstrate research continuity across wireless security, fraud verification, DDoS detection, and applied health prediction."
      aside={
        <div className="rounded-[1.8rem] border border-[color:var(--border-soft)] bg-[color:var(--surface-dark)] p-6 text-[color:#f6f1e7] shadow-[0_20px_50px_rgba(21,34,49,0.18)]">
          <p className="muted-label text-[rgba(246,241,231,0.7)]">Research record</p>
          <p className="mt-3 font-serif text-4xl font-semibold text-white">{profile.publications.length}</p>
          <p className="mt-3 text-sm leading-7 text-[rgba(246,241,231,0.84)]">
            Featured journal publications with the latest listed output in {latestPublicationYear}.
          </p>
        </div>
      }
    >
      <div className="grid gap-5 md:grid-cols-2">
        {profile.publications.map((item) => (
          <article key={item.title} className="glass-panel publication-card lift-card flex h-full flex-col rounded-[1.9rem] p-6 sm:p-7">
            <div className="flex items-center justify-between gap-4">
              <p className="muted-label">Publication</p>
              <span className="dossier-badge">{item.year}</span>
            </div>
            <h3 className="mt-5 font-serif text-[1.6rem] leading-tight font-semibold text-[color:var(--foreground)]">
              {item.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[color:var(--muted-foreground)] sm:text-base">
              {item.authors}
            </p>
            <div className="mt-6 rounded-[1.35rem] border border-[color:var(--border-soft)] bg-white/60 p-4">
              <p className="muted-label">Journal</p>
              <p className="mt-3 text-sm leading-7 font-medium text-[color:var(--foreground)] sm:text-base">
                {item.journal}
              </p>
            </div>
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="secondary-link mt-7 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
              >
                Read publication
              </a>
            ) : null}
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
