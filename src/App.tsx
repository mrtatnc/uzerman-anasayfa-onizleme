import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import LogoLoop from './components/reactbits/LogoLoop';
import ScrollReveal from './components/reactbits/ScrollReveal';
import SplitText from './components/reactbits/SplitText';
import {
  EMAIL, FAQ, LEGAL, LOGO, MAPS, NAV, PHONE, PRICE_CATEGORIES, PRICE_FACTS, PRICE_LIST, REFERENCES, SERVICES,
  SITE, STEPS, STORE, TOOLS, WALL, WHATSAPP_DEFAULT, whatsappLink
} from './content';
import { isDeviceReducing, isMotionForced, setMotion } from './motion';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const LiquidEther = lazy(() => import('./components/reactbits/LiquidEther'));

// Soğuktan sıcağa: akış hızlandıkça renk ısınır.
const THERMAL = ['#0f4c81', '#5db1f5', '#f3b5a8', '#ef6a61'];

const PhoneIcon = () => (
  <svg className="icon icon-phone" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
  </svg>
);

const PinIcon = () => (
  <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
    <path fillRule="evenodd" d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2z" />
  </svg>
);

function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`header${solid || open ? ' is-solid' : ''}`}>
      <div className="header-row wrap">
        <a href={SITE} className="logo"><img src={LOGO} alt="Uzerman Mühendislik" width="768" height="167" /></a>
        <nav id="menu" className={open ? 'nav is-open' : 'nav'} aria-label="Ana menü">
          {NAV.map(n => <a key={n.label} href={n.href}>{n.label}</a>)}
          <a href={STORE}>Mağaza</a>
        </nav>
        <a className="header-price" href={PRICE_LIST}>Fiyat listesi</a>
        <button className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? 'Kapat' : 'Menü'}
        </button>
      </div>
    </header>
  );
}

// Sabit kare hemen görünür; hareketli akışkan hazır olunca üstüne gelir.
// "Hareketi azalt" açık olan cihazlarda sabit kare kalır.
function HeroFluid() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let timer = 0;
    const start = (wait: number) => { clearTimeout(timer); timer = window.setTimeout(() => setReady(true), wait); };
    const onLoad = () => start(200);
    if (document.readyState === 'complete') onLoad();
    else { start(1500); window.addEventListener('load', onLoad, { once: true }); }
    return () => { clearTimeout(timer); window.removeEventListener('load', onLoad); };
  }, []);
  // Sabit desen altta kalır: WebGL çalışmayan cihazda da yavaşça süzülür.
  return (
    <>
    <div className="hero-still" />
    {ready && <Suspense fallback={null}>
      <LiquidEther className="hero-fluid" colors={THERMAL} mouseForce={22} cursorSize={120} intensity={1.7} autoSpeed={0.35} autoIntensity={3} resolution={0.4} maxDevicePixelRatio={1.5} />
    </Suspense>}
    </>
  );
}

function MotionToggle() {
  const [show, setShow] = useState(false);
  useEffect(() => setShow(isDeviceReducing()), []);
  if (!show) return null;
  const forced = isMotionForced();
  return (
    <button className="motion-toggle" onClick={() => setMotion(!forced)}>
      {forced ? 'Hareketi durdur' : 'Hareketi aç'}
    </button>
  );
}

function Hero() {
  return (
    <section className="hero">
      <HeroFluid />
      <div className="hero-grid wrap">
        <div className="hero-text">
          <SplitText
            tag="h1" text="İzmit’te ısıtma, klima ve mekanik tesisat" splitType="words" trigger="load"
            textAlign="left" delay={70} duration={1.1} className="hero-title"
          />
          <p>Kombinizi ve klimanızı kapasite hesabıyla seçiyor, montajını ve servisini yapıyoruz. 2011’den beri Kocaeli’de.</p>
          <div className="actions">
            <a className="action action-call" href={PHONE.href}>
              <PhoneIcon /><span><strong>Bizi arayın</strong>{PHONE.label}</span>
            </a>
            <a className="action action-map" href={MAPS}>
              <PinIcon /><span><strong>Yol tarifi alın</strong>Çarşı Yapı AVM, İzmit</span>
            </a>
          </div>
        </div>
        <img className="hero-wall" src={WALL.src} alt={WALL.alt} width="836" height="470" fetchPriority="high" />
        <MotionToggle />
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section className="prices" aria-labelledby="fiyatlar">
      <div className="wrap">
        <div className="prices-top">
          <h2 id="fiyatlar">Fiyat listesi</h2>
          <p>{PRICE_FACTS}</p>
          <a className="button button-navy" href={PRICE_LIST}>Fiyatları görün</a>
        </div>
        <ul>
          {PRICE_CATEGORIES.map(c => (
            <li key={c.name}><a href={PRICE_LIST}><strong>{c.name}</strong><span>{c.count} ürün</span></a></li>
          ))}
        </ul>
        <p className="prices-note">Fiyatları görmek için üye girişi gerekir. Üye değilseniz aynı sayfadan üye olabilirsiniz.</p>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="references">
      <p className="wrap">Birlikte çalıştığımız kurumlar</p>
      <LogoLoop logos={REFERENCES} speed={45} logoHeight={48} gap={80} hoverSpeed={0} ariaLabel="Referans kurumlar" />
    </section>
  );
}

