const { pageHead, ctaBand, rel, waLink, site, I } = require('./layout.js');
const services = require('../data/services.js');
const packages = require('../data/packages.js');
const articles = require('../data/articles.js');

const money = (n) => `${n.toLocaleString('en-US')} <small>${site.currency}</small>`;
const totalTests = services.reduce((a, s) => a + s.tests.length, 0);

const fmtDate = (d) =>
  new Date(d).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });

/* ============================ HOME ============================ */
function home() {
  const topServices = services.slice(0, 8);
  const topPkgs = packages.filter((p) => ['basic-checkup', 'full-checkup', 'women-checkup'].includes(p.slug));
  const topPosts = articles.slice(0, 3);

  return `
<section class="hero">
  <img class="hero__bg" src="assets/img/hero-1.webp" width="1780" height="890" fetchpriority="high"
       alt="أخصائية معمل تفحص عينة تحت الميكروسكوب داخل معمل MSK للتحاليل الطبية بمدينة بدر">
  <div class="hero__veil" aria-hidden="true"></div>

  <div class="container hero__in">
    <div class="hero__text">
      <span class="eyebrow">مدينة بدر — القاهرة · مفتوح 24 ساعة</span>

      <h1 class="hero__title">دقة النتائج <span>تبدأ من هنا</span></h1>

      <p class="hero__lead">معمل تحاليل متكامل بأحدث الأجهزة</p>
      <p class="hero__sub">لنتائج دقيقة .. تشخيص أفضل .. حياة صحية</p>

      <div class="hero__feats">
        <div class="hero__feat">${I.users}<b>فريق متخصص</b><i>من الأطباء والفنيين</i></div>
        <div class="hero__feat">${I.microscope}<b>أحدث الأجهزة</b><i>وتقنيات عالمية</i></div>
        <div class="hero__feat">${I.clock}<b>سرعة في الإنجاز</b><i>النتائج في وقت قياسي</i></div>
        <div class="hero__feat">${I.shield}<b>دقة وسرية</b><i>في النتائج</i></div>
      </div>

      <div class="btn-row">
        <a class="btn btn--primary" href="book.html">${I.calendar} احجز تحليل الآن</a>
        <a class="btn btn--ghost" href="prices.html">${I.file} قائمة الأسعار</a>
      </div>
    </div>
  </div>
</section>

<section class="trustbar">
  <div class="container">
    <div class="stat-band">
      <div><b>24/7</b><span>خدمة متواصلة طوال الأسبوع</span></div>
      <div><b>+${totalTests}</b><span>تحليل متاح</span></div>
      <div><b>${services.length}</b><span>قسم تخصصي</span></div>
      <div><b>مجانًا</b><span>سحب العينة من المنزل*</span></div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="sec-head reveal">
      <span class="eyebrow">أقسام التحاليل</span>
      <h2>كل التحاليل التي تحتاجها تحت سقف واحد</h2>
      <p>${services.length} قسمًا تخصصيًا يغطي أكثر من ${totalTests} تحليل، من الفحص الدوري البسيط إلى التحاليل الجزيئية المتقدمة.</p>
    </div>

    <div class="grid g-3">
      ${topServices
        .map(
          (s) => `<a class="card reveal" href="services/${s.slug}.html">
        <span class="card__icon">${I[s.icon] || I.flask}</span>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
        <span class="card__foot">
          <span class="card__count">${s.tests.length} تحليل</span>
          <span class="card__more">التفاصيل والأسعار ${I.arrow}</span>
        </span>
      </a>`
        )
        .join('')}
    </div>

    <div class="btn-row btn-row--center mt-5">
      <a class="btn btn--ghost" href="services.html">عرض كل الأقسام (${services.length}) ${I.arrow}</a>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="split">
      <div class="reveal">
        <span class="eyebrow">لماذا معمل MSK؟</span>
        <h2>نتيجة تثق فيها، وخدمة تريحك</h2>
        <p class="mt-3" style="color:var(--muted)">
          الفرق بين معمل ومعمل ليس في الجهاز فقط، بل في طريقة التعامل مع العينة من لحظة سحبها حتى إصدار التقرير.
          في MSK نلتزم بخطوات مضبوطة في كل مرحلة.
        </p>
        <div class="grid" style="gap:20px;margin-top:26px">
          <div class="feat"><span class="feat__ic">${I.microscope}</span><div><h3>أجهزة حديثة ومعايرة</h3><p>أجهزة تعمل بتقنيات معتمدة عالميًا مع معايرة دورية وضبط جودة يومي قبل تشغيل أي عينة.</p></div></div>
          <div class="feat"><span class="feat__ic">${I.clock}</span><div><h3>سرعة في الإنجاز</h3><p>معظم النتائج جاهزة في نفس اليوم، وتحاليل الطوارئ خلال ساعة واحدة على مدار 24 ساعة.</p></div></div>
          <div class="feat"><span class="feat__ic">${I.shield}</span><div><h3>سرية تامة</h3><p>نتيجتك ملكك وحدك، ولا تُسلم لأي طرف آخر إلا بموافقتك الصريحة.</p></div></div>
          <div class="feat"><span class="feat__ic">${I.file}</span><div><h3>أسعار معلنة</h3><p>كل الأسعار منشورة على الموقع بوضوح — بدون مفاجآت أو رسوم مخفية.</p></div></div>
        </div>
      </div>
      <div class="reveal">
        <img class="split-img" src="assets/img/lab-2.webp" width="900" height="675" loading="lazy"
             alt="أخصائية تستخدم الماصة لتجهيز عينة داخل معمل MSK">
      </div>
    </div>
  </div>
</section>

<section class="section section--brand">
  <div class="container">
    <div class="sec-head reveal">
      <span class="eyebrow">الباقات والعروض</span>
      <h2>باقات فحص شاملة بأسعار موفرة</h2>
      <p>مجموعات تحاليل مختارة بعناية تغطي احتياجك بسعر أقل من طلب كل تحليل على حدة.</p>
    </div>

    <div class="grid g-3">
      ${topPkgs.map((p) => pkgCard(p, 0)).join('')}
    </div>

    <div class="btn-row btn-row--center mt-5">
      <a class="btn btn--primary" href="packages.html">شاهد كل الباقات (${packages.length}) ${I.arrow}</a>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="sec-head reveal">
      <span class="eyebrow">كيف تحجز؟</span>
      <h2>أربع خطوات بسيطة تفصلك عن نتيجتك</h2>
    </div>
    <div class="grid g-4 steps">
      <div class="card step reveal"><span class="step__n">1</span><h3>احجز موعدك</h3><p>عن طريق الموقع أو الواتساب أو الاتصال المباشر، واختر الحضور للمعمل أو السحب من المنزل.</p></div>
      <div class="card step reveal"><span class="step__n">2</span><h3>سحب العينة</h3><p>فريق مدرب يسحب العينة بأدوات معقمة تُستخدم مرة واحدة، مع الالتزام الكامل بإجراءات السلامة.</p></div>
      <div class="card step reveal"><span class="step__n">3</span><h3>التحليل والمراجعة</h3><p>تشغيل العينة على أجهزة معايرة، ثم مراجعة النتيجة من أخصائي قبل اعتمادها.</p></div>
      <div class="card step reveal"><span class="step__n">4</span><h3>استلام النتيجة</h3><p>تصلك النتيجة على الواتساب أو البريد الإلكتروني، أو تستلمها مطبوعة من المعمل.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="split">
      <div class="reveal">
        <img class="split-img" src="assets/img/lab-3.webp" width="900" height="675" loading="lazy"
             alt="أنابيب عينات دم مجهزة للتحليل في معمل MSK">
      </div>
      <div class="reveal">
        <span class="eyebrow">${'خدمة الزيارة المنزلية'}</span>
        <h2>سحب العينة في بيتك بدون عناء</h2>
        <p class="mt-3" style="color:var(--muted)">
          خدمة مثالية لكبار السن، مرضى ما بعد الجراحة، الحوامل، الأطفال، وأصحاب المواعيد المزدحمة.
          فريق سحب مدرب يصلك في الموعد الذي تحدده داخل مدينة بدر والمناطق المجاورة.
        </p>
        <ul class="badge-list mt-5">
          <li>${I.checkCircle}<span>متاحة على مدار 24 ساعة بعد الحجز المسبق</span></li>
          <li>${I.checkCircle}<span>أدوات معقمة تُستخدم مرة واحدة فقط</span></li>
          <li>${I.checkCircle}<span>نقل العينات في حافظات مبردة للحفاظ على دقتها</span></li>
          <li>${I.checkCircle}<span>الخدمة مجانية عند طلب باقة أو تحاليل بقيمة 500 جنيه فأكثر</span></li>
        </ul>
        <div class="btn-row mt-5">
          <a class="btn btn--primary" href="home-visit.html">تفاصيل الخدمة ${I.arrow}</a>
          <a class="btn btn--wa" href="${waLink('السلام عليكم، أرغب في طلب خدمة سحب عينة من المنزل.')}" target="_blank" rel="noopener">${I.wa} اطلب الخدمة</a>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section section--brand">
  <div class="container">
    <div class="sec-head reveal">
      <span class="eyebrow">المكتبة الطبية</span>
      <h2>مقالات تشرح لك تحاليلك ببساطة</h2>
      <p>محتوى مبسط وموثوق يساعدك على فهم نتائجك والتحضير الصحيح لتحاليلك.</p>
    </div>
    <div class="grid g-3">
      ${topPosts.map((a) => postCard(a, 0)).join('')}
    </div>
    <div class="btn-row btn-row--center mt-5">
      <a class="btn btn--ghost" href="articles.html">كل المقالات (${articles.length}) ${I.arrow}</a>
    </div>
  </div>
</section>

${ctaBand(0)}`;
}

