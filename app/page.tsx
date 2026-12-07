import Image from 'next/image';
import QuoteForm from './components/QuoteForm';
import FunnelTracker from './components/FunnelTracker';
import { HeroQuiz, PickTypeLink, StickyCta, UploadCta, ViewContentObserver } from './components/Interactive';
import { BUSINESS, PATCH_TYPES } from '@/lib/options';
import { withBase } from '@/lib/base';

// Claims on this page are only what markhorpatches.com itself says: 25+ years (almost three decades) of
// patch making, production in its own facility, free artwork support, a digital proof on every order,
// nothing made until the customer approves, proof revisions included while the design is finalized,
// quality checked against the proof, tracked shipping to all 50 states, rush where possible.
// Not claimed: a fixed minimum, free shipping, a mockup deadline, prices, a money back guarantee,
// reviews or customer counts (the site publishes none yet).

const img = (name: string) => withBase(`/assets/mk/${name}.webp`);

const Arrow = () => (
  <span className="cta-arrow">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </span>
);

// Line icons in the brand cyan, drawn inline so they stay sharp and cost no requests.
const ICONS: Record<string, React.ReactNode> = {
  peak: <path d="M3 20l6.5-11 4 6.5 2.5-4L21 20z M9.5 9l1.8 3" />,
  factory: <path d="M3 21V10l6 4V10l6 4V5h6v16z M7 17h2 M12 17h2 M17 17h2" />,
  pen: <path d="M4 20l4-1 11-11-3-3L5 16z M14 7l3 3" />,
  proof: <path d="M4 5h16v11H4z M8 20h8 M12 16v4 M8.5 10.5l2.2 2.2 4.8-4.8" />,
  loop: <path d="M20 12a8 8 0 1 1-2.3-5.6 M20 4v4h-4" />,
  shield: <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z M8.5 12l2.4 2.4 4.6-4.6" />,
  truck: <path d="M2 7h12v9H2z M14 10h4l3 3v3h-7 M6.5 19a1.8 1.8 0 1 0 0-.1 M17.5 19a1.8 1.8 0 1 0 0-.1" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  lock: <path d="M5 11h14v10H5z M8 11V8a4 4 0 0 1 8 0v3" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />,
  mail: <path d="M3 6h18v12H3z M3 7l9 6 9-6" />,
  clock: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M12 7v5l3 2" />,
};
const Ico = ({ n, size = 26 }: { n: keyof typeof ICONS; size?: number }) => (
  <svg className="mk-ico" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[n]}</svg>
);

const CtaRow = ({ id, label = 'Start my free quote' }: { id: string; label?: string }) => (
  <div className="cta-row">
    <a href="#quote" className="btn cta-main" data-cta={id}>{label}<Arrow /></a>
    <span>Free artwork support and a digital proof. Takes about a minute.</span>
  </div>
);

// One line under each patch type in the hero survey.
const QUIZ_NOTES: Record<string, string> = {
  emb: 'Raised thread, real texture',
  puf: 'Bold 3D lettering',
  pvc: 'Waterproof molded rubber',
  wov: 'Fine detail, small text',
  che: 'Fuzzy varsity feel',
  lea: 'Debossed premium label',
  sub: 'Full color, photos',
  sil: 'Soft, modern finish',
  uns: 'We will recommend one',
};

// Best uses per type, as markhorpatches.com lists them.
const BEST_FOR: Record<string, string> = {
  emb: 'Logos, uniforms, hats and merch',
  puf: 'Caps and bold lettering',
  pvc: 'Outdoor gear, tactical and bags',
  wov: 'Detailed logos, labels and small lettering',
  che: 'Letterman jackets, schools and streetwear',
  lea: 'Hats, denim and premium apparel',
  sub: 'Photos, gradients and full color art',
  sil: 'Activewear, outdoor gear and modern marks',
};

const TRUST: [keyof typeof ICONS, string, string][] = [
  ['peak', '25+ years', 'of patch making'],
  ['factory', 'Own facility', 'No middlemen'],
  ['pen', 'Free artwork', 'support'],
  ['proof', 'Digital proof', 'before production'],
];

