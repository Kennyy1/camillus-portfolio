import { profile } from "@/data/profile";

const SECTION_HEADINGS = new Set([
  "Professional Summary",
  "Research Interests",
  "Technical Skills",
  "Teaching Experience",
  "Research Experience",
  "Industry Experience",
  "Publications",
  "Conference Presentations",
  "Education",
  "Referees",
]);

type CvSection = {
  heading: string;
  lines: string[];
};

export type ParsedCv = {
  name: string;
  location: string;
  phones: string;
  emails: string;
  links: string;
  sections: CvSection[];
};

export function buildProfileCvData(): ParsedCv {
  return {
    name: profile.name,
    location: profile.location,
    phones: profile.contact.items
      .filter((item) => item.label.toLowerCase().includes("phone"))
      .map((item) => item.value)
      .join(" | "),
    emails: profile.contact.items
      .filter((item) => item.label.toLowerCase().includes("email"))
      .map((item) => item.value)
      .join(" | "),
    links: [
      "Roles: " + profile.roles.join(" | "),
      "Interests: " + profile.interests.join(" | "),
    ].join(" | "),
    sections: [
      {
        heading: "Professional Summary",
        lines: [profile.summary, profile.intro, "Availability: " + profile.availability],
      },
      {
        heading: "Research Interests",
        lines: profile.interests.map((interest) => "- " + interest),
      },
      {
        heading: "Technical Skills",
        lines: profile.skillGroups.flatMap((group) => [
          group.title + ": " + group.summary,
          "Tools: " + group.skills.join(", "),
        ]),
      },
      {
        heading: "Teaching Experience",
        lines: profile.experience
          .filter(
            (item) =>
              item.title.toLowerCase().includes("lecturer") ||
              item.responsibilities.some((responsibility) => responsibility.toLowerCase().includes("teaching")),
          )
          .map(
            (item) =>
              item.title + ", " + item.organization + " (" + item.period + "). " + item.responsibilities.join(" "),
          ),
      },
      {
        heading: "Research Experience",
        lines: [
          ...profile.experience
            .filter(
              (item) =>
                item.title.toLowerCase().includes("phd") || item.title.toLowerCase().includes("research"),
            )
            .map(
              (item) =>
                item.title + ", " + item.organization + " (" + item.period + "). " + item.responsibilities.join(" "),
            ),
          ...profile.projects
            .filter((project) => project.category === "Research")
            .map(
              (project) =>
                project.title + ". " + project.summary + " Outcome: " + project.outcome + " Stack: " + project.stack.join(", ") + ".",
            ),
        ],
      },
      {
        heading: "Industry Experience",
        lines: profile.experience
          .filter(
            (item) =>
              !(
                item.title.toLowerCase().includes("lecturer") ||
                item.title.toLowerCase().includes("phd") ||
                item.title.toLowerCase().includes("research assistant") ||
                item.responsibilities.some((responsibility) => responsibility.toLowerCase().includes("teaching"))
              ),
          )
          .map(
            (item) =>
              item.title + ", " + item.organization + " (" + item.period + "). " + item.responsibilities.join(" "),
          ),
      },
      {
        heading: "Selected Projects",
        lines: profile.projects.map(
          (project) =>
            project.title + " (" + project.category + "). " + project.summary + " Outcome: " + project.outcome + " Stack: " + project.stack.join(", ") + ".",
        ),
      },
      {
        heading: "Publications",
        lines: profile.publications.map(
          (publication) =>
            publication.authors +
            " (" +
            publication.year +
            "). " +
            publication.title +
            ". " +
            publication.journal +
            "." +
            (publication.href ? " " + publication.href : ""),
        ),
      },
      {
        heading: "Education",
        lines: profile.education.map(
          (item) =>
            item.title +
            ", " +
            item.institution +
            " (" +
            item.period +
            ")" +
            (item.detail ? " - " + item.detail : "") +
            ".",
        ),
      },
      {
        heading: "Referees",
        lines: ["Available upon request."],
      },
    ].filter((section) => section.lines.length > 0),
  };
}

export function parseProfileText(raw: string): ParsedCv {
  const lines = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);

  const [name = "", location = "", phones = "", emails = "", links = "", ...rest] = lines;

  const sections: CvSection[] = [];
  let currentSection: CvSection | null = null;

  for (const line of rest) {
    if (SECTION_HEADINGS.has(line)) {
      currentSection = {
        heading: line,
        lines: [],
      };
      sections.push(currentSection);
      continue;
    }

    if (!currentSection) {
      currentSection = {
        heading: "Profile",
        lines: [],
      };
      sections.push(currentSection);
    }

    currentSection.lines.push(cleanLine(line));
  }

  return {
    name: cleanLine(name),
    location: cleanLine(location),
    phones: cleanLine(stripLeadingEmoji(phones)),
    emails: cleanLine(stripLeadingEmoji(emails)),
    links: cleanLine(stripLeadingEmoji(links)),
    sections,
  };
}

function stripLeadingEmoji(line: string) {
  return line.replace(/^[^\p{L}\p{N}]+/u, "").trim();
}

function cleanLine(line: string) {
  return line
    .replace(/\t+/g, " ")
    .replace(/^•\s*/u, "- ")
    .replace(/\s{2,}/g, " ")
    .trim();
}
