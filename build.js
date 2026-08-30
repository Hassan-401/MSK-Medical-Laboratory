/* =========================================================
   MSK Medical Laboratory — مولّد صفحات الموقع
   التشغيل:  node build.js
   ========================================================= */
const fs = require('fs');
const path = require('path');

const { layout } = require('./build/layout.js');
const site = require('./data/site.js');
const services = require('./data/services.js');
const articles = require('./data/articles.js');
const core = require('./build/pages-core.js');
const extra = require('./build/pages-extra.js');

const ROOT = __dirname;
const write = (rel, html) => {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
  return rel;
};

const made = [];
const page = (rel, opts) => made.push(write(rel, layout(opts)));

/* ---------------- الصفحات الرئيسية ---------------- */
page('index.html', {
  title: '',
  desc: site.description,
  active: 'index.html',
  body: core.home(),
});

page('about.html', {
  title: 'من نحن',
  desc: 'تعرف على معمل MSK للتحاليل الطبية بمدينة بدر — القاهرة: مبادئنا، فريقنا، وإمكانياتنا.',
  active: 'about.html',
  body: core.about(),
});

page('quality.html', {
  title: 'الجودة وضبط النتائج',
  desc: 'منظومة ضبط الجودة في معمل MSK من استقبال العينة حتى اعتماد التقرير.',
  active: 'quality.html',
  body: core.quality(),
});

page('services.html', {
  title: 'أقسام التحاليل والخدمات',
  desc: `${services.length} قسمًا تخصصيًا وأكثر من ${core.totalTests} تحليلًا في معمل MSK بمدينة بدر.`,
  active: 'services.html',
  body: core.servicesIndex(),
});

page('prices.html', {
  title: 'قائمة أسعار التحاليل',
  desc: `أسعار أكثر من ${core.totalTests} تحليلًا في معمل MSK بمدينة بدر — ابحث بالاسم العربي أو الإنجليزي.`,
  active: 'prices.html',
  body: core.prices(),
});

page('packages.html', {
  title: 'الباقات والعروض',
  desc: 'باقات فحص شاملة بأسعار موفرة في معمل MSK بمدينة بدر.',
  active: 'packages.html',
  body: core.packagesPage(),
});

page('home-visit.html', {
  title: 'خدمة سحب العينات من المنزل',
  desc: 'اطلب فريق سحب العينات ليصلك في منزلك بمدينة بدر والمناطق المجاورة على مدار 24 ساعة.',
  active: 'home-visit.html',
  body: extra.homeVisit(),
});

page('corporate.html', {
  title: 'خدمات الشركات والمصانع',
  desc: 'عقود فحص طبي دوري للعاملين وتحاليل ما قبل التوظيف بأسعار تعاقدية.',
  active: 'corporate.html',
  body: extra.corporate(),
});

page('results.html', {
  title: 'استلام النتائج',
  desc: 'استلم نتيجة تحاليلك على الواتساب أو البريد الإلكتروني أو مطبوعة من المعمل.',
  active: 'results.html',
  body: extra.results(),
});

page('book.html', {
  title: 'حجز موعد تحليل',
  desc: 'احجز موعد تحليلك في معمل MSK أو اطلب سحب العينة من منزلك خلال دقيقة.',
  active: 'book.html',
  body: extra.book(),
});

page('contact.html', {
  title: 'تواصل معنا',
  desc: `تواصل مع معمل MSK بمدينة بدر — ${site.phone} — ${site.email} — مفتوح 24 ساعة.`,
  active: 'contact.html',
  body: extra.contact(),
});

const faq = extra.faqPage();
page('faq.html', {
  title: 'الأسئلة الشائعة',
  desc: 'إجابات على أكثر الأسئلة تكرارًا عن المواعيد والصيام والأسعار واستلام النتائج.',
  active: 'faq.html',
  body: faq.body,
  jsonld: faq.jsonld,
});

page('articles.html', {
  title: 'المقالات الطبية',
  desc: `${articles.length} مقالًا مبسطًا يشرح التحاليل الطبية والتحضير الصحيح لها.`,
  active: 'articles.html',
  body: extra.articlesIndex(),
});

page('privacy.html', {
  title: 'سياسة الخصوصية',
  desc: 'كيف يتعامل معمل MSK مع بياناتك الشخصية ونتائج تحاليلك.',
  body: extra.privacy(),
});

page('terms.html', {
  title: 'شروط الاستخدام',
  desc: 'شروط استخدام موقع معمل MSK والتنويه الطبي الخاص بالمحتوى.',
  body: extra.terms(),
});

page('404.html', {
  title: 'الصفحة غير موجودة',
  desc: 'الصفحة المطلوبة غير موجودة على موقع معمل MSK للتحاليل الطبية. يمكنك العودة للصفحة الرئيسية أو تصفح أقسام التحاليل وقائمة الأسعار.',
  body: extra.notFound(),
});

/* ---------------- صفحات الأقسام ---------------- */
services.forEach((s) => {
  page(`services/${s.slug}.html`, {
    title: s.title,
    desc: `${s.short} — الأسعار ومدة ظهور النتيجة وإرشادات التحضير في معمل MSK بمدينة بدر.`,
    depth: 1,
    active: 'services.html',
    body: core.serviceDetail(s),
  });
});

/* ---------------- صفحات المقالات ---------------- */
articles.forEach((a) => {
  const art = extra.articleDetail(a);
  page(`articles/${a.slug}.html`, {
    title: a.title,
    desc: a.excerpt,
    depth: 1,
    active: 'articles.html',
    body: art.body,
    jsonld: art.jsonld,
  });
});

/* ---------------- sitemap + robots ---------------- */
const BASE = 'https://www.msk-lab.com';
const urls = made.map((f) => `  <url><loc>${BASE}/${f.replace(/\\/g, '/')}</loc></url>`).join('\n');
write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${BASE}/sitemap.xml\n`);

console.log(`✔ تم إنشاء ${made.length} صفحة + sitemap.xml + robots.txt`);
console.log(`  · ${services.length} قسم تحاليل · ${core.totalTests} تحليل · ${articles.length} مقال`);