const INCLUDED: [keyof typeof ICONS, string, string][] = [
  ['pen', 'Free artwork support', 'Send a finished file, a rough sketch or just an idea. Our artwork team makes it production ready.'],
  ['proof', 'A digital proof on every order', 'See the artwork, size, colors, backing and border before anything is made.'],
  ['loop', 'Proof revisions included', 'Ask for changes while we finalize your design. Every version is saved.'],
  ['lock', 'Nothing made until you approve', 'Your approved proof becomes the production reference.'],
  ['shield', 'Quality checked', 'Finished patches are checked against your proof before they are packed.'],
  ['truck', 'Tracked shipping, all 50 states', 'Every order ships with tracking. Need it fast? Ask about rush.'],
];

const COMPARE: [string, string][] = [
  ['Resellers pass your order down a chain', 'Made in our own facility, start to finish'],
  ['You guess how your patch will look', 'A digital proof with every detail, before production'],
  ['A rough sketch gets a shrug', 'Our artwork team turns sketches and ideas into production files'],
  ['Problems show up when the box arrives', 'Every order checked against your approved proof'],
  ['No idea where your order is', 'Tracked shipping on every order'],
];

const PROCESS = [
  { n: '01', title: 'Tell us what you need', text: 'Patch type, size, quantity and deadline. About a minute.', photo: 'artwork-upload' },
  { n: '02', title: 'We prepare your proof', text: 'Our artwork team sends a production ready digital proof.', photo: 'digital-proof' },
  { n: '03', title: 'You approve it', text: 'Request changes as needed. Nothing is made until you say go.', photo: 'quality-control' },
  { n: '04', title: 'We make, check and ship', text: 'Produced in our facility, inspected, packed and tracked.', photo: 'packing' },
];

const GALLERY = [
  { src: 'patch-collection', label: 'Mixed patch collections', alt: 'Embroidered, chenille, leather and printed patches with a mountain design laid out together' },
  { src: 'placement-guide', label: 'Caps, jackets and bags', alt: 'Custom patches placed on a cap, jacket sleeve, denim back and backpack' },
  { src: 'craftsmanship-macro', label: 'Stitch level detail', alt: 'Close up of dense embroidered mountain stitching with a merrowed border' },
  { src: 'backing-options', label: 'Every backing', alt: 'Mountain shield patches showing iron on, velcro and peel and stick backings' },
];

const INDUSTRIES = ['Streetwear brands', 'Apparel brands', 'Small businesses', 'Sports teams', 'Schools', 'Clubs', 'Events', 'Corporate uniforms', 'Promo product companies', 'Creators and merch'];

// Answers as markhorpatches.com/faq gives them.
const FAQ: [string, string][] = [
  ['Do you manufacture the patches directly?', 'Yes. Markhor Patches produces orders in its own manufacturing facility, run by a team with long experience in patch making.'],
  ['Can you help if I do not have artwork?', 'Yes. Choose No artwork yet in the quote form and describe your idea, or send a sketch or photo. Our artwork team turns it into a production ready design.'],
  ['Will I see a proof before production?', 'Yes. Every order gets a digital proof showing the artwork, size, colors and specifications. Nothing goes into production until you approve it.'],
  ['What is your minimum order?', 'Minimums depend on the patch type and size. Many embroidered, woven and printed projects start from small runs, while molded PVC and silicone need larger quantities because they use a custom mold. Tell us your quantity and we will confirm what works.'],
  ['How long does production take?', 'It depends on the patch type, quantity and your proof approval. Your quote includes a production timeline for your project.'],
  ['Do you offer rush production?', 'Often, yes. Choose ASAP or your deadline in the quote form and we will confirm honestly what is possible before you commit.'],
  ['Which backing should I choose?', 'Sew on is the most permanent. Iron on is quick on most cotton and poly blends. Velcro (hook and loop) makes patches removable. Peel and stick is for temporary use. Not sure? Choose Not sure and we will recommend one.'],
  ['What artwork formats do you accept?', 'PNG, JPG, PDF, SVG, AI and EPS. Vector files are ideal, but a clear image is usually enough to start.'],
  ['Where do you ship?', 'Tracked shipping to all 50 states in the United States. Outside the US? Ask our team before ordering.'],
];

