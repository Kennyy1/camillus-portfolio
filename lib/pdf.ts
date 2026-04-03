type PdfPage = {
  content: string;
};

const PAGE_WIDTH = 595.28;
const PAGE_HEIGHT = 841.89;
const LEFT_MARGIN = 52;
const RIGHT_MARGIN = 52;
const TOP_MARGIN = 56;
const BOTTOM_MARGIN = 48;
const BODY_FONT_SIZE = 10.5;
const BODY_LEADING = 15;
const HEADING_FONT_SIZE = 12.5;
const HEADER_FONT_SIZE = 21;
const SUBHEADER_FONT_SIZE = 10.5;

type TextLine = {
  text: string;
  size?: number;
  leading?: number;
  bold?: boolean;
  gapBefore?: number;
};

export function createCvPdf(lines: TextLine[]) {
  const pages = paginateLines(lines);
  return buildPdfDocument(pages);
}

function paginateLines(lines: TextLine[]) {
  const pages: PdfPage[] = [];
  let currentPage: string[] = [];
  let cursorY = PAGE_HEIGHT - TOP_MARGIN;

  for (const line of lines) {
    const fontSize = line.size ?? BODY_FONT_SIZE;
    const leading = line.leading ?? BODY_LEADING;
    const gapBefore = line.gapBefore ?? 0;
    const wrappedLines = wrapText(line.text, fontSize);
    const blockHeight = gapBefore + wrappedLines.length * leading;

    if (currentPage.length > 0 && cursorY - blockHeight < BOTTOM_MARGIN) {
      pages.push({ content: currentPage.join("\n") });
      currentPage = [];
      cursorY = PAGE_HEIGHT - TOP_MARGIN;
    }

    cursorY -= gapBefore;

    for (const wrappedLine of wrappedLines) {
      currentPage.push(renderTextLine(wrappedLine, cursorY, fontSize, line.bold));
      cursorY -= leading;
    }
  }

  if (currentPage.length > 0) {
    pages.push({ content: currentPage.join("\n") });
  }

  return pages;
}

function wrapText(text: string, fontSize: number) {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (estimateTextWidth(candidate, fontSize) <= PAGE_WIDTH - LEFT_MARGIN - RIGHT_MARGIN) {
      current = candidate;
      continue;
    }

    if (current) {
      lines.push(current);
    }

    current = word;
  }

  if (current) {
    lines.push(current);
  }

  return lines.length > 0 ? lines : [""];
}

function estimateTextWidth(text: string, fontSize: number) {
  return text.length * fontSize * 0.52;
}

function renderTextLine(text: string, y: number, fontSize: number, bold?: boolean) {
  const font = bold ? "/F2" : "/F1";
  return [
    "BT",
    `${font} ${fontSize} Tf`,
    `1 0 0 1 ${LEFT_MARGIN} ${round(y)} Tm`,
    `(${escapePdfText(text)}) Tj`,
    "ET",
  ].join("\n");
}

function buildPdfDocument(pages: PdfPage[]) {
  const objects: string[] = [];

  objects.push("<< /Type /Catalog /Pages 2 0 R >>");

  const pageRefs = pages.map((_, index) => `${3 + index} 0 R`).join(" ");
  objects.push(`<< /Type /Pages /Count ${pages.length} /Kids [${pageRefs}] >>`);

  const pageObjectStart = objects.length + 1;
  const contentObjectStart = pageObjectStart + pages.length;
  const fontObjectStart = contentObjectStart + pages.length;

  for (let index = 0; index < pages.length; index += 1) {
    objects.push(
      [
        "<< /Type /Page",
        "/Parent 2 0 R",
        `/MediaBox [0 0 ${PAGE_WIDTH} ${PAGE_HEIGHT}]`,
        `/Contents ${contentObjectStart + index} 0 R`,
        `/Resources << /Font << /F1 ${fontObjectStart} 0 R /F2 ${fontObjectStart + 1} 0 R >> >>`,
        ">>",
      ].join(" "),
    );
  }

  for (const page of pages) {
    const stream = page.content;
    objects.push(`<< /Length ${Buffer.byteLength(stream, "utf8")} >>\nstream\n${stream}\nendstream`);
  }

  objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  objects.push("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>");

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(pdf, "utf8"));
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });

  const xrefOffset = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";

  for (const offset of offsets.slice(1)) {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }

  pdf += [
    "trailer",
    `<< /Size ${objects.length + 1} /Root 1 0 R >>`,
    "startxref",
    `${xrefOffset}`,
    "%%EOF",
  ].join("\n");

  return Buffer.from(pdf, "utf8");
}

function escapePdfText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

function round(value: number) {
  return Number(value.toFixed(2));
}

export function buildCvTextLines(input: {
  name: string;
  location: string;
  phones: string;
  emails: string;
  links: string;
  sections: { heading: string; lines: string[] }[];
}): TextLine[] {
  const lines: TextLine[] = [
    {
      text: input.name,
      size: HEADER_FONT_SIZE,
      leading: 24,
      bold: true,
    },
    {
      text: input.location,
      size: SUBHEADER_FONT_SIZE,
      leading: 14,
    },
    {
      text: input.phones,
      size: SUBHEADER_FONT_SIZE,
      leading: 14,
    },
    {
      text: input.emails,
      size: SUBHEADER_FONT_SIZE,
      leading: 14,
    },
    {
      text: input.links,
      size: SUBHEADER_FONT_SIZE,
      leading: 18,
    },
  ];

  for (const section of input.sections) {
    lines.push({
      text: section.heading.toUpperCase(),
      size: HEADING_FONT_SIZE,
      leading: 17,
      bold: true,
      gapBefore: 8,
    });

    for (const entry of section.lines) {
      lines.push({
        text: entry,
        size: BODY_FONT_SIZE,
        leading: BODY_LEADING,
      });
    }
  }

  return lines;
}
