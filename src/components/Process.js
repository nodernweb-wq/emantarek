export default function Process({ c }) {
  const { PROCESS: p } = c;
  return (
    <section aria-labelledby="proc-h" className="panel cv p-6 md:p-9 lg:p-10">
      <span className="pill">{p.badge}</span><h2 id="proc-h" className="h2 mt-4">{p.title}</h2>
      <ol className="mt-8 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {p.steps.map((s, i) => (
          <li key={s.title} className="rv rounded-[22px] border border-white/10 bg-white/[.06] p-5 backdrop-blur-sm">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-tan text-[14px] font-extrabold text-wine2">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-10 text-[19px] font-bold">{s.title}</h3><p className="mt-1.5 text-[14px] font-light text-white/70">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
