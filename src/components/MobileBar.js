"use client";
import { useState } from "react";
import Icon from "./Icon";

export default function MobileBar({ c }) {
  const [open, setOpen] = useState(false);
  const { SITE, NAV } = c;
  return (
    <header className="relative flex items-center justify-between px-1 py-2">
      <a href="#top" className="leading-tight"><span className="block text-[17px] font-extrabold">{SITE.name}</span><span className="block text-[10px] font-medium uppercase tracking-[.12em] text-mute">{SITE.role}</span></a>
      <button type="button" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white"><Icon n={open ? "close" : "menu"} className="h-5 w-5" /></button>
      {open && (
        <ul className="absolute right-0 top-14 z-30 w-56 overflow-hidden rounded-2xl bg-ink p-2 text-white shadow-xl">
          {NAV.map((n) => <li key={n.href}><a href={n.href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 text-[15px] font-medium hover:bg-white/10">{n.label}</a></li>)}
        </ul>
      )}
    </header>
  );
}