/* ---------- shared cards ---------- */
function pkgCard(p, depth) {
  const b = rel(depth);
  return `<div class="pkg ${p.featured ? 'pkg--featured' : ''} reveal">
    ${p.badge ? `<span class="pkg__badge">${p.badge}</span>` : ''}
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="pkg__price">
      <b>${p.price.toLocaleString('en-US')}</b>
      <small>${site.currency}</small>
      ${p.oldPrice ? `<del>${p.oldPrice.toLocaleString('en-US')} ${site.currency}</del>` : ''}
    </div>
    <ul class="pkg__list">
      ${p.items.map((i) => `<li>${I.check}<span>${i}</span></li>`).join('')}
    </ul>
    <a class="btn btn--primary btn--block" href="${b}book.html?pkg=${p.slug}">احجز الباقة</a>
  </div>`;
}

function postCard(a, depth) {
  const b = rel(depth);
  return `<a class="post reveal" href="${b}articles/${a.slug}.html">
    <img class="post__img" src="${b}assets/img/${a.img}" width="640" height="400" loading="lazy" alt="${a.title}">
    <div class="post__body">
      <div class="post__meta">
        <span class="post__cat">${a.cat}</span>
        <span>${a.read} دقائق قراءة</span>
      </div>
      <h3>${a.title}</h3>
      <p>${a.excerpt}</p>
      <span class="card__more">اقرأ المقال ${I.arrow}</span>
    </div>
  </a>`;
}

