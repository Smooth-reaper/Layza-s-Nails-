import { useState } from 'react'
import type { ReactNode } from 'react'

const studioLocalPhone = '0736315639'
const studioPhone = `27${studioLocalPhone.slice(1)}`
const studioDisplayPhone = studioLocalPhone.replace(/^(\d{3})(\d{3})(\d{4})$/, '$1 $2 $3')
const tiktok = 'https://www.tiktok.com/@layzasekgobela1'
const bookingMessage = "Hi Layza, I'd like to book a nail appointment"
const navigation = [['gallery', 'Gallery'], ['services', 'Services'], ['prices', 'Prices'], ['booking', 'How booking works'], ['reviews', 'Reviews'], ['faq', 'FAQ'], ['contact', 'Contact']]
const services = [
  { name: 'Gel overlay', slug: 'gel-overlay', icon: 'drop', detail: 'A glossy gel finish over your natural nails.', request: 'a gel overlay' },
  { name: 'Acrylic full set', slug: 'acrylic-full-set', icon: 'hand', detail: 'Acrylic extensions shaped to suit your style.', request: 'an acrylic full set' },
  { name: 'Stiletto and almond shapes', slug: 'stiletto-and-almond-shapes', icon: 'diamond', detail: 'Go for a sharp point or a softer almond shape.', request: 'stiletto or almond nails' },
  { name: '3D nail art', slug: '3d-nail-art', icon: 'flower', detail: 'Raised flowers, bows and little details that stand out.', request: '3D nail art' },
  { name: 'French tips', slug: 'french-tips', icon: 'moon', detail: 'A classic French finish or a colourful twist.', request: 'French tips' },
  { name: 'Infills and refills', slug: 'infills-and-refills', icon: 'refresh', detail: 'Refresh your set as your natural nails grow.', request: 'an infill or refill' },
  { name: 'Soak-off and removal', slug: 'soak-off-and-removal', icon: 'shield', detail: 'Have your existing gel or acrylic set removed.', request: 'a soak-off or removal' },
]
const gallery = [
  { title: 'Pink French & 3D bow', alt: 'Pink French tips with a raised pink bow', src: '', gallerySrc: 'pink-french-bow.webp', colour: 'bg-[#f5d7df]' },
  { title: 'Cherry red & pink marble', alt: 'Glossy red stiletto nails with a pink marble accent', gallerySrc: 'cherry-pink-marble.webp', colour: 'bg-[#efc5ce]' },
  { title: 'Pink 3D florals', alt: 'Glossy pointed nails with a raised pink flower', gallerySrc: 'pink-3d-flower.webp', colour: 'bg-[#f8e1e2]' },
  { title: 'Red florals, gold & pearls', alt: 'Red floral line art with gold chrome and pearl accents', gallerySrc: 'red-florals-pearls.webp', colour: 'bg-[#eed1d5]' },
]
const prices = [['Gel overlay', 'R[XX]'], ['Acrylic set', 'R[XX]'], ['Nail art', 'from R[XX]'], ['Infills', 'R[XX]'], ['Removal', 'R[XX]']]
const faqs = [
  ['How long does a set take?', '[APPOINTMENT LENGTH TO CONFIRM]. Let Layza know what you’d like when you book so she can confirm how much time to allow.'],
  ['How long does it last?', '[TYPICAL WEAR TIME TO CONFIRM]. It can depend on the service and how you care for your nails.'],
  ['Do you do removals?', 'Yes. Ask for a soak-off or removal when you book, and let Layza know what’s on your nails.'],
  ['Can I bring a picture of the style I want?', 'Yes. Send a photo on WhatsApp when you book so Layza can see the look you’re after.'],
  ['How do I pay?', '[PAYMENT METHODS TO CONFIRM]. Layza will share the deposit and payment details when you book.'],
]

