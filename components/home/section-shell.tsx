import type { ReactNode } from "react";

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  tone?: "default" | "contrast";
  aside?: ReactNode;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  tone = "default",
  aside,
}: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={tone === "contrast"
        ? "section-panel bg-[linear-gradient(180deg,rgba(236,228,216,0.72),rgba(251,247,241,0.78))]"
        : "section-panel bg-[linear-gradient(180deg,rgba(248,243,235,0.44),rgba(255,252,247,0.9))]"
      }
    >
      <div className="site-container py-22 sm:py-28 lg:py-32">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between lg:gap-16">
          <div className="max-w-3xl">
            <p className="section-kicker">{eyebrow}</p>
            <h2 id={`${id}-title`} className="section-heading mt-6 text-[color:var(--foreground)]">
              {title}
            </h2>
            {description ? <p className="section-copy mt-7">{description}</p> : null}
          </div>
          {aside ? <div className="max-w-md">{aside}</div> : null}
        </div>

        <div className="mt-16 sm:mt-18 lg:mt-20">{children}</div>
      </div>
    </section>
  );
}
