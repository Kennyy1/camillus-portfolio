import { profile } from "@/data/profile";

const collaborationLabels = ["Academic partnerships", "Industry projects", "International collaboration"];

export function Hero() {
  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden pb-10 pt-8 sm:pt-10 lg:pb-18">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_18%,_rgba(28,72,104,0.2),_transparent_24%),radial-gradient(circle_at_82%_12%,_rgba(179,133,74,0.18),_transparent_20%),linear-gradient(180deg,rgba(250,247,241,0.78),rgba(240,233,222,0.22)_72%,transparent)]"
      />

      <div className="site-container grid gap-12 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.04fr)_minmax(390px,0.96fr)] lg:items-start lg:gap-16 lg:py-24">
        <div className="relative max-w-3xl">
          <p className="pill reveal-up">Research profile • Teaching portfolio • Engineering practice</p>
          <p className="reveal-up reveal-delay-1 mt-7 text-sm font-semibold tracking-[0.26em] text-[color:var(--accent-strong)] uppercase">
            {profile.roles.join(" • ")}
          </p>
          <h1 id="hero-title" className="hero-title reveal-up reveal-delay-2 mt-5 text-[color:var(--foreground)]">
            {profile.name}
          </h1>
          <p className="hero-copy reveal-up reveal-delay-3 mt-6 max-w-2xl">{profile.summary}</p>
          <p className="mt-7 max-w-2xl text-base leading-8 text-[color:var(--muted-foreground)] sm:text-[1.05rem]">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-2.5">
            {collaborationLabels.map((label) => (
              <span key={label} className="evidence-chip">
                {label}
              </span>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <a
              href="#research"
              className="primary-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
            >
              View publications <span aria-hidden="true">↗</span>
            </a>
            <a
              href="/cv.pdf"
              download="Camillus-Ekene-Njoku-CV.pdf"
              className="secondary-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
            >
              Download CV <span aria-hidden="true">↓</span>
            </a>
            <a
              href="#contact"
              className="secondary-link focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--background)]"
            >
              Discuss collaboration <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {profile.heroMetrics.map((metric) => (
              <article key={metric.label} className="evidence-panel reveal-up rounded-[1.55rem] p-5 reveal-delay-3">
                <p className="muted-label">Evidence</p>
                <p className="mt-3 font-serif text-3xl font-semibold text-[color:var(--foreground)]">{metric.value}</p>
                <p className="mt-2 text-sm font-semibold text-[color:var(--foreground)]">{metric.label}</p>
                <p className="mt-3 text-sm leading-6 text-[color:var(--muted-foreground)]">{metric.detail}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="reveal-up reveal-delay-2 relative">
          <div className="hero-shell glass-panel grid-glow rounded-[2.5rem] p-6 sm:p-8 lg:p-10">
            <span aria-hidden="true" className="hero-orb hero-orb-one" />
            <span aria-hidden="true" className="hero-orb hero-orb-two" />

            <div className="relative z-10 grid gap-6">
              <article className="dossier-panel rounded-[2rem] p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4 border-b border-[color:var(--border-soft)] pb-5">
                  <div>
                    <p className="muted-label">Profile focus</p>
                    <p className="mt-3 font-serif text-[1.9rem] leading-tight font-semibold text-[color:var(--foreground)]">
                      {profile.tagline}
                    </p>
                  </div>
                  <span className="dossier-badge">2026</span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[1.4rem] border border-[color:var(--border-soft)] bg-white/70 p-4">
                    <p className="muted-label">Base</p>
                    <p className="mt-2 text-sm font-semibold text-[color:var(--foreground)]">{profile.location}</p>
                  </div>
                  <div className="rounded-[1.4rem] border border-[color:var(--border-soft)] bg-white/70 p-4">
                    <p className="muted-label">Primary domains</p>
                    <p className="mt-2 text-sm font-semibold text-[color:var(--foreground)]">AI, security, software systems</p>
                  </div>
                </div>
              </article>

              <article className="rounded-[1.8rem] border border-[color:var(--border-soft)] bg-[color:var(--surface-dark)] p-6 text-[color:#f6f1e7] shadow-[0_20px_50px_rgba(18,33,45,0.24)]">
                <p className="muted-label text-[rgba(246,241,231,0.7)]">Collaboration note</p>
                <p className="mt-3 text-base leading-8 text-[rgba(246,241,231,0.92)]">{profile.availability}</p>
              </article>

              <div className="grid gap-4">
                {profile.collaborationTracks.map((track) => (
                  <article key={track.title} className="soft-panel rounded-[1.5rem] p-5">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="muted-label">{track.audience}</p>
                        <h2 className="mt-2 font-serif text-[1.35rem] font-semibold text-[color:var(--foreground)]">
                          {track.title}
                        </h2>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-7 text-[color:var(--muted-foreground)]">{track.summary}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