function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    spark: <><path d="M12 2c0 6-4 10-10 10 6 0 10 4 10 10 0-6 4-10 10-10-6 0-10-4-10-10Z"/><path d="M19 2v5m-2.5-2.5h5"/></>,
    whatsapp: <><path d="M20.5 11.7a8.5 8.5 0 0 1-12.8 7.4L3 20.4l1.3-4.6a8.5 8.5 0 1 1 16.2-4.1Z"/><path d="M9.1 8.1c-.7-.8-1.7.6-1.5 1.6.5 2.7 3.2 5.2 5.8 5.8.9.2 2.6-.7 2.1-1.5-.4-.5-1.7-1.2-2.1-1.2s-.6.8-1 .8c-.8-.1-2.7-2-2.8-2.7 0-.4.6-.7.5-1.1l-1-1.7Z"/></>,
    arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
    outward: <path d="M6 18 18 6M7 6h11v11"/>,
    down: <path d="M6 9l6 6 6-6"/>,
    plus: <path d="M12 5v14M5 12h14"/>,
    menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    home: <><path d="m3 10 9-7 9 7M5 9v12h14V9"/><path d="M9.2 14a1.6 1.6 0 0 1 2.8-.9 1.6 1.6 0 0 1 2.8.9c0 1.2-1.5 2.5-2.8 3.6-1.3-1.1-2.8-2.4-2.8-3.6Z"/></>,
    shield: <><path d="m12 2 8 3v6c0 5-3 8-8 11-5-3-8-6-8-11V5l8-3Z"/><path d="m8.5 11.5 2.5 2.5 4.5-4.5"/></>,
    chat: <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.7-4a8.5 8.5 0 1 1 15.3-4.5ZM8 11.5h.1m4.4 0h.1m4.4 0h.1"/>,
    photo: <><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9" r="1.5"/><path d="m3 17 5-4 4 3 4-6 5 5"/></>,
    tiktok: <path d="M13.5 3v12.4a4.3 4.3 0 1 1-4.3-4.3m4.3-8.1c.7 3 2.4 4.7 5.5 5.3v3.2c-2.3-.2-4.1-1.1-5.5-2.4"/>,
    drop: <path d="M12 2c-2.5 4-7 8.8-7 13a7 7 0 0 0 14 0c0-4.2-4.5-9-7-13Zm-3 13.2a3 3 0 0 0 2 2.8"/>,
    hand: <path d="M8 13V6a1.5 1.5 0 0 1 3 0v5-7a1.5 1.5 0 0 1 3 0v7-5a1.5 1.5 0 0 1 3 0v6-3a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1c-2 0-3.7-1-5-2.5l-3-3.8a1.6 1.6 0 0 1 2.4-2.1L8 14"/>,
    diamond: <path d="m12 22-9-12 4-6h10l4 6-9 12ZM3 10h18M9 4l-1 6 4 12 4-12-1-6"/>,
    flower: <path d="M12 9c-5-8-10 1-3 3-7 2-2 11 3 3 5 8 10-1 3-3 7-2 2-11-3-3Zm0 3h.01"/>,
    moon: <path d="M21 14a9.2 9.2 0 0 1-11-11A9.2 9.2 0 1 0 21 14Z"/>,
    refresh: <path d="M20 7v5h-5M4 17v-5h5m11 0a8 8 0 0 0-14-5m-2 5a8 8 0 0 0 14 5"/>,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
    clock: <><circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/></>,
    phone: <path d="M8 3H5a2 2 0 0 0-2 2c0 8.8 7.2 16 16 16a2 2 0 0 0 2-2v-3l-5-2-2 2c-2.8-1.1-4.9-3.2-6-6l2-2-2-5Z"/>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">{paths[name]}</svg>
}

