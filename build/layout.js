const site = require('../data/site.js');
const services = require('../data/services.js');
const I = require('./icons.js');

const rel = (depth) => (depth ? '../'.repeat(depth) : '');

const waLink = (msg) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg || 'السلام عليكم، أرغب في الاستفسار عن التحاليل والأسعار.')}`;

/* ---------------- Navigation model ---------------- */
const moreLinks = [
  ['about.html', 'من نحن'],
  ['quality.html', 'الجودة والاعتماد'],
  ['corporate.html', 'خدمات الشركات'],
  ['results.html', 'استلام النتائج'],
  ['faq.html', 'الأسئلة الشائعة'],
  ['contact.html', 'تواصل معنا'],
];

const mainLinks = [
  ['index.html', 'الرئيسية'],
  ['services.html', 'الخدمات', 'services'],
  ['prices.html', 'قائمة الأسعار'],
  ['packages.html', 'الباقات والعروض'],
  ['home-visit.html', 'الزيارة المنزلية'],
  ['articles.html', 'المقالات'],
  [null, 'المزيد', 'more'],
];

function header(depth, active) {
  const b = rel(depth);
  const isA = (href) => (href && href === active ? ' aria-current="page"' : '');

  const serviceDrop = services
    .map((s) => `<a class="drop__link" href="${b}services/${s.slug}.html">${s.title}</a>`)
    .join('');

  const moreDrop = moreLinks
    .map(([h, t]) => `<a class="drop__link" href="${b}${h}"${isA(h)}>${t}</a>`)
    .join('');

  const menu = mainLinks
    .map(([href, label, drop]) => {
      if (drop === 'services') {
        return `<div class="has-drop has-drop--wide">
            <a class="menu__link" href="${b}services.html"${isA('services.html')}>${label} ${I.chevron}</a>
            <div class="drop drop--wide">${serviceDrop}<a class="drop__all" href="${b}services.html">عرض كل أقسام التحاليل</a></div>
          </div>`;
      }
      if (drop === 'more') {
        return `<div class="has-drop">
            <button class="menu__link" type="button" aria-haspopup="true">${label} ${I.chevron}</button>
            <div class="drop drop--narrow">${moreDrop}</div>
          </div>`;
      }
      return `<a class="menu__link" href="${b}${href}"${isA(href)}>${label}</a>`;
    })
    .join('');

  /* ----- mobile drawer ----- */
  const drawerServices = services
    .map((s) => `<a href="${b}services/${s.slug}.html">${s.title}</a>`)
    .join('');
  const drawerMore = moreLinks.map(([h, t]) => `<a href="${b}${h}">${t}</a>`).join('');

  const drawerLinks = mainLinks
    .map(([href, label, drop]) => {
      if (drop === 'services') {
        return `<button class="acc__btn" type="button" aria-expanded="false">الخدمات وأقسام التحاليل ${I.chevron}</button>
          <div class="acc__panel"><div><a href="${b}services.html">كل الأقسام</a>${drawerServices}</div></div>`;
      }
      if (drop === 'more') {
        return `<button class="acc__btn" type="button" aria-expanded="false">${label} ${I.chevron}</button>
          <div class="acc__panel"><div>${drawerMore}</div></div>`;
      }
      return `<a class="drawer__link" href="${b}${href}"${isA(href)}>${label}</a>`;
    })
    .join('');

  return `
<a class="skip" href="#main">تخطي إلى المحتوى</a>

<div class="topbar">
  <div class="container topbar__in">
    <div class="topbar__list">
      <a class="topbar__item" href="tel:${site.phoneIntl}">${I.phone}<span dir="ltr">${site.phone}</span></a>
      <a class="topbar__item" href="mailto:${site.email}">${I.mail}<span>${site.email}</span></a>
      <span class="topbar__item">${I.pin}${site.address}</span>
    </div>
    <span class="topbar__badge"><span class="dot"></span>${site.hoursShort}<span class="topbar__badge-long">${site.hoursRest}</span></span>
  </div>
</div>

<header class="header">
  <div class="container nav">
    <a class="logo" href="${b}index.html" aria-label="${site.name} — الصفحة الرئيسية">
      <span class="logo__mark">MSK</span>
      <span class="logo__txt">
        <span class="logo__name">معمل MSK</span>
        <span class="logo__sub">للتحاليل الطبية</span>
      </span>
    </a>

    <nav class="menu" aria-label="القائمة الرئيسية">${menu}</nav>

    <a class="btn btn--primary btn--sm nav__cta" href="${b}book.html">${I.calendar} احجز تحليلك</a>

    <button class="burger" type="button" data-burger aria-expanded="false" aria-label="فتح القائمة" aria-controls="drawer">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>

