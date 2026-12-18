import Icon from "./Icon";
import SocialIcon from "./SocialIcon";

export default function Footer({ c }) {
  const { SITE, NAV, SOCIALS, CONTACT } = c;
  return (
    <footer className="rounded-[28px] bg-sand px-6 py-7">
      <div className="flex flex-col items-center justify-between gap-5 md:flex-row">
        <p className="text-[18px] font-extrabold">{SITE.name}</p>
        <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-[13px] font-medium">{NAV.map((n) => <li key={n.href}><a href={n.href} className="hover:text-wine">{n.label}</a></li>)}</ul>
        {/* <div className="flex gap-2">
          {SOCIALS.map((s) => <a key={s.icon} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white"><SocialIcon n={s.icon} className="h-4 w-4" /></a>)}
          <a href={`mailto:${CONTACT.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full bg-ink text-white"><Icon n="mail" className="h-4 w-4" /></a>
        </div> */}
      </div>
      {/* <p className="mt-5 text-center text-[12px] text-mute">{SITE.copyright}</p> */}
    </footer>
  );
}
