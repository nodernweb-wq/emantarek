import Icon from "./Icon";

export default function Services({ c }) {
  const { SERVICES: s } = c;
  return (
    <section id="services" aria-labelledby="svc-h" className="panel cv p-6 md:p-9 lg:p-10">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div><span className="pill">{s.badge}</span><h2 id="svc-h" className="h2 mt-4">{s.title}</h2></div>
        <p className="max-w-[360px] text-[14px] font-light leading-[1.6] text-white/75">{s.text}</p>
      </div>
      <ul className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-6">
        {s.items.map((it, i) => (
          <li key={it.title} className={`rv flex min-h-[190px] flex-col justify-between rounded-[22px] border border-white/10 bg-white/[.06] p-5 backdrop-blur-sm lg:col-span-2 ${i > 2 ? "lg:col-span-3" : ""} ${i === 4 ? "sm:col-span-2" : ""}`}>
            <div className="flex items-start justify-between"><span className="text-[13px] font-semibold text-tan">#{String(i + 1).padStart(2, "0")}</span><span className="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-tan"><Icon n={it.icon} className="h-5 w-5" /></span></div>
            <div><h3 className="text-[19px] font-bold leading-tight">{it.title}</h3><p className="mt-1.5 text-[14px] font-light text-white/70">{it.text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}
