const P = {
  check: <><path d="M12 3l2.3 1.6 2.8-.2 1 2.6 2.3 1.7-.9 2.7.9 2.7-2.3 1.7-1 2.6-2.8-.2L12 21l-2.3-1.6-2.8.2-1-2.6L3.6 15.3l.9-2.7-.9-2.7 2.3-1.7 1-2.6 2.8.2z" /><path d="M8.7 12.2l2.3 2.3 4.3-4.6" /></>,
  video: <><rect x="3" y="6.5" width="12.5" height="11" rx="2.5" /><path d="M15.5 10.5l5-2.8v8.6l-5-2.8z" /></>,
  store: <><path d="M4 9l1.2-4.5h13.6L20 9" /><path d="M4 9v10.5h16V9" /><path d="M4 9c0 1.6 1.2 2.7 2.7 2.7S9.3 10.600 9.300 9c0 1.600 1.100 2.700 2.700 2.700s2.700-1.100 2.700-2.700c0 1.600 1.100 2.700 2.700 2.700S20 10.600 20 9" /><path d="M9.500 19.500v-4h5v4" /></>,
  building: <><path d="M5 20.500V4.500h9v16" /><path d="M14 9.500h5v11" /><path d="M8 8h3M8 11.500h3M8 15h3M16 13h1M16 16.500h1M3 20.500h18" /></>,
  handshake: <><path d="M3 11l3.500-3.500 4 1.500 2.500-1.500 4.500 1.500L21 11" /><path d="M3 11l5.500 6c.8.8 2 .8 2.800 0l.7-.7M21 11l-5 5.500M13 14l1.500 1.500M10.500 12l3 3" /><path d="M17 18l-1.500-1.500" /></>,
  arrowUR: <path d="M7 17L17 7M8.500 7H17v8.500" />,
  arrowR: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowD: <path d="M12 5v14M6 13l6 6 6-6" />,
  chevD: <path d="M6 9.500l6 6 6-6" />,
  mail: <><rect x="3" y="5.500" width="18" height="13" rx="2.500" /><path d="M3.500 7l8.500 6.500L20.500 7" /></>,
  menu: <path d="M4 7.500h16M4 12h16M4 16.500h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  globe: <><circle cx="12" cy="12" r="8.500" /><path d="M3.500 12h17M12 3.500v17" /></>,
  camera: <><rect x="4" y="4" width="16" height="16" rx="4.500" /><circle cx="12" cy="12" r="3.600" /><circle cx="16.800" cy="7.200" r=".6" fill="currentColor" /></>,
  triangle: <path d="M12 4.500L20.500 19h-17z" />,
  spark: <path d="M12 3c.8 4.600 2.400 6.200 7 7-4.600.8-6.200 2.400-7 7-.8-4.600-2.400-6.200-7-7 4.600-.8 6.200-2.400 7-7z" />,
  rings: <><circle cx="9" cy="12" r="4.500" /><circle cx="15" cy="12" r="4.500" /></>,
};

export default function Icon({ n, className = "h-5 w-5" }) {
  if (n === "play") return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" /></svg>;
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>;
}