function StudioArtwork() {
  return (
    <svg viewBox="0 0 600 540" preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="art-bg" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#f8dce3"/><stop offset="1" stopColor="#e9a7b9"/></linearGradient>
        <radialGradient id="art-arch" cx=".36" cy=".28" r=".82"><stop stopColor="#fff4ef"/><stop offset=".63" stopColor="#f6cdd7"/><stop offset="1" stopColor="#e5a6b9"/></radialGradient>
        <linearGradient id="art-glass" x2="1" y2=".14"><stop stopColor="#81102d"/><stop offset=".11" stopColor="#a31242"/><stop offset=".25" stopColor="#ec5485"/><stop offset=".43" stopColor="#c71c54"/><stop offset=".72" stopColor="#a70e3f"/><stop offset=".88" stopColor="#710725"/><stop offset="1" stopColor="#ac214c"/></linearGradient>
        <linearGradient id="art-cap" x2="1" y2=".05"><stop stopColor="#620b25"/><stop offset=".19" stopColor="#9b2447"/><stop offset=".3" stopColor="#d05c7e"/><stop offset=".44" stopColor="#9c2a4a"/><stop offset=".84" stopColor="#5b1028"/><stop offset="1" stopColor="#822240"/></linearGradient>
        <linearGradient id="art-ribbon" x1=".13" y1=".14" x2=".86" y2=".91"><stop stopColor="#a82f59"/><stop offset=".24" stopColor="#ed85a4"/><stop offset=".45" stopColor="#ffd5dd"/><stop offset=".55" stopColor="#f7a3bd"/><stop offset=".8" stopColor="#cb4b75"/><stop offset="1" stopColor="#922849"/></linearGradient>
        <linearGradient id="art-label" x2="1" y2=".16"><stop stopColor="#f8c8d0"/><stop offset=".38" stopColor="#fff0e8"/><stop offset="1" stopColor="#e5a2b3"/></linearGradient>
        <radialGradient id="art-petal" cx=".35" cy=".3" r=".74"><stop stopColor="#fff5f1"/><stop offset=".55" stopColor="#f6a8bb"/><stop offset=".84" stopColor="#d75c84"/><stop offset="1" stopColor="#a62c54"/></radialGradient>
        <radialGradient id="art-pearl" cx=".31" cy=".24" r=".72"><stop stopColor="#fffdf6"/><stop offset=".56" stopColor="#f8d2da"/><stop offset="1" stopColor="#c16e8b"/></radialGradient>
        <filter id="art-blur"><feGaussianBlur stdDeviation="15"/></filter>
        <filter id="art-shadow" x="-50%" width="220%" y="-50%" height="220%"><feDropShadow dx="5" dy="13" stdDeviation="11" floodColor="#761637" floodOpacity=".3"/></filter>
        <path id="art-flower-petal" d="M0 5C-15-4-25-36-9-49 9-60 25-37 16-14 12-4 6 3 0 5Z"/>
      </defs>
      <path fill="url(#art-bg)" d="M0 0h600v540H0z"/>
      <path d="M111 505V243a190 190 0 0 1 380 0v262Z" fill="url(#art-arch)" stroke="#fff4f1" strokeOpacity=".85"/>
      <path d="M127 504V245a174 174 0 0 1 348 0v259" fill="none" stroke="#fff4f1" strokeOpacity=".66"/>
      <path d="M0 428c170-75 386-54 600-114v226H0Z" fill="#ecb0c1" opacity=".54"/>
      <path d="M0 467c215-89 436-20 600-87M0 490c200-75 419-18 600-83" fill="none" stroke="#fbe0e5" opacity=".65"/>
      <g fill="#fff7ee"><path d="M468 105c2 16 7 22 22 24-15 2-20 8-22 24-2-16-7-22-22-24 15-2 20-8 22-24ZM488 159c1 8 4 11 12 12-8 1-11 4-12 12-1-8-4-11-12-12 8-1 11-4 12-12ZM165 189c2 11 5 15 16 17-11 1-14 5-16 16-1-11-5-15-16-16 11-2 15-6 16-17Z"/></g>
      <ellipse cx="319" cy="443" rx="174" ry="30" fill="#93334e" opacity=".31" filter="url(#art-blur)"/>
      <g transform="translate(301 294) rotate(-13)" filter="url(#art-shadow)">
        <rect x="-37" y="-159" width="74" height="115" rx="9" fill="url(#art-cap)" stroke="#86213e"/>
        <ellipse cy="-152" rx="34" ry="5.5" fill="#b75770" opacity=".7"/>
        <path d="M-24-144v85M-19-144v87" stroke="#f09bb1" strokeOpacity=".37" strokeWidth="2" strokeLinecap="round"/>
        <path d="M-36-57h72v22h-72Z" fill="#6e1230"/>
        <path d="M-37-45h74c4 14 13 17 29 23 20 8 26 18 26 42v93c0 21-12 32-33 33H-59c-21-1-33-12-33-33V20c0-24 6-34 26-42 16-6 25-9 29-23Z" fill="url(#art-glass)" stroke="#971039" strokeWidth="2"/>
        <path d="M-75 23v76c0 16 5 24 12 28M-63-12c8-5 15-8 21-16" fill="none" stroke="#ff9ab5" strokeWidth="4" strokeLinecap="round" opacity=".63"/>
        <path d="M-73 123c11 9 36 10 73 10s62-1 73-10" fill="none" stroke="#ff8ca9" opacity=".44" strokeWidth="3"/>
        <rect x="-60" y="24" width="120" height="74" rx="5" fill="url(#art-label)"/>
        <rect x="-54" y="30" width="108" height="62" rx="3" fill="none" stroke="#a24c66" strokeOpacity=".6"/>
        <text x="0" y="62" textAnchor="middle" fill="#751a37" fontFamily="Georgia, serif" fontSize="24" fontStyle="italic">Layza’s</text>
        <text x="0" y="78" textAnchor="middle" fill="#751a37" fontFamily="Arial, sans-serif" fontSize="7" letterSpacing="2.5">NAIL STUDIO</text>
      </g>
      <g transform="translate(403 272) rotate(13)" filter="url(#art-shadow)">
        <path d="M-5 7c-15 20-7 50-28 74l25-8 10 16C21 61 9 27 12 9m1-1c21 18 26 51 51 62l-23 3-4 18C9 71 8 33 4 12" fill="url(#art-ribbon)" stroke="#bd5274"/>
        <path d="M1 4c-25-27-53-42-68-31-12 9-8 44 7 49C-46 27-16 17 1 4Zm8 1c17-22 51-44 66-32 11 10 9 40-3 49C59 29 28 17 9 5Z" fill="url(#art-ribbon)" stroke="#bc4b72"/>
        <path d="M-59-22C-39-27-21-10-4 2m20 0C36-12 52-23 69-22M-58 16C-41 19-24 13-5 7m22 1c17 6 32 10 48 9" fill="none" stroke="#ffe4e9" strokeWidth="2" strokeLinecap="round" opacity=".7"/>
        <rect x="-6" y="-7" width="23" height="23" rx="8" fill="url(#art-ribbon)" stroke="#b74a72"/>
      </g>
      <g transform="translate(169 408) rotate(-15)" filter="url(#art-shadow)">
        {[0, 72, 144, 216, 288].map(angle => <use key={angle} href="#art-flower-petal" transform={`rotate(${angle})`} fill="url(#art-petal)"/>)}
        <circle r="12" fill="url(#art-pearl)" stroke="#f8d4db"/>
      </g>
      <circle cx="222" cy="465" r="8" fill="url(#art-pearl)"/><circle cx="443" cy="434" r="7" fill="url(#art-pearl)"/><circle cx="464" cy="450" r="4.5" fill="url(#art-pearl)"/>
    </svg>
  )
}