<div class="drawer" id="drawer" data-drawer>
  <div class="drawer__scrim" data-close></div>
  <aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="قائمة التنقل">
    <div class="drawer__head">
      <a class="logo" href="${b}index.html">
        <span class="logo__mark">MSK</span>
        <span class="logo__txt"><span class="logo__name">معمل MSK</span><span class="logo__sub">للتحاليل الطبية</span></span>
      </a>
      <button class="drawer__close" type="button" data-close aria-label="إغلاق القائمة">&times;</button>
    </div>
    <div class="drawer__body">${drawerLinks}</div>
    <div class="drawer__foot">
      <a class="btn btn--primary btn--block" href="${b}book.html">${I.calendar} احجز تحليلك</a>
      <a class="btn btn--wa btn--block" href="${waLink()}" target="_blank" rel="noopener">${I.wa} واتساب</a>
    </div>
  </aside>
</div>`;
}

/* ---------------- Footer ---------------- */
function footer(depth) {
  const b = rel(depth);
  const cols = services.slice(0, 8);

  return `
<footer class="footer">
  <div class="container">
    <div class="footer__grid">

      <div class="footer__brand">
        <a class="logo" href="${b}index.html">
          <span class="logo__mark">MSK</span>
          <span class="logo__txt"><span class="logo__name">معمل MSK</span><span class="logo__sub">للتحاليل الطبية</span></span>
        </a>
        <p>معمل تحاليل طبية متكامل في مدينة بدر بالقاهرة، يعمل على مدار 24 ساعة بأحدث الأجهزة وفريق متخصص، ليقدم لك نتائج دقيقة تستحق الثقة.</p>
        <div class="socials">
          <a href="${waLink()}" target="_blank" rel="noopener" aria-label="واتساب">${I.wa}</a>
          <a href="#" aria-label="فيسبوك">${I.facebook}</a>
          <a href="#" aria-label="انستجرام">${I.instagram}</a>
          <a href="mailto:${site.email}" aria-label="البريد الإلكتروني">${I.mail}</a>
        </div>
      </div>

      <div>
        <h4>روابط سريعة</h4>
        <ul class="footer__list">
          <li><a href="${b}about.html">من نحن</a></li>
          <li><a href="${b}services.html">أقسام التحاليل</a></li>
          <li><a href="${b}prices.html">قائمة الأسعار</a></li>
          <li><a href="${b}packages.html">الباقات والعروض</a></li>
          <li><a href="${b}home-visit.html">الزيارة المنزلية</a></li>
          <li><a href="${b}results.html">استلام النتائج</a></li>
          <li><a href="${b}articles.html">المقالات الطبية</a></li>
          <li><a href="${b}faq.html">الأسئلة الشائعة</a></li>
        </ul>
      </div>

      <div>
        <h4>أقسام التحاليل</h4>
        <ul class="footer__list">
          ${cols.map((s) => `<li><a href="${b}services/${s.slug}.html">${s.title}</a></li>`).join('')}
          <li><a href="${b}services.html"><strong>كل الأقسام ←</strong></a></li>
        </ul>
      </div>

      <div>
        <h4>تواصل معنا</h4>
        <ul class="footer__contact">
          <li>${I.pin}<span>${site.addressFull}</span></li>
          <li>${I.phone}<a href="tel:${site.phoneIntl}" class="ltr">${site.phone}</a></li>
          <li>${I.wa}<a href="${waLink()}" target="_blank" rel="noopener">واتساب: <span class="ltr">${site.phone}</span></a></li>
          <li>${I.mail}<a href="mailto:${site.email}">${site.email}</a></li>
          <li>${I.clock}<span>${site.hours}</span></li>
        </ul>
      </div>

    </div>

    <div class="footer__bar">
      <span>© <span data-year>${site.year}</span> ${site.name} — جميع الحقوق محفوظة.</span>
      <nav>
        <a href="${b}privacy.html">سياسة الخصوصية</a>
        <a href="${b}terms.html">شروط الاستخدام</a>
        <a href="${b}contact.html">اتصل بنا</a>
      </nav>
    </div>
  </div>

  <div class="disclaimer">
    <div class="container">
      <strong>تنويه طبي:</strong> المحتوى المنشور على هذا الموقع لأغراض التوعية الصحية العامة فقط، ولا يُغني عن استشارة الطبيب المختص أو يُستخدم للتشخيص أو العلاج الذاتي.
      الأسعار المعروضة استرشادية وقابلة للتغيير، ويُرجى تأكيدها بالاتصال بالمعمل قبل إجراء التحليل.
    </div>
  </div>
