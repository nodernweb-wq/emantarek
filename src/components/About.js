import Img from "./Img";
import Icon from "./Icon";

export default function About({ c }) {
  const { ABOUT: a } = c;
  return (
    <section
      id="about"
      aria-labelledby="about-h"
      className="cv grid items-center gap-8 rounded-[28px] px-2 py-8 md:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)] md:gap-12 lg:px-8 lg:py-14"
    >
      <div className="rv relative mx-auto aspect-square w-full max-w-[340px] p-3">
        {/* الإطار المنقّط */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-dashed border-[#e0533d]"
        />
        {/* الصورة الدايرية */}
        <div className="relative h-full w-full overflow-hidden rounded-full bg-sand2">
          <Img
            src={a.image}
            alt={a.alt}
            sizes="(max-width:768px) 80vw, 340px"
            className="object-cover object-top"
          />
        </div>
      </div>
      <div className="rv">
        <span className="pill">{a.badge}</span>
        <h2 id="about-h" className="h2 mt-4">
          {a.title}
        </h2>
        <p className="mt-4 max-w-[520px] text-[16px] font-light leading-[1.7] text-mute">
          {a.text}
        </p>
        {a.stats?.length > 0 && (
          <ul className="mt-6 flex flex-wrap gap-3">
            {a.stats.map((s) => (
              <li
                key={s.label}
                className="min-w-[110px] flex-1 rounded-2xl border border-black/5 bg-sand/60 px-4 py-3 text-center sm:flex-none"
              >
                <div className="font-serif text-[28px] leading-none text-wine">
                  {s.value}
                </div>
                <div className="mt-1.5 text-[13px]">{s.label}</div>
              </li>
            ))}
          </ul>
        )}
        <a href={a.button.href} className="btn btn-dark mt-7">
          {a.button.label}
          <span className="dot">
            <Icon n="arrowUR" className="h-4 w-4" />
          </span>
        </a>
      </div>
    </section>
  );
}
