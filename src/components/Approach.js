export default function Approach({ c }) {
  const { APPROACH: a } = c;
  return (
    <section aria-labelledby="app-h" className="cv px-1 py-6 lg:px-6 lg:py-10">
      <span className="pill">{a.badge}</span><h2 id="app-h" className="h2 mt-4">{a.title}</h2>
      <ul className="mt-8 grid gap-3.5 md:grid-cols-3">
        {a.items.map((it, i) => (
          <li key={it.title} className="rv flex min-h-[250px] flex-col justify-between rounded-[24px] bg-sand p-6">
            <div><h3 className="text-[22px] font-extrabold">{it.title}</h3><p className="mt-2 text-[14.5px] font-light leading-[1.65] text-mute">{it.text}</p></div>
            <span className="mt-8 grid h-10 w-10 place-items-center rounded-full bg-wine text-[13px] font-bold text-white">{String(i + 1).padStart(2, "0")}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