const wrap = 'mx-auto w-full max-w-[1360px] px-5 sm:px-9 lg:px-14'
const button = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full px-5 py-3 text-base font-semibold'
const pinkButton = `${button} bg-pink text-ink hover:bg-[#f478b1]`
const outlineButton = `${button} border border-cherry text-cherry hover:bg-[#f9e4e8]`
const kicker = 'text-sm font-semibold uppercase tracking-[.19em] text-cherry'
const sectionSpace = 'py-16 sm:py-22 lg:py-25'

function SectionTitle({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div className="max-w-xl"><p className={kicker}>{label}</p><h2 className="mt-3 font-display text-[2.65rem] leading-[1.04] tracking-[-.042em] sm:text-[3.5rem]">{title}</h2>{children && <p className="mt-4 leading-relaxed text-soft">{children}</p>}</div>
}

function NailImage({ src, alt, className }: { src: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false)
  if (src && !failed) return <img src={src} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} onError={() => setFailed(true)} />
  return <div className="grid h-full place-items-center px-3 text-center text-cherry"><div className="grid justify-items-center gap-2"><Icon name="photo" size={28} /><span className="text-sm font-semibold">Photo unavailable</span></div></div>
}

function HeroMedia() {
  const [failed, setFailed] = useState(false)
  const hero = {
    src: `${import.meta.env.BASE_URL}nails/studio-portrait.webp`,
    alt: 'Portrait of Layza in her nail studio',
    title: 'Meet Layza',
  }
  const showPhoto = !failed
  return (
    <figure className="relative isolate overflow-hidden rounded-[1.65rem] border border-[#e5aebb] bg-[#f0bac9]">
      <div className={showPhoto ? 'pb-19 sm:pb-21' : 'aspect-[1.12]'}>{showPhoto
        ? <img src={hero.src} alt={hero.alt} fetchPriority="high" width={720} height={640} className="block h-auto w-full" onError={() => setFailed(true)} />
        : <StudioArtwork />}
      </div>
      <div className="pointer-events-none absolute inset-3 rounded-[1.15rem] border border-[#fff0ee]/80" aria-hidden="true" />
      <figcaption className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 rounded-2xl border border-[#e9b9c5] bg-cream px-3.5 py-2.5 sm:right-6 sm:bottom-6 sm:left-6 sm:px-4">
        <span className="flex items-center gap-1.5 font-display text-lg font-semibold text-cherry italic"><Icon name="spark" size={17} /> The Layza edit</span>
        <span className="text-sm font-medium text-soft">{showPhoto ? hero.title : 'Studio artwork · hero photo pending'}</span>
      </figcaption>
    </figure>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const whatsapp = (id: string, className: string, children: ReactNode, message = bookingMessage, label?: string) =>
    <a id={id} aria-label={label} className={className} href={`https://wa.me/${studioPhone}?text=${encodeURIComponent(message)}`}>{children}</a>

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-60 focus:bg-cream focus:p-4">Skip to content</a>
      <header className="sticky top-0 z-30 border-b border-[#ead4cd] bg-cream">
        <div className={`${wrap} flex min-h-[72px] items-center justify-between gap-3`}>
          <a href="#top" className="inline-flex min-h-11 shrink-0 items-center gap-2.5 text-cherry" onClick={() => setMenuOpen(false)}>
            <Icon name="spark" size={25} /><span className="font-display text-[1.6rem] leading-none font-semibold tracking-[-.045em]">Layza’s Nails</span>
          </a>
          <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:flex 2xl:gap-6">
            {navigation.map(([id, name]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm font-medium hover:text-cherry">{name}</a>)}
          </nav>
          <div className="flex items-center gap-2">
            {whatsapp('whatsapp-nav', 'hidden min-h-11 items-center gap-2 rounded-full border border-[#d9a5b1] px-4 text-sm font-semibold text-cherry hover:bg-[#f9e4e8] sm:inline-flex', <>Book a set <Icon name="outward" size={15} /></>)}
            <button type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-nav" onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center rounded-full border border-[#d9a5b1] text-cherry xl:hidden"><Icon name={menuOpen ? 'close' : 'menu'} /></button>
          </div>
        </div>
        <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!menuOpen} onKeyDown={event => { if (event.key === 'Escape') { setMenuOpen(false); document.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav"]')?.focus() } }} className={`${wrap} max-h-[70vh] overflow-y-auto border-t border-[#ead4cd] py-2 xl:hidden`}>
          {navigation.map(([id, name]) => <a key={id} href={`#${id}`} onClick={() => { setMenuOpen(false); document.getElementById(id)?.focus({ preventScroll: true }) }} className="flex min-h-11 items-center justify-between py-2 font-medium text-cherry">{name}<Icon name="arrow" size={17} /></a>)}
        </nav>
      </header>

      <main id="main">
        <section id="top" className="bg-[radial-gradient(ellipse_at_85%_22%,#f9e3e7,transparent_56%)]">
          <div className={`${wrap} grid items-center gap-9 pt-10 pb-12 sm:pt-14 sm:pb-14 lg:grid-cols-[.94fr_1.06fr] lg:gap-14 lg:pt-13`}>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#e8bdc7] bg-[#fbe8eb] px-3.5 py-2 text-xs font-semibold tracking-[.12em] text-cherry uppercase"><Icon name="pin" size={15} /> Home nail studio · Vlaklaagte-bb</div>
              <h1 className="mt-6 font-display text-[clamp(4.1rem,8.2vw,8.05rem)] leading-[.86] tracking-[-.075em]">Layza’s <span className="block font-normal text-cherry italic">Nails<span aria-hidden="true" className="text-pink">.</span></span></h1>
              <div className="mt-6 h-px w-13 bg-[#C9A24B]" aria-hidden="true" />
              <p className="mt-5 max-w-[420px] font-display text-base leading-relaxed text-soft sm:text-lg">Gel, acrylic and nail art in Vlaklaagte-bb. Book on WhatsApp in under a minute.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {whatsapp('whatsapp-hero', pinkButton, <><Icon name="whatsapp" /> Book on WhatsApp</>)}
                <a className={outlineButton} href="#prices">See prices <Icon name="down" size={17} /></a>
              </div>
              <p className="mt-5 text-sm font-medium text-soft">Your local nail technician in Vlaklaagte-bb.</p>
            </div>
            <HeroMedia />
          </div>
        </section>

        <div aria-label="Studio highlights" className="border-y border-[#eccbd3] bg-[#fae7eb]">
          <ul className={`${wrap} grid grid-cols-2 divide-x-0 py-3 sm:grid-cols-4 sm:divide-x sm:divide-[#e9c1cc] sm:py-5`}>
            {[['home', 'Home studio'], ['shield', 'Sterilised tools'], ['chat', 'Quick WhatsApp replies'], ['spark', 'Custom nail art']].map(([icon, label]) =>
              <li key={label} className="flex min-h-11 items-center gap-2.5 px-2 py-2 text-sm font-semibold sm:justify-center sm:px-3"><span className="text-cherry"><Icon name={icon} /></span>{label}</li>)}
          </ul>
        </div>

        <section id="gallery" tabIndex={-1} className={`${wrap} ${sectionSpace}`}>
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <SectionTitle label="The gallery" title="A little nail inspiration">From glossy French tips to florals with a little extra detail.</SectionTitle>
            <a className={outlineButton} href={tiktok}><Icon name="tiktok" size={19} /> More work on TikTok <Icon name="outward" size={16} /></a>
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-3 sm:gap-5">
            {gallery.map(({ title, alt, gallerySrc, colour }, index) => (
              <figure key={gallerySrc} className="flex flex-col overflow-hidden rounded-2xl border border-[#edcbd1] bg-[#fffaf6]">
                <div className={`relative aspect-[1.13] ${colour}`}>
                  <span className="absolute top-2.5 left-2.5 rounded-full bg-cream px-2.5 py-1 text-xs font-semibold text-cherry" aria-hidden="true">0{index + 1}</span>
                  <NailImage src={`${import.meta.env.BASE_URL}nails/${gallerySrc}`} alt={alt} className="object-center" />
                </div>
                <figcaption className="px-3 py-3 text-sm font-semibold sm:px-4">{title}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="services" tabIndex={-1} className={`border-y border-[#efced5] bg-[#fbe9ec] ${sectionSpace}`}>
          <div className={wrap}>
            <SectionTitle label="The service menu" title="Find your next set">Keep it simple or bring a picture of something you’d love to try.</SectionTitle>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
              {services.map(service => (
                <article key={service.slug} className="flex flex-col items-start rounded-2xl border border-[#efd2d8] bg-cream p-5 sm:p-6">
                  <div className="grid size-11 place-items-center rounded-full bg-[#f8dce5] text-cherry"><Icon name={service.icon} /></div>
                  <h3 className="mt-4 font-display text-[1.55rem] leading-tight font-semibold tracking-[-.025em]">{service.name}</h3>
                  <p className="mt-2 mb-1 grow leading-relaxed text-soft">{service.detail}</p>
                  {whatsapp(`whatsapp-service-${service.slug}`, 'inline-flex min-h-11 items-center gap-2 font-semibold text-cherry underline-offset-4 hover:underline', <>Book this <Icon name="arrow" size={17} /></>, `Hi Layza, I'd like to book ${service.request}`, `Book this: ${service.name}`)}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="prices" tabIndex={-1} className={`${wrap} ${sectionSpace}`}>
          <div className="grid items-start gap-7 lg:grid-cols-[.85fr_1.15fr] lg:gap-15">
            <SectionTitle label="The price list" title="Nail prices">Prices may change. Message us to confirm.</SectionTitle>
            <dl className="rounded-[1.6rem] border border-[#edcbd1] bg-[#fffaf6] px-5 py-3 sm:px-8 sm:py-5">
              {prices.map(([name, price]) => <div key={name} className="flex items-baseline gap-2 py-3 sm:gap-4"><dt className="font-medium">{name}</dt><span aria-hidden="true" className="min-w-2 grow border-b-2 border-dotted border-[#c8a0aa]"/><dd className="font-semibold text-cherry">{price}</dd></div>)}
            </dl>
          </div>
        </section>

        <section id="booking" tabIndex={-1} className={`bg-cherry text-cream ${sectionSpace}`}>
          <div className={wrap}>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div><p className="text-sm font-semibold tracking-[.19em] text-[#ffcedf] uppercase">Your appointment</p><h2 className="mt-3 font-display text-[2.65rem] leading-[1.04] tracking-[-.042em] sm:text-[3.5rem]">How booking works</h2></div>
              {whatsapp('whatsapp-booking', pinkButton, <><Icon name="whatsapp" /> Book on WhatsApp</>)}
            </div>
            <ol className="mt-8 grid gap-3 md:grid-cols-3 md:gap-4">
              {[
                ['Start a chat', 'Tap Book on WhatsApp.'],
                ['Share your plan', 'Send the service, day and time you want, plus a photo of the style you like.'],
                ['Secure your slot', 'Pay the deposit to secure your slot.'],
              ].map(([title, detail], index) => (
                <li key={title} className="rounded-2xl border border-[#cd8293] bg-[#85182a] p-5 sm:p-6">
                  <span className="grid size-10 place-items-center rounded-full bg-[#ffd0df] font-semibold text-cherry">0{index + 1}</span><h3 className="mt-4 font-display text-2xl font-semibold">{title}</h3><p className="mt-2 leading-relaxed text-[#ffe5ea]">{detail}</p>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex flex-wrap gap-x-7 gap-y-2 border-t border-[#cf8999] pt-4 leading-relaxed text-[#ffe5ea]"><p><strong>Deposit:</strong> R[XX]</p><p><strong>Late cancellations:</strong> [CANCELLATION POLICY]</p><p>Please come with clean, polish-free nails.</p></div>
          </div>
        </section>

        <section id="reviews" tabIndex={-1} className={`${wrap} ${sectionSpace}`}>
          <SectionTitle label="Client reviews" title="What clients say">Replace with real client reviews</SectionTitle>
          <div className="mt-8 grid gap-3 sm:grid-cols-3 sm:gap-4">
            {[1, 2, 3].map(number => <article key={number} className="rounded-2xl border border-dashed border-[#c894a3] bg-[#fbe9ec] p-5 sm:p-6"><div className="text-xl tracking-[.2em] text-cherry" aria-hidden="true">☆☆☆☆☆</div><p className="mt-4 text-soft">[CLIENT REVIEW {number}]</p><p className="mt-4 text-sm font-semibold text-cherry">[CLIENT NAME]</p></article>)}
          </div>
        </section>

        <section id="faq" tabIndex={-1} className={`border-y border-[#efd2d8] bg-[#fbefec] ${sectionSpace}`}>
          <div className={`${wrap} grid items-start gap-7 lg:grid-cols-[.85fr_1.15fr] lg:gap-15`}>
            <SectionTitle label="Good to know" title="Before you book">A few quick answers for your next visit.</SectionTitle>
            <div className="space-y-2">
              {faqs.map(([question, answer]) => <details key={question} className="group rounded-xl border border-[#ebcbd2] bg-cream"><summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold [&::-webkit-details-marker]:hidden sm:px-5">{question}<span className="text-cherry group-open:hidden"><Icon name="plus" size={19} /></span><span className="hidden text-cherry group-open:inline"><Icon name="down" size={19} /></span></summary><p className="px-4 pb-4 leading-relaxed text-soft sm:px-5">{answer}</p></details>)}
            </div>
          </div>
        </section>

        <section id="contact" tabIndex={-1} className={`${wrap} ${sectionSpace}`}>
          <div className="grid items-center gap-7 rounded-[1.65rem] border border-[#eac4ce] bg-[#f9e2e8] p-5 sm:p-9 lg:grid-cols-[1fr_.8fr] lg:gap-12 lg:p-12">
            <div>
              <SectionTitle label="Get in touch" title="Ready for your next set?" />
              <div className="mt-6 flex flex-wrap gap-3">
                {whatsapp('whatsapp-contact', pinkButton, <><Icon name="whatsapp" /> Book on WhatsApp</>)}
                <a className={outlineButton} href={`tel:+${studioPhone}`}><Icon name="phone" size={18} /> Call</a>
                <a className={`${outlineButton} w-12 px-0`} href={tiktok} aria-label="Layza’s Nails on TikTok"><Icon name="tiktok" /></a>
              </div>
            </div>
            <address className="space-y-4 rounded-2xl border border-[#ebcbd2] bg-cream p-5 not-italic sm:p-6">
              <div className="flex items-start gap-3"><span className="text-cherry"><Icon name="pin" /></span><div><h3 className="font-semibold">Vlaklaagte-bb</h3><p className="mt-1 text-soft">Full address shared after booking</p></div></div>
              <div className="flex items-start gap-3"><span className="text-cherry"><Icon name="clock" /></span><div><h3 className="font-semibold">Studio hours</h3><p className="mt-1 text-soft">[DAYS AND TIMES]</p></div></div>
              <div className="flex items-center gap-3 text-cherry"><Icon name="whatsapp" />{whatsapp('whatsapp-contact-number', 'inline-flex min-h-11 flex-wrap items-center gap-x-2 font-semibold underline-offset-4 hover:underline', <>WhatsApp <span>{studioDisplayPhone}</span></>)}</div>
            </address>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#eacbd1] bg-[#fae9e9]">
        <div className={`${wrap} flex flex-wrap items-end justify-between gap-4 pt-7 pb-24 sm:items-center`}>
          <div><p className="relative bg-cream font-display text-[28px] font-semibold tracking-[-0.9px] text-cherry backdrop-blur-[4px]">Layza’s Nails</p><p className="mt-1 text-sm text-soft">Nail technician in Vlaklaagte-bb, South Africa.</p></div>
          <p className="border-none border-transparent bg-white text-sm text-soft">Website by <span className="font-bold">AURIONA STUDIO</span></p>
        </div>
      </footer>

      {whatsapp('whatsapp-floating', 'fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 grid size-15 place-items-center rounded-full border border-[#c52b71] bg-pink text-ink shadow-[0_6px_22px_#6d173a38] hover:bg-[#f478b1] sm:right-6', <Icon name="whatsapp" size={30} />, bookingMessage, 'Chat with us')}
    </>
  )
}
