import { getContent } from "@/lib/content";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import About from "@/components/About";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Approach from "@/components/Approach";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const MAP = { hero: Hero, clients: Clients, about: About, services: Services, work: Work, process: Process, approach: Approach, contact: Contact };

export default async function Page() {
  const c = await getContent();
  return (
    <main id="top" className="mx-auto max-w-[1280px] space-y-4 p-3 sm:p-4 lg:space-y-5">
      {c.SECTIONS.filter((s) => s.on && MAP[s.id]).map((s) => { const S = MAP[s.id]; return <S key={s.id} c={c} />; })}
      <Footer c={c} />
    </main>
  );
}