</footer>

<div class="fab">
  <a class="fab__wa" href="${waLink()}" target="_blank" rel="noopener" aria-label="تواصل عبر واتساب">${I.wa}</a>
  <a class="fab__tel" href="tel:${site.phoneIntl}" aria-label="اتصل بنا">${I.phone}</a>
</div>

<nav class="mobar" aria-label="إجراءات سريعة">
  <a class="m-tel" href="tel:${site.phoneIntl}">${I.phone}<span>اتصل بنا</span></a>
  <a class="m-wa" href="${waLink()}" target="_blank" rel="noopener">${I.wa}<span>واتساب</span></a>
  <a class="m-book" href="${b}book.html">${I.calendar}<span>احجز تحليل</span></a>
</nav>`;
}

/* ---------------- Full page shell ---------------- */
function layout({ title, desc, depth = 0, active = '', body, extraHead = '', jsonld = '' }) {
  const b = rel(depth);
  const fullTitle = title ? `${title} | ${site.name}` : site.name;

  const ld = jsonld
    ? jsonld
    : JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'MedicalBusiness',
        name: site.name,
        description: site.description,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'مدينة بدر',
          addressRegion: 'القاهرة',
          addressCountry: 'EG',
        },
        telephone: site.phoneIntl,
        email: site.email,
        openingHours: 'Mo-Su 00:00-23:59',
        priceRange: 'EGP',
      });

  return `<!doctype html>
<html lang="ar" dir="rtl" data-wa="${site.whatsapp}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<script>document.documentElement.classList.add('js');</script>
<title>${fullTitle}</title>
<meta name="description" content="${desc || site.description}">
<meta name="theme-color" content="#0b5cab">
<meta property="og:title" content="${fullTitle}">
<meta property="og:description" content="${desc || site.description}">
<meta property="og:type" content="website">
<meta property="og:locale" content="ar_EG">
<meta property="og:image" content="${b}assets/img/hero-banner.webp">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="${b}assets/css/style.css">
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%230b5cab'/><text x='50' y='64' font-size='38' font-family='Arial' font-weight='bold' fill='white' text-anchor='middle'>MSK</text></svg>">
${extraHead}
<script type="application/ld+json">${ld}</script>
</head>
<body class="has-mobar">
${header(depth, active)}
<main id="main">
${body}
</main>
${footer(depth)}
<script src="${b}assets/js/main.js" defer></script>
</body>
</html>`;
}

/* ---------------- Small components ---------------- */
function pageHead({ title, desc, depth = 0, crumbs = [] }) {
  const b = rel(depth);
  const items = [`<a href="${b}index.html">الرئيسية</a>`]
    .concat(
      crumbs.map((c) =>
        c.href ? `<span>/</span><a href="${b}${c.href}">${c.label}</a>` : `<span>/</span><span>${c.label}</span>`
      )
    )
    .join('');

  return `<section class="phead">
  <div class="container phead__in">
    <nav class="crumbs" aria-label="مسار التنقل">${items}</nav>
    <h1>${title}</h1>
    ${desc ? `<p>${desc}</p>` : ''}
  </div>
</section>`;
}

function ctaBand(depth = 0, opts = {}) {
  const b = rel(depth);
  return `<section class="section">
  <div class="container">
    <div class="cta reveal">
      <h2>${opts.title || 'جاهز تطمن على صحتك؟'}</h2>
      <p>${opts.text || 'احجز تحليلك الآن أو اطلب فريق السحب المنزلي، ومعملنا مفتوح 24 ساعة طوال أيام الأسبوع لخدمتك.'}</p>
      <div class="btn-row btn-row--center">
        <a class="btn btn--accent" href="${b}book.html">${I.calendar} احجز موعد الآن</a>
        <a class="btn btn--outline-light" href="${waLink()}" target="_blank" rel="noopener">${I.wa} تواصل واتساب</a>
        <a class="btn btn--outline-light" href="tel:${site.phoneIntl}">${I.phone} <span dir="ltr">${site.phone}</span></a>
      </div>
    </div>
  </div>
</section>`;
}

module.exports = { layout, pageHead, ctaBand, rel, waLink, site, I };
