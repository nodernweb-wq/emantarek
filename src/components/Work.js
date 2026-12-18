import Img from "./Img";
import WorkSection from "./WorkSection";
import Icon from "./Icon";

export default function Work({ c }) {
  const { WORK: w } = c;
  const cards = w.items.map((it, i) => ({
    id: it.id, cat: it.cat, video: it.video || "", title: it.title || "",
    node: (
      <div className={`relative h-full w-full ${i % 2 ? "glass alt" : "glass"}`}>
        <Img src={it.cover} alt={it.title || "Video cover"} sizes="(max-width:640px) 46vw, 240px" className="object-cover" />
        <span className="absolute inset-0 grid place-items-center"><span className="grid h-14 w-14 place-items-center rounded-full bg-white/95 text-wine shadow-lg transition-transform group-hover:scale-110"><Icon n="play" className="ml-0.5 h-5 w-5" /></span></span>
      </div>
    ),
  }));
  return (
    <section id="work" aria-labelledby="work-h" className="cv px-1 py-6 lg:px-6 lg:py-10">
      <WorkSection w={{ badge: w.badge, title: w.title, allLabel: w.allLabel, initial: w.initial, more: w.more, less: w.less, filters: w.filters }} cards={cards} />
    </section>
  );
}
