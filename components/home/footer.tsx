import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="section-panel bg-[rgba(255,251,245,0.74)]">
      <div className="site-container flex flex-col gap-3 py-10 text-sm text-[color:var(--muted-foreground)] md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-serif text-lg font-semibold text-[color:var(--foreground)]">{profile.name}</p>
          <p className="mt-1">{profile.tagline}</p>
        </div>
        <p>{profile.roles.join(", ")} based in {profile.location}</p>
      </div>
    </footer>
  );
}
