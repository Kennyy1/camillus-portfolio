import { buildProfileCvData } from "@/lib/cv";
import { buildCvTextLines, createCvPdf } from "@/lib/pdf";

export const runtime = "nodejs";

export async function GET() {
  const cv = buildProfileCvData();
  const pdf = createCvPdf(buildCvTextLines(cv));

  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Camillus-Ekene-Njoku-CV.pdf"',
      "Content-Length": String(pdf.byteLength),
      "Cache-Control": "no-store",
    },
  });
}