function Services() {
  const [active, setActive] = useState(0);
  return (
    <section className="services wrap" aria-labelledby="hizmetler">
      <h2 id="hizmetler">Binanın görünmeyen yarısını kuruyoruz</h2>
      <div className="panels">
        {SERVICES.map((s, i) => (
          <article key={s.name} className={i === active ? 'panel is-active' : 'panel'}>
            <img src={s.image} alt={s.alt} loading="lazy" width="1672" height="941" />
            <h3>
              <button aria-expanded={i === active} aria-controls={`hizmet-${i}`} onClick={() => setActive(i)}>{s.name}</button>
            </h3>
            <div className="panel-body" id={`hizmet-${i}`} inert={i !== active}>
              <p>{s.text}</p>
              <a href={s.href}>{s.name} hizmetini inceleyin</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Approach() {
  const ref = useRef<HTMLElement>(null);
  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo('.pipe-flow', { '--flow': 0 }, {
      '--flow': 1, ease: 'none',
      scrollTrigger: { trigger: '.steps', start: 'top 80%', end: 'bottom 55%', scrub: 0.6 }
    });
  }, { scope: ref });

  return (
    <section className="approach" ref={ref}>
      <div className="wrap">
        <ScrollReveal baseRotation={0} blurStrength={9} baseOffset={18} baseOpacity={0.55} containerClassName="statement" wordAnimationEnd="bottom 60%">
          Büyük seçilen cihaz faturayı şişirir, küçük seçilen kışın yetişemez. Doğru kapasite tahminle değil, hesapla bulunur.
        </ScrollReveal>
        <div className="steps">
          <div className="pipe" aria-hidden="true"><div className="pipe-flow" /></div>
          <ol>
            {STEPS.map(s => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
        <p className="promise">Teklifimizde cihaz, malzeme ve işçiliği ayrı ayrı görürsünüz. Montajdan sonra servis ve bakım için yine bizi ararsınız.</p>
      </div>
    </section>
  );
}

function Quote() {
  const [service, setService] = useState(SERVICES[0].name);
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [note, setNote] = useState('');

  const message = [
    `Merhaba${name.trim() ? `, ben ${name.trim()}` : ''}.`,
    `${service} için teklif almak istiyorum.`,
    place.trim() && `Konum: ${place.trim()}.`,
    note.trim()
  ].filter(Boolean).join('\n');

  return (
    <section className="quote" id="teklif" aria-labelledby="teklif-baslik">
      <div className="wrap quote-grid">
        <div className="quote-side">
          <h2 id="teklif-baslik">Ne yaptırmak istediğinizi yazın</h2>
          <p>Mesajınız siz yazdıkça hazırlanır. WhatsApp’ta açılır, göndermeden önce düzenleyebilirsiniz.</p>
          <p className="bubble" aria-label="Mesaj önizlemesi">{message}</p>
        </div>
        <form onSubmit={e => { e.preventDefault(); window.open(whatsappLink(message), '_blank', 'noopener'); }}>
          <fieldset>
            <legend>Hizmet</legend>
            <div className="choices">
              {SERVICES.map(s => (
                <label key={s.name}>
                  <input type="radio" name="hizmet" checked={service === s.name} onChange={() => setService(s.name)} />
                  <span>{s.name}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="pair">
            <label>Adınız veya firmanız
              <input value={name} onChange={e => setName(e.target.value)} autoComplete="name" />
            </label>
            <label>İlçe veya mahalle
              <input value={place} onChange={e => setPlace(e.target.value)} />
            </label>
          </div>
          <label>Kısa açıklama
            <textarea rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="Örn. 120 m² iş yerimiz için VRF klima keşfi istiyoruz." />
          </label>
          <button className="button button-warm" type="submit">WhatsApp’ta aç</button>
        </form>
      </div>
    </section>
  );
}

function Tools() {
  return (
    <section className="tools wrap" aria-labelledby="araclar">
      <h2 id="araclar">Kendiniz bakmak isterseniz</h2>
      <ul>
        {TOOLS.map(t => <li key={t.name}><a href={t.href}><strong>{t.name}</strong><span>{t.text}</span></a></li>)}
      </ul>
    </section>
  );
}

function Region() {
  return (
    <section className="region" aria-labelledby="bolge">
      <div className="wrap">
        <h2 id="bolge">İzmit ve Kocaeli’de kombi, klima ve tesisat</h2>
        <div className="region-text">
          <p>
            2011’den bu yana İzmit merkezli olarak Kocaeli genelinde konut, iş yeri ve sanayi projelerine hizmet
            veriyoruz. Kombi ve yoğuşmalı kombi montajı, kombi değişimi, <a href={`${SITE}isitma/`}>petek ve yerden ısıtma
            tesisatı</a>, ısı pompası ve kazan dönüşümü yapıyoruz. Aynı gün kurulum için{' '}
            <a href={`${SITE}kocaeli-kombi/`}>Kocaeli kombi satışı ve montajı</a> sayfamızdan montaj dahil fiyat alabilirsiniz.
          </p>
          <p>
            Split klima, salon tipi klima ve <a href={`${SITE}iklimlendirme-2/`}>VRF ve ticari iklimlendirme</a> sistemlerini
            projelendirip kuruyoruz. Bakır boru, drenaj ve elektrik bağlantılarını üretici kılavuzuna uygun yapıyoruz.
            Klima bakımı ve arıza için <a href={`${SITE}sogutma`}>soğutma hizmetlerimize</a> bakabilirsiniz.
          </p>
          <p>
            Sıcak ve soğuk su, doğal gaz iç tesisatı, havalandırma ve kazan dairesi işlerinde{' '}
            <a href={`${SITE}hizmetlerimiz`}>projeden uygulamaya tek ekip</a> çalışıyoruz. Kombi, klima ve petek seçimiyle
            ilgili rehberlerimizi <a href={`${SITE}blog/`}>blogumuzda</a> okuyabilirsiniz.
          </p>
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="faq wrap" aria-labelledby="sorular">
      <h2 id="sorular">Sık sorulan sorular</h2>
      <div>{FAQ.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" aria-label="Telefon ve adres">
      <a className="contact-call" href={PHONE.href}>
        <PhoneIcon />
        <span className="contact-label">Bizi arayın</span>
        <span className="contact-big">{PHONE.label}</span>
      </a>
      <a className="contact-map" href={MAPS}>
        <PinIcon />
        <span className="contact-label">Yol tarifi alın</span>
        <span className="contact-address">Çarşı Yapı AVM E/21 Blok, Sanayi Mah. Kozalı Sok. No:10, İzmit / Kocaeli</span>
      </a>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <img src={LOGO} alt="" width="768" height="167" loading="lazy" />
          <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a><br /><a href={WHATSAPP_DEFAULT}>WhatsApp’tan yazın</a></p>
          <ul>{NAV.map(n => <li key={n.label}><a href={n.href}>{n.label}</a></li>)}</ul>
          <ul>{LEGAL.map(n => <li key={n.label}><a href={n.href}>{n.label}</a></li>)}</ul>
        </div>
        <p className="copyright">© 2026 Uzerman Mühendislik A.Ş. Tüm hakları saklıdır.</p>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main><Hero /><Prices /><References /><Services /><Approach /><Quote /><Tools /><Region /><Questions /><Contact /></main>
      <Footer />
      <nav className="mobile-bar" aria-label="Hızlı iletişim">
        <a href={PHONE.href}>Ara</a><a href={MAPS}>Yol tarifi</a><a href={PRICE_LIST}>Fiyatlar</a><a href={WHATSAPP_DEFAULT}>WhatsApp</a>
      </nav>
    </>
  );
}
