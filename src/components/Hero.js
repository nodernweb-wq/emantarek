import Img from "./Img";
import Icon from "./Icon";
import MobileBar from "./MobileBar";

export default function Hero({ c }) {
  const { HERO: h, NAV, SITE } = c;
  return (
    <section aria-label="Home">
      {/* mobile */}
      <div className="lg:hidden">
        <MobileBar c={c} />
        <div className="panel mt-3 flex h-[calc(100svh-96px)] min-h-[560px] flex-col justify-end">
          <div className="photo-up absolute inset-0">
            <Img src={h.image} alt={h.alt} priority sizes="(max-width:1024px) 100vw, 1px" className="object-cover object-top" />
          </div>
          <div className="absolute inset-x-0 bottom-0 h-[62%] bg-gradient-to-t from-deep via-deep/90 to-transparent" />
          <div className="relative z-10 p-5 pb-4">
            <p style={{ "--d": ".6s" }} className="from-l inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 py-1.5 pl-2 pr-3 text-[10px] font-semibold uppercase tracking-[.12em] backdrop-blur"><span className="h-3.5 w-1 rounded-full bg-tan" />{h.badge}</p>
            <h1 style={{ "--d": ".75s" }} className="from-l mt-3 text-[32px] font-extrabold leading-[1.08] tracking-[-.02em]">{h.mTitle[0]} <span className="text-tan">{h.mTitle[1]} {h.mTitle[2]}</span></h1>
            <p style={{ "--d": ".9s" }} className="from-r mt-2 text-[13px] font-light text-white/75">{h.mText}</p>
            <div style={{ "--d": "1s" }} className="from-r mt-4 grid grid-cols-2 gap-2.5">
              <a href={h.mPrimary.href} className="grid h-12 place-items-center rounded-full border border-white/30 text-[14px] font-semibold">{h.mPrimary.label}</a>
              <a href={h.mSecondary.href} className="grid h-12 place-items-center rounded-full bg-white text-[14px] font-semibold text-ink">{h.mSecondary.label}</a>
            </div>
            <div style={{ "--d": "1.3s" }} className="fade-u mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-white/70"><span>{h.mMeta}</span><Icon n="chevD" className="bob h-4 w-4" /></div>
          </div>
        </div>
      </div>

      {/* desktop */}
      <div className="panel hidden h-[calc(100svh-32px)] min-h-[640px] flex-col px-9 pb-6 pt-7 lg:flex">
        <nav aria-label="Main" style={{ "--d": ".1s" }} className="fade-d relative z-20 grid grid-cols-[1fr_auto_1fr] items-center">
          <a href="#top" className="text-[19px] font-extrabold tracking-tight">{SITE.name}</a>
          <ul className="flex items-center gap-9 text-[14px] font-medium text-white/85">{NAV.map((n) => <li key={n.href}><a href={n.href} className="transition-colors hover:text-tan">{n.label}</a></li>)}</ul>
          <div className="flex justify-end"><a href={h.cta.href} className="btn btn-white py-1 pl-5 pr-1">{h.cta.label}<span className="dot h-8 w-8"><Icon n="arrowUR" className="h-4 w-4" /></span></a></div>
        </nav>

        <div className="pointer-events-none absolute bottom-0 left-1/2 top-[64px] z-0 aspect-[3/4] -translate-x-1/2">
          <div className="photo-up absolute inset-0"><Img src={h.image} alt={h.alt} priority sizes="(min-width:1024px) 70svh, 1px" className="object-cover object-bottom" /></div>
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[48%] bg-gradient-to-t from-deep/85 via-deep/30 to-transparent" />
        <div className="relative z-10 mt-auto grid grid-cols-[1fr_auto_1fr] items-end gap-6 pb-7">
          <div className="from-l" style={{ "--d": ".7s" }}>
            <p className="text-[17px] font-medium text-tan">{h.hello}</p>
            <h1 className="mt-2 text-[clamp(52px,6.8vw,80px)] font-extrabold leading-[.92] tracking-[-.03em]">{h.title[0]}<br />{h.title[1]}</h1>
            <p className="mt-3 text-[22px] font-semibold text-tan">{h.sub}</p>
          </div>
          <div className="w-[300px]" aria-hidden="true" />
          <div className="from-r max-w-[330px] justify-self-end" style={{ "--d": ".85s" }}>
            <p className="text-[22px] font-semibold leading-[1.25]">{h.tagline.join(" ")}</p>
            <p className="mt-3 text-[14px] font-light leading-[1.6] text-white/75">{h.text}</p>
          </div>
        </div>

        <ul className="relative z-10 grid grid-cols-5 gap-4 border-t border-white/15 pt-5">
          {h.highlights.map((x, i) => <li key={x.n} className="fade-u" style={{ "--d": `${1.1 + i * 0.08}s` }}><p className="text-[12px] font-semibold text-tan">{x.n}</p><p className="mt-1 text-[13px] font-semibold leading-tight">{x.label}</p></li>)}
        </ul>
        <a href="#about" style={{ "--d": "1.6s" }} className="fade-u relative z-10 mx-auto mt-4 flex items-center gap-2 text-[12px] font-medium text-white/80">{h.scroll}<Icon n="arrowD" className="bob h-3.5 w-3.5" /></a>
      </div>
    </section>
  );
}
