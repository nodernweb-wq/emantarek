import SocialIcon from "./SocialIcon";

export default function Contact({ c }) {
  const { CTA: t, CONTACT, SOCIALS } = c;

  const waHref = CONTACT.whatsapp
    ? `${CONTACT.whatsapp}${
        CONTACT.whatsappText
          ? `?text=${encodeURIComponent(CONTACT.whatsappText)}`
          : ""
      }`
    : null;

  return (
    <section
      id="contact"
      aria-labelledby="ct-h"
      className="panel cv px-6 py-14 text-center md:py-20"
    >
      <span className="pill">{t.badge}</span>
      <h2
        id="ct-h"
        className="mx-auto mt-5 max-w-[640px] text-[36px] font-extrabold leading-[1.05] tracking-[-.02em] md:text-[56px]"
      >
        {t.title[0]}
        <br />
        {t.title[1]}
      </h2>
      <p className="mx-auto mt-4 max-w-[440px] text-[15px] font-light text-white/75">
        {t.text}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-tan"
          >
            {t.button}
            <span className="grid h-9 w-9 place-items-center rounded-full bg-wine2 text-tan">
              <SocialIcon n="whatsapp" className="h-4 w-4" />
            </span>
          </a>
        )}
        {SOCIALS.map((s, i) => (
          <a
            key={`${s.icon}-${i}`}
            href={s.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={s.label}
            className="circle h-12 w-12"
          >
            <SocialIcon n={s.icon} className="h-5 w-5" />
          </a>
        ))}
      </div>
    </section>
  );
}