/* ============================ ABOUT ============================ */
function about() {
  return `
${pageHead({
  title: 'من نحن',
  desc: 'تعرف على معمل MSK للتحاليل الطبية بمدينة بدر — رؤيتنا، إمكانياتنا، والتزامنا تجاه كل عينة تصل إلينا.',
  crumbs: [{ label: 'من نحن' }],
})}

<section class="section">
  <div class="container">
    <div class="split">
      <div class="reveal">
        <span class="eyebrow">قصتنا</span>
        <h2>معمل بُني على فكرة واحدة: النتيجة الصحيحة أمانة</h2>
        <p class="mt-3" style="color:var(--muted)">
          بدأ معمل MSK في مدينة بدر بهدف واضح: أن يجد أهل المدينة والمناطق المجاورة معملًا يثقون فيه،
          يعمل على مدار الساعة، بأسعار معلنة لا تحتاج مساومة، وبنتائج يعتمد عليها الطبيب في قراره.
        </p>
        <p class="mt-3" style="color:var(--muted)">
          نتعامل مع كل عينة باعتبارها قرارًا طبيًا سيُبنى عليها علاج إنسان. لهذا وضعنا خطوات مراجعة صارمة:
          لا يخرج تقرير من المعمل قبل أن يمر على مراجعة أخصائي، وأي نتيجة حرجة أو غير متوقعة يُعاد فحصها
          ويتم إبلاغ المريض أو طبيبه فورًا.
        </p>
        <ul class="badge-list mt-5">
          <li>${I.checkCircle}<span>خدمة متواصلة 24 ساعة طوال أيام الأسبوع بما فيها الإجازات</span></li>
          <li>${I.checkCircle}<span>أكثر من ${totalTests} تحليلًا في ${services.length} قسمًا تخصصيًا</span></li>
          <li>${I.checkCircle}<span>فريق من أطباء الباثولوجيا الإكلينيكية والفنيين المتخصصين</span></li>
          <li>${I.checkCircle}<span>أسعار معلنة على الموقع بالكامل</span></li>
        </ul>
      </div>
      <div class="reveal">
        <img class="split-img" src="assets/img/lab-1.webp" width="900" height="675" loading="lazy"
             alt="عينات دم مجهزة داخل معمل MSK للتحاليل الطبية">
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="sec-head reveal">
      <span class="eyebrow">مبادئنا</span>
      <h2>ما الذي نلتزم به تجاهك؟</h2>
    </div>
    <div class="grid g-3">
      <div class="card reveal"><span class="card__icon">${I.target}</span><h3>الدقة أولًا</h3><p>ضبط جودة داخلي يومي على كل جهاز، ومشاركة في برامج ضبط الجودة الخارجية لمقارنة أدائنا بمعامل أخرى.</p></div>
      <div class="card reveal"><span class="card__icon">${I.shield}</span><h3>الخصوصية</h3><p>بياناتك ونتائجك سرية تمامًا، ولا تُسلم النتيجة إلا لصاحبها أو لمن يفوضه كتابيًا.</p></div>
      <div class="card reveal"><span class="card__icon">${I.clock}</span><h3>احترام وقتك</h3><p>مواعيد محددة، وقت انتظار قصير، ونتائج تصلك في موعدها المعلن دون تأخير.</p></div>
      <div class="card reveal"><span class="card__icon">${I.file}</span><h3>الشفافية</h3><p>سعر كل تحليل معلن مسبقًا، وتخبرك بالسعر النهائي قبل سحب العينة.</p></div>
      <div class="card reveal"><span class="card__icon">${I.users}</span><h3>التعامل الإنساني</h3><p>فريق مدرب على التعامل مع الأطفال وكبار السن ومرضى الحالات الحرجة بصبر ولطف.</p></div>
      <div class="card reveal"><span class="card__icon">${I.plus}</span><h3>التطوير المستمر</h3><p>تدريب دوري للفريق ومتابعة لأحدث البروتوكولات والتقنيات في الطب المعملي.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="card reveal" style="padding:clamp(26px,4vw,48px)">
      <div class="stat-band">
        <div><b>24/7</b><span>ساعات العمل</span></div>
        <div><b>+${totalTests}</b><span>تحليل متاح</span></div>
        <div><b>${services.length}</b><span>قسم تخصصي</span></div>
        <div><b>${packages.length}</b><span>باقة فحص</span></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--brand">
  <div class="container">
    <div class="split">
      <div class="reveal">
        <img class="split-img" src="assets/img/lab-3.webp" width="900" height="675" loading="lazy" alt="أجهزة التحليل داخل معمل MSK">
      </div>
      <div class="reveal">
        <span class="eyebrow">فريق العمل</span>
        <h2>من يقف خلف نتيجتك؟</h2>
        <p class="mt-3" style="color:var(--muted)">يعمل في معمل MSK فريق متكامل، لكل دور منه مسؤولية محددة في رحلة عينتك:</p>
        <div class="grid" style="gap:18px;margin-top:24px">
          <div class="feat"><span class="feat__ic">${I.user}</span><div><h3>استشاري الباثولوجيا الإكلينيكية</h3><p>يشرف على المعمل ويراجع ويعتمد التقارير، خاصة الحالات غير الطبيعية.</p></div></div>
          <div class="feat"><span class="feat__ic">${I.microscope}</span><div><h3>أخصائيو التحاليل</h3><p>يشغّلون العينات ويراجعون النتائج ويتابعون ضبط الجودة على الأجهزة.</p></div></div>
          <div class="feat"><span class="feat__ic">${I.drop}</span><div><h3>فنيو سحب العينات</h3><p>مدرَّبون على السحب الصحيح للأطفال وكبار السن والأوردة الصعبة.</p></div></div>
          <div class="feat"><span class="feat__ic">${I.users}</span><div><h3>خدمة العملاء</h3><p>يستقبلون حجوزاتك ويتابعون معك تسليم النتائج والاستفسارات.</p></div></div>
        </div>
      </div>
    </div>
  </div>
</section>

${ctaBand(0)}`;
}

