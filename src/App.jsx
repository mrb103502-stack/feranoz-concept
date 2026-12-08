import { useEffect, useRef, useState } from 'react';
import './App.css';

// Architectural photography is linked from the original concept's Volzero source.
// It is not bundled or licensed as part of this independent design study.
const ARCHITECTURE = {
  exterior: 'https://volzero.com/img/article/105582_77938.jpg',
  counter: 'https://volzero.com/img/article/105582_banner.jpg',
  counterDetail: 'https://volzero.com/img/article/105582_10882.jpg',
  mezzanine: 'https://volzero.com/img/article/105582_37378.jpg',
  tables: 'https://volzero.com/img/article/105582_73629.jpg',
  terrace: 'https://volzero.com/img/article/105582_2566.jpg',
};
const PLACE_URL = 'https://www.google.com/maps/search/?api=1&query=Feranoz+Patisserie+Cafe+Banjara+Hills+Hyderabad';
const PHONE_URL = 'tel:+918978387668';

const MENU = [
  { id: '01', category: 'patisserie', eyebrow: 'THE PATISSERIE', name: 'Opera cake', note: 'Delicate layers, rich chocolate, and a hint of coffee.', photo: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1400&q=85', fallback: '/images/cake.webp' },
  { id: '02', category: 'patisserie', eyebrow: 'A LITTLE SWEETNESS', name: 'Blueberry cheesecake', note: 'Creamy, bright, and impossible to share just once.', photo: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1400&q=85', fallback: '/images/cheesecake.webp' },
  { id: '03', category: 'coffee', eyebrow: 'COFFEE, PLEASE', name: 'The first sip', note: 'A slower kind of morning, poured with care.', photo: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=85', fallback: '/images/coffee.webp' },
  { id: '04', category: 'patisserie', eyebrow: 'FROM THE OVEN', name: 'The golden croissant', note: 'A little flaky, a lot of lovely.', photo: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1400&q=85', fallback: '/images/croissant.webp' },
  { id: '05', category: 'savoury', eyebrow: 'SOMETHING SAVOURY', name: 'An Italian interlude', note: 'The perfect reason to make lunch last longer.', photo: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1400&q=85', fallback: '/images/pizza.webp' },
  { id: '06', category: 'coffee', eyebrow: 'CHOCOLATE HOUR', name: 'A chocolate moment', note: 'Rich cocoa for the sweet-toothed afternoon.', photo: 'https://images.unsplash.com/photo-1517578239113-b03992dcdd25?auto=format&fit=crop&w=1400&q=85', fallback: '/images/chocolate.webp' },
];
const FILTERS = [
  ['all', 'Everything'],
  ['patisserie', 'Patisserie'],
  ['coffee', 'Coffee & cocoa'],
  ['savoury', 'Savoury'],
];
const GALLERY = [
  { title: 'The light is different here', subtitle: 'A place to take your time.', image: ARCHITECTURE.exterior, fallback: '/images/facade.svg', marker: '01 / THE ARRIVAL' },
  { title: 'A counter worth lingering at', subtitle: 'Something sweet is always close.', image: ARCHITECTURE.counter, fallback: '/images/interior.svg', marker: '02 / THE PATISSERIE' },
  { title: 'Find your favourite corner', subtitle: 'Good company makes an afternoon.', image: ARCHITECTURE.mezzanine, fallback: '/images/interior.svg', marker: '03 / THE MEZZANINE' },
  { title: 'Make yourself comfortable', subtitle: 'Stay for another conversation.', image: ARCHITECTURE.tables, fallback: '/images/interior.svg', marker: '04 / THE LITTLE DETAILS' },
];
function Arrow({ diagonal = false, size = 19 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {diagonal ? <path d="M5 19 19 5M8 5h11v11"/> : <path d="M3 12h18m-7-7 7 7-7 7"/>}
  </svg>;
}
function Star({ size = 38 }) {
  return <svg width={size} height={size} viewBox="0 0 100 100" fill="none" stroke="currentColor" aria-hidden="true"><path d="M50 0c3 29 21 47 50 50-29 3-47 21-50 50C47 71 29 53 0 50 29 47 47 29 50 0Z" fill="currentColor" stroke="none"/><circle cx="50" cy="50" r="11" fill="#5c2137"/><path d="M50 3v94M3 50h94M17 17l66 66M83 17 17 83" strokeOpacity=".3"/></svg>;
}
function Image({ src, fallback, alt, className = '', loading = 'lazy' }) {
  const [error, setError] = useState(false);
  useEffect(() => setError(false), [src]);
  return <img
    src={error ? fallback : src}
    onError={() => { if (!error) setError(true); }}
    loading={loading}
    decoding="async"
    alt={alt}
    className={className}
  />;
}
function OutLink({ href, children, className = '' }) {
  return <a className={className} href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
// A short, skippable opening sequence; no assets or network requests are needed.
function OpeningSequence({ phase, skip }) {
  return <div className={`opening opening--${phase}`} aria-label="Feranoz opening sequence">
    <div className="opening__panel opening__panel--left" aria-hidden="true"/>
    <div className="opening__panel opening__panel--right" aria-hidden="true"/>
    <div className="opening__content">
      <div className="opening__top"><span>FERANOZ / THE ATELIER EDITION</span><span>HYDERABAD · INDIA</span></div>
      <div className="opening__centre">
        <div className="opening__ornament"><Star size={46}/></div>
        <span className="opening__kicker">AN INVITATION TO INDULGE</span>
        <div className="opening__mask"><span className="opening__wordmark">Feranoz<span>.</span></span></div>
        <span className="opening__fine-line" aria-hidden="true"/>
        <p className="opening__tagline">Some moments are worth staying for.</p>
      </div>
      <div className="opening__bottom">
        <span>MADE FOR THE MOMENT</span>
        <span className="opening__loading" aria-hidden="true"><span/></span>
        <button type="button" className="opening__skip" onClick={skip}>SKIP INTRO <Arrow diagonal size={15}/></button>
      </div>
    </div>
  </div>;
}
export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState('all');
  const [gallery, setGallery] = useState(0);
  const [galleryModal, setGalleryModal] = useState(false);
  const [selectedTreat, setSelectedTreat] = useState(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [introPhase, setIntroPhase] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'playing'
  );
  const heroVisualRef = useRef(null);
  const modalCloseRef = useRef(null);
  const galleryTriggerRef = useRef(null);
  const filteredMenu = filter === 'all' ? MENU : MENU.filter((item) => item.category === filter);
  const currentGallery = GALLERY[gallery];

  // The sequence advances automatically and can always be skipped.
  useEffect(() => {
    if (introPhase === 'done') return;
    const timer = window.setTimeout(() => setIntroPhase(phase => phase === 'playing' ? 'leaving' : 'done'), introPhase === 'playing' ? 1900 : 850);
    return () => window.clearTimeout(timer);
  }, [introPhase]);
  useEffect(() => {
    if (introPhase === 'done') return;
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = event => {
      if (event.key === 'Escape') setIntroPhase('done');
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [introPhase]);
  const onHeroPointerMove = event => {
    if (window.matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches) return;
    const frame = event.currentTarget;
    const box = frame.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - .5;
    const y = (event.clientY - box.top) / box.height - .5;
    frame.style.setProperty('--hero-pointer-x', `${(x * -22).toFixed(1)}px`);
    frame.style.setProperty('--hero-pointer-y', `${(y * -22).toFixed(1)}px`);
  };
  const onHeroPointerLeave = event => {
    event.currentTarget.style.setProperty('--hero-pointer-x', '0px');
    event.currentTarget.style.setProperty('--hero-pointer-y', '0px');
  };

  useEffect(() => {
    document.documentElement.classList.add('enhanced');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .06, rootMargin: '0px 0px -20px 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, [filter]);
  useEffect(() => {
    const key = e => {
      if (e.key === 'Escape') { setGalleryModal(false); setSelectedTreat(null); setMenuOpen(false); }
      if (galleryModal && e.key === 'ArrowRight') setGallery(g => (g + 1) % GALLERY.length);
      if (galleryModal && e.key === 'ArrowLeft') setGallery(g => (g - 1 + GALLERY.length) % GALLERY.length);
    };
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [galleryModal]);
  useEffect(() => {
    const modalOpen = Boolean(galleryModal || selectedTreat);
    if (!modalOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    modalCloseRef.current?.focus();
    return () => { document.body.style.overflow = previous; galleryTriggerRef.current?.focus(); };
  }, [galleryModal, selectedTreat]);
  const changeGallery = offset => setGallery(index => (index + offset + GALLERY.length) % GALLERY.length);
  const closeMenu = () => setMenuOpen(false);
  return <div className={`site ${introPhase === 'playing' ? 'site--waiting' : 'site--revealed'}`} id="top">
    {introPhase !== 'done' && <OpeningSequence phase={introPhase} skip={() => setIntroPhase('done')}/>}

    <a href="#main" className="skip-link">Skip to content</a>
    <div className="reading-progress" style={{ transform: `scaleX(${scrollProgress / 100})` }} aria-hidden="true"/>
    <div className="concept-banner"><span className="concept-banner__dot"/> An independent Avenor Studio design concept — not an official Feranoz website or commissioned project <span className="concept-banner__dot"/></div>
    <header className="nav-shell">
      <nav className="nav" aria-label="Main navigation">
        <div className="nav__left"><a href="#experience">The experience</a><a href="#menu">The menu</a></div>
        <a className="wordmark" href="#top" aria-label="Feranoz concept home"><span>Feranoz<span className="wordmark__dot">.</span></span><small>PATISSERIE & CAFÉ</small></a>
        <div className="nav__right"><a href="#gallery">Our world</a><a className="nav__cta" href="#visit">Plan your visit <Arrow diagonal size={14}/></a></div>
        <button className={`mobile-menu-btn ${menuOpen ? 'mobile-menu-btn--open' : ''}`} type="button" aria-expanded={menuOpen} aria-controls="mobile-menu" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(o => !o)}><span/><span/></button>
      </nav>
      <nav className={`mobile-menu ${menuOpen ? 'mobile-menu--open' : ''}`} id="mobile-menu" aria-label="Mobile navigation" aria-hidden={!menuOpen}>
        <a onClick={closeMenu} href="#experience">The experience <Arrow diagonal size={18}/></a>
        <a onClick={closeMenu} href="#menu">The menu <Arrow diagonal size={18}/></a>
        <a onClick={closeMenu} href="#gallery">Our world <Arrow diagonal size={18}/></a>
        <a onClick={closeMenu} href="#visit">Come say hello <Arrow diagonal size={18}/></a>
      </nav>
    </header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__left">
          <div className="hero__serial"><span>HYDERABAD · INDIA</span><span>AN INVITATION TO INDULGE</span></div>
          <div className="hero__copy"><p className="eyebrow eyebrow--light"><span className="eyebrow__line"/> A LITTLE PARIS, A LOT OF PLEASURE</p>
            <h1 id="hero-title"><span className="hero__line"><span className="hero__line-inner">Stay a</span></span><span className="hero__line"><span className="hero__line-inner"><em>little</em></span></span><span className="hero__line hero__line--last"><span className="hero__line-inner">longer<span className="hero__period">.</span></span></span></h1>
            <p className="hero__subtitle">For the first coffee, the second slice, and all the beautiful moments in between.</p>
            <div className="hero__actions"><a className="cta cta--paper" href="#menu">Discover the menu <span><Arrow diagonal size={17}/></span></a><a href="#experience" className="hero__text-link">Explore the experience <Arrow size={16}/></a></div>
          </div>
          <div className="hero__left-bottom"><div className="hero__edition"><Star size={34}/><span>THE ART OF<br/>LINGERING</span></div><span className="hero__scroll">SCROLL TO EXPLORE <span className="hero__scroll-line"/></span><span className="hero__page-no">01 — 04</span></div>
          <div className="hero__graphic" aria-hidden="true">F</div>
        </div>
        <div className="hero__right" ref={heroVisualRef} onPointerMove={onHeroPointerMove} onPointerLeave={onHeroPointerLeave}>
          <div className="hero__picture"><Image src={ARCHITECTURE.exterior} fallback="/images/facade.svg" alt="Architectural reference: Feranoz café exterior with arches and warm lighting" className="hero__photo" loading="eager"/></div>
          <div className="hero__picture-shade"/>
          <div className="hero__photo-label"><span className="hero__photo-index">FIG. 01 / THE ARRIVAL</span><strong>Every good story begins somewhere beautiful.</strong></div>
          <div className="hero__seal"><span className="seal__top">EST. IN SLOW AFTERNOONS</span><Star size={41}/><span className="seal__bottom">MADE FOR THE MOMENT</span></div>
          <div className="hero__frame" aria-hidden="true"/>
        </div>
      </section>
      <div className="ticker" aria-label="Patisserie, coffee and good company"><div className="ticker__track" aria-hidden="true">{[0,1,2,3].map(i=><span key={i}>PÂTISSERIE <b>✳</b> COFFEE <b>✳</b> GOOD COMPANY <b>✳</b> </span>)}</div></div>

      <section className="chapter chapter--story" id="experience">
        <div className="chapter__top" data-reveal><span>01 / OUR LITTLE WORLD</span><span>THE FERANOZ EXPERIENCE</span></div>
        <div className="story">
          <div className="story__left" data-reveal><div className="story__tiny">A MORE BEAUTIFUL KIND OF EVERYDAY <span>✳</span></div><h2>Not just<br/>a café.<br/><em>A feeling.</em></h2><div className="story__divider"/><p>Some places are made for passing through. Others make you forget to check the time. Inspired by the grace of European cafés, this is a little love letter to the art of staying.</p><a className="line-link" href="#gallery">Take a look around <Arrow diagonal size={19}/></a></div>
          <div className="story__right" data-reveal><div className="story__image-1"><Image src={ARCHITECTURE.counter} fallback="/images/interior.svg" alt="Feranoz architectural reference showing a warm wooden patisserie counter"/></div><div className="story__image-2"><Image src={ARCHITECTURE.mezzanine} fallback="/images/interior.svg" alt="Feranoz-inspired lounge and seating"/></div><div className="story__caption"><strong>Beauty in every detail.</strong><span>PAUSE, SAVOUR, STAY AWHILE.</span></div><div className="story__stamp"><span>F</span><small>EST. IN THE MOMENT</small></div></div>
        </div>
      </section>

      <section className="menu chapter" id="menu">
        <div className="chapter__top chapter__top--light" data-reveal><span>02 / THE GOOD STUFF</span><span>A LITTLE BIT OF EVERYTHING</span></div>
        <div className="menu__heading" data-reveal><div><p className="eyebrow eyebrow--light">GOOD TASTE IS ALWAYS IN STYLE</p><h2>Some things<br/>are simply <em>irresistible.</em></h2></div><p>A hand-picked edit of little pleasures. Because the best moments tend to come with a plate.</p></div>
        <div className="menu__filter" role="group" aria-label="Filter menu highlights">{FILTERS.map(([value,label])=><button type="button" className={`menu__filter-btn ${filter===value?'is-active':''}`} key={value} onClick={()=>setFilter(value)} aria-pressed={filter===value}>{label}<span>{value==='all'?String(MENU.length).padStart(2,'0'):String(MENU.filter(m=>m.category===value).length).padStart(2,'0')}</span></button>)}</div>
        <div className="menu__grid" aria-live="polite" key={filter}>{filteredMenu.map((item, index)=><article className="treat" key={item.id} data-reveal style={{transitionDelay: `${Math.min(index, 5) * 65}ms`}}><button type="button" className="treat__click" onClick={()=>setSelectedTreat(item)} aria-label={`View ${item.name} details`}><div className="treat__photo"><Image src={item.photo} fallback={item.fallback} alt={`Illustrative photo for ${item.name}`}/><span className="treat__photo-number">{item.id} / 06</span><span className="treat__icon"><Arrow diagonal size={22}/></span></div><div className="treat__bottom"><span>{item.eyebrow}</span><h3>{item.name}</h3><p>{item.note}</p></div></button></article>)}</div>
        <p className="menu__disclaimer">This is a creative selection for an unofficial portfolio study, not Feranoz’s live menu. Items and availability should be confirmed directly with the café.</p>
      </section>

      <section className="interlude" aria-label="The art of taking your time"><div className="interlude__bg"><Image src={ARCHITECTURE.counterDetail} fallback="/images/interior.svg" alt="Architectural reference of the Feranoz patisserie interior"/></div><div className="interlude__shadows"/><div className="interlude__content" data-reveal><Star size={44}/><p>THE ART OF DOING NOTHING IN PARTICULAR</p><h2>Come for<br/>the coffee.<br/><em>Stay for the</em><br/>moment.</h2><a href="#gallery" className="cta cta--line">Step inside <Arrow diagonal size={19}/></a></div><span className="interlude__edge">THERE’S NO NEED TO RUSH</span></section>

      <section className="gallery-section chapter" id="gallery"><div className="chapter__top" data-reveal><span>03 / BEHIND THE DOORS</span><span>A SPACE WORTH SHARING</span></div><div className="gallery-section__heading" data-reveal><h2>Scenes from<br/><em>somewhere special.</em></h2><p>Every corner has its own story. Pick a frame and explore the details.</p></div>
        <div className="gallery-layout" data-reveal><button className="gallery-layout__main" ref={galleryTriggerRef} onClick={()=>setGalleryModal(true)} type="button" aria-label={`Expand gallery photo: ${currentGallery.title}`}><Image src={currentGallery.image} fallback={currentGallery.fallback} alt={currentGallery.title} className="gallery-layout__main-img"/><span className="gallery-layout__hover">FULL SCREEN <Arrow diagonal size={18}/></span></button><div className="gallery-layout__side"><span className="gallery-layout__counter">{String(gallery+1).padStart(2,'0')} <i>/</i> {String(GALLERY.length).padStart(2,'0')}</span><span className="gallery-layout__frame">{currentGallery.marker}</span><h3>{currentGallery.title}</h3><p>{currentGallery.subtitle}</p><div className="gallery-layout__arrows"><button type="button" onClick={()=>changeGallery(-1)} aria-label="Previous gallery photo"><span className="arrow-left"><Arrow size={21}/></span></button><button type="button" onClick={()=>changeGallery(1)} aria-label="Next gallery photo"><Arrow size={21}/></button></div><div className="gallery-layout__meter" aria-hidden="true"><div style={{width:`${(gallery+1)*100/GALLERY.length}%`}}/></div></div></div>
        <div className="gallery-thumbs" aria-label="Choose a gallery photo">{GALLERY.map((item,i)=><button className={`gallery-thumbs__item ${i===gallery?'is-current':''}`} type="button" key={item.marker} aria-label={`Show ${item.title}`} aria-pressed={i===gallery} onClick={()=>setGallery(i)}><Image src={item.image} fallback={item.fallback} alt=""/><span>0{i+1}</span></button>)}</div>
      </section>

      <section className="visit chapter" id="visit"><div className="chapter__top" data-reveal><span>04 / YOUR NEXT LITTLE ESCAPE</span><span>COME AS YOU ARE</span></div><div className="visit__grid"><div className="visit__left" data-reveal><p className="eyebrow">SOMETHING SWEET AWAITS</p><h2>There's always<br/>room for <em>one more.</em></h2><p>Make an ordinary afternoon feel a little less ordinary. We’ll see you in Hyderabad.</p><div className="visit__actions"><OutLink className="cta cta--wine" href={PLACE_URL}>Get directions <span><Arrow diagonal size={18}/></span></OutLink><a className="line-link" href={PHONE_URL}>Call the café <Arrow diagonal size={18}/></a></div></div><div className="visit__right" data-reveal><span className="visit__corner">FIND US IN HYDERABAD <Star size={24}/></span><div className="visit__address"><span>THE ADDRESS</span><h3>Road No. 7,<br/>Banjara Hills.</h3><p>8-2-542/V/8, Road 7<br/>Banjara Hills, Hyderabad</p></div><div className="visit__contact"><a href={PHONE_URL}>+91 89783 87668 <Arrow diagonal size={18}/></a><p>Contact details are from the original concept and public listings. Please verify before visiting.</p></div></div></div></section>
    </main>
    <footer className="footer"><div className="footer__top"><span>AN INDEPENDENT DESIGN STUDY</span><a href="#top">BACK TO TOP ↑</a></div><div className="footer__wordmark">Feranoz<span>.</span></div><div className="footer__bottom"><p>Concept designed by Avenor Studio. Not affiliated with, commissioned by, or endorsed by Feranoz.</p><p>Architectural image references: Volzero / Ulysses Design Studio / photography by Prachi Khasgiwala. Illustrative food photography: Unsplash.</p><span>© INDEPENDENT PORTFOLIO CONCEPT</span></div></footer>
    {selectedTreat && <div className="overlay" role="dialog" aria-modal="true" aria-label={`About ${selectedTreat.name}`} onMouseDown={e=>{if(e.target===e.currentTarget)setSelectedTreat(null)}}><div className="modal modal--treat"><button ref={modalCloseRef} className="modal__close" onClick={()=>setSelectedTreat(null)} type="button">Close <span aria-hidden="true">×</span></button><div className="modal__picture"><Image src={selectedTreat.photo} fallback={selectedTreat.fallback} alt={selectedTreat.name}/></div><div className="modal__body"><span className="eyebrow">A LITTLE SOMETHING GOOD</span><h2>{selectedTreat.name}</h2><p>{selectedTreat.note}</p><p className="modal__note">An illustrative menu highlight, not a confirmed current menu item.</p><a className="cta cta--wine" href={PHONE_URL}>Ask the café <span><Arrow diagonal size={17}/></span></a></div></div></div>}
    {galleryModal && <div className="overlay overlay--gallery" role="dialog" aria-modal="true" aria-label="Feranoz photo gallery" onMouseDown={e=>{if(e.target===e.currentTarget)setGalleryModal(false)}}><button ref={modalCloseRef} onClick={()=>setGalleryModal(false)} className="overlay__close">CLOSE <span>×</span></button><button onClick={()=>changeGallery(-1)} className="overlay__arrow overlay__arrow--prev" aria-label="Previous image"><span className="arrow-left"><Arrow size={27}/></span></button><Image src={currentGallery.image} fallback={currentGallery.fallback} alt={currentGallery.title} className="overlay__image"/><button onClick={()=>changeGallery(1)} className="overlay__arrow overlay__arrow--next" aria-label="Next image"><Arrow size={27}/></button><p className="overlay__caption">{currentGallery.title} <span>{String(gallery+1).padStart(2,'0')} / 0{GALLERY.length}</span></p></div>}
  </div>;
}