export default function Page() {
  const quizTypes = PATCH_TYPES.map((t) => ({ label: t.label, img: t.img, note: QUIZ_NOTES[t.key] }));
  const products = PATCH_TYPES.filter((t) => t.key !== 'uns');
  return (
    <div className="mk" style={{ minHeight: '100%' }}>
      <div className="mk-ribbon">
        <span>Free artwork support</span>
        <i aria-hidden="true" />
        <span>Digital proof on every order</span>
        <i aria-hidden="true" className="hide-sm" />
        <span className="hide-sm">Tracked shipping to all 50 states</span>
      </div>

      <header className="mk-top">
        <div className="mk-top-in">
          <a href="#top" className="mk-logo" aria-label={`${BUSINESS.name} home`}>
            <Image src={img('emblem-320')} alt="" width={52} height={51} priority />
            <span className="mk-word"><b>MARKHOR</b><small>PATCHES</small></span>
          </a>
          <div className="mk-top-right">
            {BUSINESS.phoneTel ? (
              <a href={`tel:${BUSINESS.phoneTel}`} data-cta="header_phone" className="mk-phone hide-sm">
                <Ico n="phone" size={20} />
                <span><small>Talk to a patch expert</small>{BUSINESS.phoneDisplay}</span>
              </a>
            ) : (
              <span className="mk-hours hide-sm"><Ico n="clock" size={18} />{BUSINESS.hours}</span>
            )}
            <a href="#quote" className="btn mk-btn" data-cta="header_quote">Get my&nbsp;<span className="xs-hide">free&nbsp;</span>quote</a>
          </div>
        </div>
      </header>

      <main>
        <section id="top" className="mk-hero">
          <picture className="mk-hero-bg" aria-hidden="true">
            <source media="(max-width: 979px)" srcSet={img('hero-lifestyle-mobile')} />
            <img src={img('hero-lifestyle')} alt="" width={1600} height={900} fetchPriority="high" />
          </picture>
          <div className="mk-hero-shade" aria-hidden="true" />
          <div className="hero-grid wrap">
            <div className="mk-hero-copy">
              <span className="mk-kicker"><span className="mk-dot" aria-hidden="true" />25+ years of patch making. Our own facility.</span>
              <h1 className="hd">
                Custom patches, <span className="mk-grad">built by people</span> who know the craft.
              </h1>
              <HeroQuiz types={quizTypes} id="hq-m" className="hq-mobile" />
              <p className="mk-lead">Send your logo, a sketch or just an idea. Our artwork team prepares it, you approve a digital proof, and we make it in our own facility. Embroidered, 3D puff, PVC, woven, chenille, leather, printed and silicone.</p>
              <div className="mk-hero-ctas">
                <a href="#quote" className="btn cta-main" data-cta="hero_quote">Get my free quote<Arrow /></a>
                <UploadCta />
              </div>
              <ul className="mk-checks">
                {['Free artwork support', 'Proof before production', 'Tracked shipping'].map((t) => (
                  <li key={t}><span aria-hidden="true">✓</span>{t}</li>
                ))}
              </ul>
            </div>
            <div className="mk-quiz-frame hq-desktop">
              <span className="mk-quiz-tag">Start your quote</span>
              <HeroQuiz types={quizTypes} id="hq-d" />
            </div>
          </div>
          <svg className="mk-ridge" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 90V58l120-30 90 22 130-44 110 40 90-18 140 36 120-50 130 44 100-24 140 34 110-28 160 40V90z" />
          </svg>
        </section>

        <section className="mk-trust">
          <div className="wrap mk-trust-in">
            {TRUST.map(([i, a, b]) => (
              <div key={a}>
                <Ico n={i} size={30} />
                <span><strong>{a}</strong>{b}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mk-sec">
          <div className="wrap">
            <div className="mk-head">
              <span className="mk-eyebrow">Find your patch</span>
              <h2 className="hd mk-h2">Eight Patch Types, One Team That Makes Them All</h2>
              <p>Every patch type behaves differently: texture, detail, durability and feel. Pick the one that fits how your patch will be used, or choose Not sure and we will recommend one.</p>
            </div>
            <div className="mk-types">
              {products.map((t) => (
                <article className="mk-type" key={t.key}>
                  <div className="mk-type-img">
                    <img src={t.img} alt={`${t.label} patches made by ${BUSINESS.name}`} width={480} height={480} loading="lazy" decoding="async" />
                  </div>
                  <div className="mk-type-body">
                    <strong className="hd">{t.label}</strong>
                    <span>{t.desc}</span>
                    {BEST_FOR[t.key] && <small><b>Best for:</b> {BEST_FOR[t.key]}</small>}
                    <PickTypeLink type={t.label} text="Get a quote" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-sec mk-included">
          <div className="wrap mk-included-in">
            <div className="mk-head left light">
              <span className="mk-eyebrow">Every order includes</span>
              <h2 className="hd mk-h2">See It Before We Make It</h2>
              <p>From artwork to finished patch, with nothing made until you approve the proof.</p>
              <a href="#quote" className="btn cta-main" data-cta="offer_quote">Get my free proof<Arrow /></a>
            </div>
            <ul className="mk-inc-list">
              {INCLUDED.map(([i, title, text]) => (
                <li key={title}>
                  <span className="mk-inc-ico"><Ico n={i} size={26} /></span>
                  <div><strong>{title}</strong><span>{text}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mk-sec mk-facility">
          <div className="wrap mk-facility-in">
            <div className="mk-facility-photos" aria-hidden="true">
              <img className="a" src={img('facility-machines')} alt="" width={1200} height={675} loading="lazy" />
              <img className="b" src={img('facility-needle-macro')} alt="" width={1200} height={675} loading="lazy" />
              <img className="c" src={img('production')} alt="" width={1200} height={900} loading="lazy" />
            </div>
            <div className="mk-facility-copy">
              <span className="mk-eyebrow">Manufacturer, not middleman</span>
              <h2 className="hd mk-h2">We Do Not Just Sell Patches. We Make Them.</h2>
              <p>Almost three decades in the patch industry means knowing the details most people never see: stitch density, thread behavior, materials, backing, borders, color and finishing.</p>
              <div className="mk-compare" role="table" aria-label={`Typical resellers compared with ${BUSINESS.name}`}>
                {COMPARE.map(([bad, good]) => (
                  <div className="mk-compare-row" role="row" key={bad}>
                    <span role="cell" className="bad">{bad}</span>
                    <span role="cell" className="good"><span aria-hidden="true">✓</span>{good}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mk-sec mk-gallery-sec">
          <div className="wrap">
            <div className="mk-head">
              <span className="mk-eyebrow">Made to be seen</span>
              <h2 className="hd mk-h2">Patches From Our Production Floor</h2>
              <p>On caps, jackets, uniforms, bags and everyday essentials.</p>
            </div>
            <div className="mk-gallery">
              {GALLERY.map((g) => (
                <figure key={g.src}>
                  <img src={img(g.src)} alt={g.alt} width={1400} height={788} loading="lazy" decoding="async" />
                  <figcaption>{g.label}</figcaption>
                </figure>
              ))}
            </div>
            <CtaRow id="gallery_quote" label="Make my patch" />
          </div>
        </section>

        <section className="mk-sec mk-process-sec">
          <div className="wrap">
            <div className="mk-head">
              <span className="mk-eyebrow">From idea to finished patch</span>
              <h2 className="hd mk-h2">How It Works</h2>
            </div>
            <ol className="mk-process">
              {PROCESS.map((s) => (
                <li key={s.n}>
                  <div className="mk-process-img"><img src={img(s.photo)} alt="" width={600} height={600} loading="lazy" /><span className="hd">{s.n}</span></div>
                  <strong className="hd">{s.title}</strong>
                  <span>{s.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="quote" className="quote mk-quote">
          <ViewContentObserver />
          <div className="wrap">
            <span className="mk-eyebrow light">Free quote, private and fast</span>
            <h2 className="hd mk-h2" style={{ color: '#fff' }}>Start Your Patch</h2>
            <p className="mk-quote-sub">Seven quick steps, about a minute. Our team reviews your project and sends a private quote with a digital proof.</p>
            <QuoteForm />
          </div>
        </section>

        <section className="mk-sec mk-who">
          <div className="wrap">
            <div className="mk-head">
              <span className="mk-eyebrow">Who we make for</span>
              <h2 className="hd mk-h2">Patches For Every Kind Of Brand</h2>
            </div>
            <ul className="mk-chips">
              {INDUSTRIES.map((a) => <li key={a}>{a}</li>)}
            </ul>
          </div>
        </section>

        <section className="mk-sec mk-contact-sec">
          <div className="wrap mk-contact">
            <div>
              <span className="mk-eyebrow light">Talk to a patch expert</span>
              <h2 className="hd">Questions About Size, Backing Or Price?</h2>
              <p>Talk to people who make patches every day, from your first idea to delivery. {BUSINESS.hours}.</p>
            </div>
            <div className="mk-contact-links">
              {BUSINESS.phoneTel && <a href={`tel:${BUSINESS.phoneTel}`} data-cta="local_phone"><Ico n="phone" />Call {BUSINESS.phoneDisplay}</a>}
              {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`}><Ico n="mail" />{BUSINESS.email}</a>}
              <a href="#quote" data-cta="local_quote"><Ico n="bolt" />Start my free quote</a>
            </div>
          </div>
        </section>

        <section className="mk-sec mk-faq-sec">
          <div className="mk-faq-in">
            <div className="mk-head">
              <span className="mk-eyebrow">Good to know</span>
              <h2 className="hd mk-h2">Questions, Answered</h2>
            </div>
            <div className="mk-faq">
              {FAQ.map(([q, a]) => (
                <details className="faq" key={q}>
                  <summary>{q}<span className="plus" aria-hidden="true">+</span></summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mk-final">
          <picture className="mk-final-bg" aria-hidden="true">
            <source media="(max-width: 979px)" srcSet={img('final-cta-lifestyle-mobile')} />
            <img src={img('final-cta-lifestyle')} alt="" width={1600} height={900} loading="lazy" />
          </picture>
          <div className="wrap mk-final-in">
            <h2 className="hd">Your Design. <span className="mk-grad">Our Craft.</span></h2>
            <p>Tell us what you are making. Our team takes it from artwork to finished patch.</p>
            <a href="#quote" className="btn cta-main" data-cta="final_quote">Get my free quote<Arrow /></a>
          </div>
        </section>
      </main>

      <footer className="mk-footer">
        <div className="wrap mk-footer-in">
          <span className="mk-logo">
            <Image src={img('emblem-320')} alt="" width={44} height={43} />
            <span className="mk-word"><b>MARKHOR</b><small>PATCHES</small></span>
          </span>
          <div className="mk-footer-links">
            {BUSINESS.phoneTel && <a href={`tel:${BUSINESS.phoneTel}`}>{BUSINESS.phoneDisplay}</a>}
            {BUSINESS.email && <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>}
            <a href={BUSINESS.website} target="_blank" rel="noopener">{BUSINESS.websiteLabel}</a>
            <a href={withBase('/privacy')}>Privacy Policy</a>
            <a href={withBase('/terms')}>Terms</a>
          </div>
        </div>
        <p className="mk-copy">{BUSINESS.name}. {BUSINESS.tagline}.</p>
      </footer>

      <StickyCta />
      <FunnelTracker />
    </div>
  );
}
