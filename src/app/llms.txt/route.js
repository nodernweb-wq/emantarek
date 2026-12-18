import { getContent } from "@/lib/content";
export const dynamic = "force-static";
export async function GET() {
  const { SITE, SERVICES, SOCIALS } = await getContent();
  const t = `# ${SITE.name}\n> ${SITE.role}\n\n${SITE.description}\n\n## Services\n${SERVICES.items.map((s) => `- ${s.title}: ${s.text}`).join("\n")}\n\n## Links\n- ${SITE.url}\n${SOCIALS.map((s) => `- ${s.label}: ${s.url}`).join("\n")}\n`;
  return new Response(t, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
