import Icon from "./Icon";
import Img from "./Img";

const REPEAT = 4; // زوّده لو عندك لوجوهات قليلة أو شاشات عريضة

export default function Clients({ c }) {
  const { CLIENTS: k } = c;
  const half = Array.from({ length: REPEAT }, () => k.items).flat();
  const row = [...half, ...half];

  return (
    <section aria-label={k.label} className="cv py-5">
      <p className="text-center text-[12px] font-bold uppercase tracking-[.2em] text-mute">
        {k.label}
      </p>
      <div className="mq-wrap mt-5 overflow-hidden">
        <ul
          className="mq gap-3 pr-3"
          style={{ "--mq-d": `${k.items.length * REPEAT * 4}s` }}
        >
          {row.map((b, i) => (
            <li
              key={i}
              aria-hidden={i >= k.items.length || undefined}
              className="flex shrink-0 items-center gap-2 rounded-full bg-sand px-3.5 py-2.5 text-[15px] font-bold tracking-wide"
            >
              {b.logo ? (
                <span className="relative h-8 w-8">
                  <Img
                    src={b.logo}
                    alt=""
                    sizes="32px"
                    className="object-contain"
                  />
                </span>
              ) : (
                <Icon n={b.icon} className="h-5 w-5 text-wine" />
              )}
              {b.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