/* ============================ QUALITY ============================ */
function quality() {
  return `
${pageHead({
  title: 'الجودة وضبط النتائج',
  desc: 'كيف نضمن دقة نتائجك؟ تعرف على مراحل ضبط الجودة في معمل MSK من استقبال العينة حتى اعتماد التقرير.',
  crumbs: [{ label: 'الجودة والاعتماد' }],
})}

<section class="section">
  <div class="container">
    <div class="sec-head reveal">
      <span class="eyebrow">منظومة الجودة</span>
      <h2>رحلة عينتك داخل المعمل</h2>
      <p>أي خطأ في أي مرحلة يفسد النتيجة مهما كان الجهاز متطورًا. لهذا نضبط كل مرحلة على حدة.</p>
    </div>

    <div class="grid g-3 steps">
      <div class="card step reveal"><span class="step__n">1</span><h3>ما قبل التحليل</h3><p>التأكد من هوية المريض، صحة التحضير (الصيام والتوقيت)، اختيار الأنبوبة الصحيحة، والترميز الفوري للعينة لمنع أي خلط.</p></div>
      <div class="card step reveal"><span class="step__n">2</span><h3>النقل والحفظ</h3><p>نقل العينات في حافظات مبردة ذات درجة حرارة مضبوطة، وفصل البلازما أو السيرم خلال المدة القياسية.</p></div>
      <div class="card step reveal"><span class="step__n">3</span><h3>مرحلة التحليل</h3><p>تشغيل عينات ضبط الجودة على كل جهاز قبل بدء العمل يوميًا، ولا تُشغّل عينات المرضى إلا بعد اجتياز نتائج الضبط.</p></div>
      <div class="card step reveal"><span class="step__n">4</span><h3>المراجعة والاعتماد</h3><p>مراجعة كل نتيجة غير طبيعية، إعادة الفحص عند الشك، ومقارنة النتيجة بالنتائج السابقة للمريض (Delta Check).</p></div>
      <div class="card step reveal"><span class="step__n">5</span><h3>القيم الحرجة</h3><p>عند ظهور نتيجة تهدد الحياة، يتصل المعمل بالمريض أو طبيبه فورًا ولا ينتظر استلام التقرير.</p></div>
      <div class="card step reveal"><span class="step__n">6</span><h3>الأرشفة والتتبع</h3><p>حفظ العينات للمدة القياسية لإمكانية إعادة الفحص، وأرشفة إلكترونية آمنة لكل التقارير.</p></div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="split">
      <div class="reveal">
        <span class="eyebrow">ضبط الجودة</span>
        <h2>لا نعتمد على الجهاز وحده</h2>
        <p class="mt-3" style="color:var(--muted)">
          الجهاز الحديث لا يعني نتيجة صحيحة تلقائيًا. الجهاز يحتاج معايرة، ومواد ضبط جودة، ومراجعة بشرية.
        </p>
        <ul class="badge-list mt-5">
          <li>${I.checkCircle}<div><strong>ضبط جودة داخلي يومي (IQC):</strong> عينات معلومة القيمة تُشغّل قبل عينات المرضى، وتُرصد نتائجها على مخططات ليفي-جينينجز.</div></li>
          <li>${I.checkCircle}<div><strong>ضبط جودة خارجي (EQA):</strong> مشاركة دورية في برامج المقارنة بين المعامل للتأكد من توافق نتائجنا مع القيم المرجعية.</div></li>
          <li>${I.checkCircle}<div><strong>معايرة دورية:</strong> لكل جهاز جدول معايرة موثّق، وتُعاد المعايرة بعد أي صيانة أو تغيير في تشغيلة الكواشف.</div></li>
          <li>${I.checkCircle}<div><strong>مراجعة الفيلم الدموي:</strong> أي صورة دم بها نتيجة غير طبيعية تُراجع يدويًا تحت الميكروسكوب.</div></li>
          <li>${I.checkCircle}<div><strong>تتبع كامل:</strong> كل تقرير مرتبط برقم عينة وتاريخ ووقت التشغيل والمشغّل والمراجع.</div></li>
        </ul>
      </div>
      <div class="reveal">
        <img class="split-img" src="assets/img/lab-2.webp" width="900" height="675" loading="lazy" alt="ضبط الجودة داخل معمل MSK">
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="alert alert--info reveal">
      ${I.info}
      <div>
        <strong>ملاحظة عن المعدلات المرجعية:</strong>
        تختلف المعدلات الطبيعية من معمل لآخر حسب الجهاز والكاشف المستخدم. لهذا قارن دائمًا نتيجتك بالمعدل
        المطبوع في نفس التقرير، ولا تقارنها بمعدل تقرير من معمل آخر. وعند المتابعة الدورية، يُفضل الالتزام
        بنفس المعمل للحصول على مقارنة صحيحة.
      </div>
    </div>
  </div>
</section>

${ctaBand(0)}`;
}

