import { SectionShell } from "@/components/home/section-shell";
import { profile } from "@/data/profile";

export function About() {
  return (
    <SectionShell
      id="about"
      eyebrow="Profile"
      title={profile.about.title}
      description={profile.about.description}
      tone="contrast"
      aside={
        <div className="glass-panel rounded-[1.9rem] p-6 sm:p-7">
          <p className="muted-label">Research interests</p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {profile.interests.map((interest) => (
              <span key={interest} className="chip">
                {interest}
              </span>
            ))}
          </div>
        </div>
      }
    >
      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] xl:items-start">
        <article className="glass-panel rounded-[2.2rem] p-7 sm:p-10">
          <p className="font-serif text-[2rem] leading-[1.38] text-[color:var(--foreground)] sm:text-[2.25rem]">
            {profile.intro}
          </p>
          <div className="mt-8 space-y-5 text-base leading-8 text-[color:var(--muted-foreground)] sm:text-[1.02rem]">
            {profile.about.narrative.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </article>

        <div className="section-stack">
          {profile.about.highlights.map((item) => (
            <article key={item.title} className="soft-panel lift-card rounded-[1.8rem] p-6 sm:p-7">
              <p className="muted-label">Strength</p>
              <h3 className="mt-3 font-serif text-[1.62rem] font-semibold text-[color:var(--foreground)]">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[color:var(--muted-foreground)] sm:text-base">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {profile.collaborationTracks.map((track) => (
          <article key={track.title} className="glass-panel lift-card rounded-[1.9rem] p-6 sm:p-7">
            <p className="muted-label">{track.audience}</p>
            <h3 className="mt-3 font-serif text-[1.6rem] font-semibold text-[color:var(--foreground)]">
              {track.title}
            </h3>
            <p className="mt-4 text-sm leading-7 text-[color:var(--muted-foreground)] sm:text-base">
              {track.summary}
            </p>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-[color:var(--foreground-soft)]">
              {track.points.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-[color:var(--accent)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