/* ============================ SERVICES INDEX ============================ */
function servicesIndex() {
  return `
${pageHead({
  title: 'أقسام التحاليل والخدمات',
  desc: `${services.length} قسمًا تخصصيًا وأكثر من ${totalTests} تحليلًا في معمل MSK بمدينة بدر، بأسعار معلنة ونتائج سريعة.`,
  crumbs: [{ label: 'الخدمات' }],
})}

<section class="section">
  <div class="container">
    <div class="sec-head reveal">
      <h2>اختر القسم الذي تبحث عنه</h2>
      <p>كل قسم يحتوي على قائمة التحاليل الكاملة مع السعر ومدة ظهور النتيجة وإرشادات التحضير.</p>
    </div>

    <div class="grid g-3">
      ${services
        .map(
          (s) => `<a class="card reveal" href="services/${s.slug}.html">
        <span class="card__icon">${I[s.icon] || I.flask}</span>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
        <span class="card__foot">
          <span class="card__count">${s.tests.length} تحليل</span>
          <span class="card__more">التفاصيل ${I.arrow}</span>
        </span>
      </a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="sec-head reveal">
      <span class="eyebrow">خدمات إضافية</span>
      <h2>خدمات تسهّل عليك رحلة التحليل</h2>
    </div>
    <div class="grid g-3">
      <a class="card reveal" href="home-visit.html"><span class="card__icon">${I.truck}</span><h3>سحب عينات من المنزل</h3><p>فريق مدرب يصلك في بيتك داخل مدينة بدر والمناطق المجاورة، على مدار 24 ساعة بحجز مسبق.</p><span class="card__foot"><span class="card__more">التفاصيل ${I.arrow}</span></span></a>
      <a class="card reveal" href="packages.html"><span class="card__icon">${I.star}</span><h3>باقات الفحص الشامل</h3><p>${packages.length} باقة مختارة تغطي الفحص الدوري وصحة المرأة والرجل والسكري وما قبل الزواج.</p><span class="card__foot"><span class="card__more">شاهد الباقات ${I.arrow}</span></span></a>
      <a class="card reveal" href="corporate.html"><span class="card__icon">${I.building}</span><h3>خدمات الشركات والمصانع</h3><p>عقود فحص دوري للعاملين وتحاليل ما قبل التوظيف بأسعار خاصة وتقارير مجمعة.</p><span class="card__foot"><span class="card__more">التفاصيل ${I.arrow}</span></span></a>
      <a class="card reveal" href="results.html"><span class="card__icon">${I.download}</span><h3>استلام النتائج</h3><p>استلم نتيجتك على الواتساب أو البريد الإلكتروني، أو مطبوعة من المعمل في أي وقت.</p><span class="card__foot"><span class="card__more">كيف أستلم؟ ${I.arrow}</span></span></a>
      <a class="card reveal" href="book.html"><span class="card__icon">${I.calendar}</span><h3>حجز موعد مسبق</h3><p>احجز موعدك لتفادي الانتظار، خاصة لتحاليل الصيام في ساعات الصباح الأولى.</p><span class="card__foot"><span class="card__more">احجز الآن ${I.arrow}</span></span></a>
      <a class="card reveal" href="prices.html"><span class="card__icon">${I.file}</span><h3>قائمة الأسعار الكاملة</h3><p>ابحث عن أي تحليل بالاسم العربي أو الإنجليزي واعرف سعره ومدة ظهور نتيجته فورًا.</p><span class="card__foot"><span class="card__more">تصفح القائمة ${I.arrow}</span></span></a>
    </div>
  </div>
</section>

${ctaBand(0)}`;
}

/* ============================ SERVICE DETAIL ============================ */
function serviceDetail(s) {
  const others = services.filter((x) => x.slug !== s.slug);

  const rows = s.tests
    .map(
      (t) => `<tr>
    <td data-label="التحليل"><span class="t-name">${t.name}</span><span class="t-en">${t.en}</span></td>
    <td data-label="مدة النتيجة"><span class="t-time">${t.time}</span></td>
    <td data-label="السعر"><span class="t-price">${money(t.price)}</span></td>
  </tr>`
    )
    .join('');

  return `
${pageHead({
  title: s.title,
  desc: s.short,
  depth: 1,
  crumbs: [{ href: 'services.html', label: 'الخدمات' }, { label: s.title }],
})}

<section class="section">
  <div class="container with-side">
    <div>
      <div class="card reveal" style="margin-bottom:24px">
        <img class="split-img" style="aspect-ratio:21/9;margin-bottom:22px" src="../assets/img/${s.img}"
             width="1100" height="470" loading="lazy" alt="${s.title} في معمل MSK">
        <h2>عن قسم ${s.title}</h2>
        <p class="mt-3" style="color:var(--muted)">${s.intro}</p>

        <div class="alert alert--warn mt-5">
          ${I.alert}
          <div><strong>التحضير قبل التحليل:</strong> ${s.prep}</div>
        </div>
      </div>

      <h2 class="reveal" style="margin-bottom:16px">التحاليل والأسعار (${s.tests.length} تحليل)</h2>

      <div class="table-wrap reveal">
        <div class="table-scroll">
          <table class="ptable">
            <thead>
              <tr><th>التحليل</th><th>مدة ظهور النتيجة</th><th>السعر</th></tr>
            </thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      </div>

      <p class="finder__note reveal" style="margin-top:14px">
        ${I.info} الأسعار استرشادية وقابلة للتغيير — يُرجى تأكيدها بالاتصال على
        <a href="tel:${site.phoneIntl}" dir="ltr" style="color:var(--brand);font-weight:700">${site.phone}</a>
      </p>

      <div class="btn-row mt-5 reveal">
        <a class="btn btn--primary" href="../book.html?service=${s.slug}">${I.calendar} احجز من هذا القسم</a>
        <a class="btn btn--wa" href="${waLink(`السلام عليكم، أرغب في الاستفسار عن تحاليل قسم: ${s.title}`)}" target="_blank" rel="noopener">${I.wa} استفسر على واتساب</a>
      </div>
    </div>

    <aside class="side">
      <div class="side__box side__cta">
        <h4>احجز الآن</h4>
        <p>معملنا مفتوح 24 ساعة، ويمكنك طلب سحب العينة من المنزل داخل مدينة بدر.</p>
        <div class="btn-row" style="flex-direction:column">
          <a class="btn btn--accent btn--block" href="../book.html">${I.calendar} حجز موعد</a>
          <a class="btn btn--outline-light btn--block" href="tel:${site.phoneIntl}">${I.phone} <span dir="ltr">${site.phone}</span></a>
        </div>
      </div>

      <div class="side__box">
        <h4>أقسام أخرى</h4>
        <nav class="side__list">
          ${others.map((o) => `<a href="${o.slug}.html">${o.title}</a>`).join('')}
        </nav>
      </div>

      <div class="side__box">
        <h4>روابط مفيدة</h4>
        <nav class="side__list">
          <a href="../prices.html">قائمة الأسعار الكاملة</a>
          <a href="../packages.html">الباقات والعروض</a>
          <a href="../home-visit.html">الزيارة المنزلية</a>
          <a href="../results.html">استلام النتائج</a>
          <a href="../faq.html">الأسئلة الشائعة</a>
        </nav>
      </div>
    </aside>
  </div>
</section>

${ctaBand(1)}`;
}

/* ============================ PRICES ============================ */
function prices() {
  let i = 0;
  const rows = services
    .map((s) =>
      s.tests
        .map((t) => {
          i++;
          return `<tr data-i="${i}" data-c="${s.slug}" data-p="${t.price}" data-n="${t.name}"
       data-k="${t.name} ${t.en} ${s.title}">
    <td data-label="التحليل"><span class="t-name">${t.name}</span><span class="t-en">${t.en}</span></td>
    <td data-label="القسم"><span class="t-cat">${s.title}</span></td>
    <td data-label="مدة النتيجة"><span class="t-time">${t.time}</span></td>
    <td data-label="السعر"><span class="t-price">${money(t.price)}</span></td>
  </tr>`;
        })
        .join('')
    )
    .join('');

  return `
${pageHead({
  title: 'قائمة أسعار التحاليل',
  desc: `أسعار أكثر من ${totalTests} تحليلًا في معمل MSK بمدينة بدر. ابحث عن التحليل بالاسم العربي أو الإنجليزي واعرف سعره ومدة ظهور نتيجته.`,
  crumbs: [{ label: 'قائمة الأسعار' }],
})}

<section class="section">
  <div class="container">

    <div class="finder reveal">
      <div class="finder__row">
        <div class="field">
          <input type="search" data-search placeholder="ابحث باسم التحليل بالعربي أو الإنجليزي… مثال: فيتامين د أو CBC" aria-label="ابحث عن تحليل">
          ${I.search.replace('<svg', '<svg class="field__ic"')}
        </div>
        <div class="field">
          <select data-cat aria-label="تصفية حسب القسم">
            <option value="">كل الأقسام</option>
            ${services.map((s) => `<option value="${s.slug}">${s.title}</option>`).join('')}
          </select>
          ${I.filter.replace('<svg', '<svg class="field__ic"')}
        </div>
        <div class="field">
          <select data-sort aria-label="ترتيب النتائج">
            <option value="">الترتيب الافتراضي</option>
            <option value="price-asc">السعر: من الأقل للأعلى</option>
            <option value="price-desc">السعر: من الأعلى للأقل</option>
            <option value="name">الاسم أبجديًا</option>
          </select>
          ${I.chevron.replace('<svg', '<svg class="field__ic"')}
        </div>
      </div>
      <div class="finder__note">
        ${I.info}
        <span>عدد التحاليل المعروضة: <strong data-count>${totalTests}</strong> من إجمالي ${totalTests} تحليلًا</span>
      </div>
    </div>

    <div class="table-wrap reveal">
      <div class="table-scroll">
        <table class="ptable">
          <thead>
            <tr><th>التحليل</th><th>القسم</th><th>مدة النتيجة</th><th>السعر</th></tr>
          </thead>
          <tbody data-rows>${rows}</tbody>
        </table>
      </div>
      <div class="empty" data-empty hidden>
        ${I.search}
        <h3>لا توجد نتائج مطابقة</h3>
        <p>جرّب كلمة بحث أخرى، أو تواصل معنا على <a href="tel:${site.phoneIntl}" dir="ltr" style="color:var(--brand);font-weight:700">${site.phone}</a> للاستفسار عن التحليل الذي تبحث عنه.</p>
      </div>
    </div>

    <div class="grid g-2 mt-5">
      <div class="alert alert--warn reveal">
        ${I.alert}
        <div><strong>تنويه هام:</strong> الأسعار المعروضة استرشادية وقابلة للتغيير دون إشعار مسبق. يُرجى تأكيد السعر النهائي بالاتصال بالمعمل أو عبر الواتساب قبل إجراء التحليل.</div>
      </div>
      <div class="alert alert--info reveal">
        ${I.info}
        <div><strong>وفّر أكثر:</strong> إذا كنت ستجري عدة تحاليل معًا، راجع <a href="packages.html" style="color:var(--brand);font-weight:700">صفحة الباقات</a> — قد تجد باقة جاهزة تغطي احتياجك بسعر أقل.</div>
      </div>
    </div>

  </div>
</section>

${ctaBand(0)}`;
}

/* ============================ PACKAGES ============================ */
function packagesPage() {
  return `
${pageHead({
  title: 'الباقات والعروض',
  desc: `${packages.length} باقة فحص شاملة في معمل MSK بمدينة بدر بأسعار موفرة — فحص دوري، صحة المرأة والرجل، السكري، ما قبل الزواج والعمليات.`,
  crumbs: [{ label: 'الباقات والعروض' }],
})}

<section class="section">
  <div class="container">
    <div class="sec-head reveal">
      <h2>باقات مصممة لتغطي احتياجك بأقل تكلفة</h2>
      <p>كل باقة عبارة عن مجموعة تحاليل مترابطة طبيًا، سعرها أقل من مجموع أسعار التحاليل منفردة.</p>
    </div>

    <div class="grid g-3">
      ${packages.map((p) => pkgCard(p, 0)).join('')}
    </div>

    <div class="alert alert--warn mt-5 reveal">
      ${I.alert}
      <div>
        <strong>ملاحظة:</strong> الباقات لا تُغني عن استشارة الطبيب، وقد يحتاج طبيبك إضافة أو حذف تحاليل حسب حالتك.
        يمكنك دائمًا طلب باقة مخصصة عبر الواتساب وسنجهزها لك بسعر مناسب. الأسعار قابلة للتغيير.
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="sec-head reveal">
      <h2>تحتاج باقة مخصصة؟</h2>
      <p>أرسل لنا صورة من روشتة الطبيب على الواتساب، وسنرسل لك السعر الإجمالي ومدة ظهور النتائج خلال دقائق.</p>
    </div>
    <div class="btn-row btn-row--center">
      <a class="btn btn--wa" href="${waLink('السلام عليكم، أرغب في تسعير مجموعة تحاليل مخصصة (سأرسل صورة الروشتة).')}" target="_blank" rel="noopener">${I.wa} أرسل الروشتة على واتساب</a>
      <a class="btn btn--ghost" href="prices.html">${I.file} تصفح كل الأسعار</a>
    </div>
  </div>
</section>

${ctaBand(0)}`;
}

module.exports = { home, about, quality, servicesIndex, serviceDetail, prices, packagesPage, pkgCard, postCard, money, totalTests, fmtDate };
