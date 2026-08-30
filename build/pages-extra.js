const { pageHead, ctaBand, waLink, site, I } = require('./layout.js');
const services = require('../data/services.js');
const packages = require('../data/packages.js');
const articles = require('../data/articles.js');
const { postCard, totalTests, fmtDate } = require('./pages-core.js');

/* ---------------- FAQ data ---------------- */
const faqs = [
  {
    q: 'ما هي مواعيد عمل معمل MSK؟',
    a: 'المعمل يعمل على مدار 24 ساعة طوال أيام الأسبوع، بما في ذلك الجمعة والعطلات الرسمية والأعياد. يمكنك الحضور في أي وقت، لكن يُفضل الحجز المسبق لتحاليل الصيام في ساعات الصباح الأولى.',
  },
  {
    q: 'أين يقع المعمل؟',
    a: 'المعمل في مدينة بدر بمحافظة القاهرة. للحصول على الموقع بالتفصيل والاتجاهات، تواصل معنا على الواتساب أو الهاتف: 01154649393.',
  },
  {
    q: 'هل أحتاج إلى صيام قبل التحليل؟',
    a: 'يعتمد على نوع التحليل. السكر الصائم وبروفايل الدهون والإنسولين تحتاج صيامًا من 8 إلى 12 ساعة (يُسمح بالماء فقط). بينما صورة الدم والسكر التراكمي والغدة الدرقية وفيتامين د لا تحتاج صيامًا. تواصل معنا قبل الحضور لنخبرك بالتحضير المطلوب لتحليلك.',
  },
  {
    q: 'كم يستغرق ظهور النتيجة؟',
    a: 'معظم التحاليل الروتينية تظهر نتيجتها في نفس اليوم، وبعضها خلال ساعة أو ساعتين. التحاليل المتخصصة مثل الهرمونات المتقدمة والـ PCR وبانلات الحساسية تستغرق من يومين إلى أسبوع. مدة كل تحليل مذكورة بجانبه في صفحة الأسعار.',
  },
  {
    q: 'كيف أستلم نتيجة التحليل؟',
    a: 'يمكنك استلام النتيجة بثلاث طرق: على الواتساب كملف PDF، على بريدك الإلكتروني، أو مطبوعة من مقر المعمل. النتيجة لا تُسلم إلا لصاحبها أو لمن يفوضه.',
  },
  {
    q: 'هل تقدمون خدمة سحب العينات من المنزل؟',
    a: 'نعم، خدمة الزيارة المنزلية متاحة داخل مدينة بدر والمناطق المجاورة على مدار 24 ساعة بحجز مسبق. الخدمة مجانية عند طلب تحاليل بقيمة 500 جنيه فأكثر، وبرسوم رمزية فيما دون ذلك.',
  },
  {
    q: 'هل يمكنني عمل تحاليل بدون روشتة من الطبيب؟',
    a: 'نعم، يمكنك طلب أي تحليل أو باقة فحص دوري بدون روشتة. لكن ننصح دائمًا بمناقشة النتائج مع طبيبك، لأن تفسير النتيجة يحتاج ربطها بحالتك السريرية وتاريخك المرضي.',
  },
  {
    q: 'ما هي طرق الدفع المتاحة؟',
    a: 'نقبل الدفع النقدي في المعمل، بالإضافة إلى التحويل عبر المحافظ الإلكترونية والفيزا. للحجوزات المنزلية يتم الدفع عند وصول فريق السحب.',
  },
  {
    q: 'هل تتعاملون مع شركات التأمين الطبي؟',
    a: 'نتعامل مع عدد من جهات التأمين وشركات التعاقد. برجاء التواصل معنا مسبقًا على 01154649393 لتأكيد قبول تأمينك قبل الحضور.',
  },
  {
    q: 'هل يمكن إعادة التحليل مجانًا لو كانت النتيجة غير متوقعة؟',
    a: 'نعم. إذا كانت النتيجة لا تتفق مع الحالة السريرية أو مع نتائج سابقة، نعيد الفحص على نفس العينة أو نطلب عينة جديدة دون أي رسوم إضافية، حرصًا على دقة النتيجة.',
  },
  {
    q: 'ما مدة صلاحية نتيجة التحليل؟',
    a: 'تعتمد على نوع التحليل والغرض منه. تحاليل ما قبل العمليات عادة صالحة لمدة شهر، وتحاليل المتابعة الدورية للسكري كل 3 إلى 6 شهور. اسأل طبيبك عن التوقيت المناسب لإعادة تحليلك.',
  },
  {
    q: 'هل بياناتي ونتائجي سرية؟',
    a: 'نعم تمامًا. نتائجك بيانات طبية سرية لا يطلع عليها أحد سوى الفريق المختص، ولا تُسلم لأي طرف ثالث — بما في ذلك أفراد العائلة — إلا بموافقتك الصريحة.',
  },
  {
    q: 'هل التحاليل مؤلمة؟ وماذا لو كنت أخاف من الإبر؟',
    a: 'سحب العينة يستغرق أقل من دقيقة، والألم بسيط جدًا ولحظي. فريقنا مدرب على التعامل مع الأوردة الصعبة والأطفال ومن يعانون من رهاب الإبر. أخبر فني السحب مسبقًا حتى يتعامل معك بالطريقة المناسبة.',
  },
  {
    q: 'هل يمكن عمل تحاليل للأطفال والرضع؟',
    a: 'نعم، ولدينا فنيون مدربون على سحب عينات الأطفال والرضع بكميات صغيرة وبأدوات مخصصة لهم. يفضل الحجز المسبق وإحضار الطفل مرتاحًا وغير جائع لفترة طويلة إلا إذا كان التحليل يتطلب صيامًا.',
  },
];

/* ============================ HOME VISIT ============================ */
function homeVisit() {
  return `
${pageHead({
  title: 'خدمة سحب العينات من المنزل',
  desc: 'اطلب فريق سحب العينات من معمل MSK ليصلك في منزلك بمدينة بدر والمناطق المجاورة، على مدار 24 ساعة.',
  crumbs: [{ label: 'الزيارة المنزلية' }],
})}

<section class="section">
  <div class="container">
    <div class="split">
      <div class="reveal">
        <span class="eyebrow">راحتك أولًا</span>
        <h2>التحليل يوصلك في بيتك</h2>
        <p class="mt-3" style="color:var(--muted)">
          ليس كل مريض يستطيع الانتقال للمعمل. كبار السن، مرضى ما بعد الجراحة، أصحاب الأمراض المزمنة،
          الحوامل في الشهور الأخيرة، الأطفال، وأصحاب المواعيد المزدحمة — كلهم يستحقون خدمة تصلهم في مكانهم.
        </p>
        <p class="mt-3" style="color:var(--muted)">
          فريق السحب في MSK مدرب على التعامل مع كل هذه الحالات، ويصلك بأدوات معقمة تُستخدم مرة واحدة،
          وحافظات نقل مبردة تحافظ على العينة بنفس جودة السحب داخل المعمل.
        </p>
        <div class="btn-row mt-5">
          <a class="btn btn--wa" href="${waLink('السلام عليكم، أرغب في حجز زيارة منزلية لسحب عينة. العنوان: ')}" target="_blank" rel="noopener">${I.wa} اطلب الخدمة الآن</a>
          <a class="btn btn--ghost" href="tel:${site.phoneIntl}">${I.phone} <span dir="ltr">${site.phone}</span></a>
        </div>
      </div>
      <div class="reveal">
        <img class="split-img" src="assets/img/lab-1.webp" width="900" height="675" loading="lazy"
             alt="فريق سحب العينات من معمل MSK">
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="sec-head reveal">
      <h2>كيف تطلب الخدمة؟</h2>
      <p>أربع خطوات وينتهي الأمر.</p>
    </div>
    <div class="grid g-4 steps">
      <div class="card step reveal"><span class="step__n">1</span><h3>تواصل معنا</h3><p>على الواتساب أو الهاتف، وأخبرنا بالتحاليل المطلوبة أو أرسل صورة الروشتة.</p></div>
      <div class="card step reveal"><span class="step__n">2</span><h3>حدد الموعد والعنوان</h3><p>نتفق على الوقت المناسب لك، ونخبرك بالتحضير المطلوب (صيام أو غيره) والسعر النهائي.</p></div>
      <div class="card step reveal"><span class="step__n">3</span><h3>وصول الفريق</h3><p>يصلك فني السحب في الموعد المحدد بأدوات معقمة، ويسحب العينة في دقائق.</p></div>
      <div class="card step reveal"><span class="step__n">4</span><h3>استلام النتيجة</h3><p>تصلك النتيجة على الواتساب أو الإيميل في موعدها المعلن دون الحاجة للحضور.</p></div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="grid g-2">
      <div class="card reveal">
        <span class="card__icon">${I.checkCircle}</span>
        <h3>ما الذي تشمله الخدمة؟</h3>
        <ul class="badge-list mt-3">
          <li>${I.check}<span>سحب عينات الدم والبول والبراز والمزارع</span></li>
          <li>${I.check}<span>أدوات وأنابيب معقمة تُفتح أمامك وتُستخدم مرة واحدة</span></li>
          <li>${I.check}<span>نقل العينة في حافظة مبردة بدرجة حرارة مضبوطة</span></li>
          <li>${I.check}<span>إرسال النتيجة على الواتساب أو البريد الإلكتروني</span></li>
          <li>${I.check}<span>متابعة هاتفية للاطمئنان على وصول النتيجة</span></li>
        </ul>
      </div>
      <div class="card reveal">
        <span class="card__icon">${I.info}</span>
        <h3>شروط ورسوم الخدمة</h3>
        <ul class="badge-list mt-3">
          <li>${I.check}<span><strong>مجانية تمامًا</strong> عند طلب تحاليل بقيمة 500 جنيه فأكثر</span></li>
          <li>${I.check}<span>رسوم رمزية للطلبات الأقل من ذلك — نخبرك بها قبل التأكيد</span></li>
          <li>${I.check}<span>متاحة داخل مدينة بدر والمناطق المجاورة</span></li>
          <li>${I.check}<span>تتطلب حجزًا مسبقًا لتحديد الموعد</span></li>
          <li>${I.check}<span>الدفع عند وصول فريق السحب</span></li>
        </ul>
      </div>
    </div>

    <div class="alert alert--warn mt-5 reveal">
      ${I.alert}
      <div><strong>ملاحظة:</strong> بعض التحاليل تتطلب إجراءات خاصة داخل المعمل (مثل منحنى تحمل الجلوكوز وتحليل السائل المنوي) ولا يمكن سحبها منزليًا. سنوضح لك ذلك عند الحجز.</div>
    </div>
  </div>
</section>

${ctaBand(0, {
  title: 'اطلب زيارة منزلية الآن',
  text: 'فريقنا جاهز على مدار 24 ساعة. تواصل معنا وحدد موعدك والعنوان، وسنتولى الباقي.',
})}`;
}

/* ============================ CORPORATE ============================ */
function corporate() {
  return `
${pageHead({
  title: 'خدمات الشركات والمصانع',
  desc: 'عقود فحص طبي دوري للعاملين، تحاليل ما قبل التوظيف، وفحص المخدرات — بأسعار تعاقدية وتقارير مجمعة من معمل MSK.',
  crumbs: [{ label: 'خدمات الشركات' }],
})}

<section class="section">
  <div class="container">
    <div class="split">
      <div class="reveal">
        <span class="eyebrow">قطاع الأعمال</span>
        <h2>شريكك في الفحص الطبي للعاملين</h2>
        <p class="mt-3" style="color:var(--muted)">
          موقعنا في مدينة بدر يضعنا على مقربة من المنطقة الصناعية والشركات والمدارس والمعاهد في المدينة والمناطق المجاورة.
          نقدم برامج فحص طبي متكاملة تناسب حجم فريقك وطبيعة عمله، مع إمكانية إرسال فريق سحب إلى مقر الشركة.
        </p>
        <ul class="badge-list mt-5">
          <li>${I.checkCircle}<span>أسعار تعاقدية خاصة تقل كثيرًا عن الأسعار الفردية</span></li>
          <li>${I.checkCircle}<span>سحب العينات في مقر الشركة أو المصنع بدون تعطيل العمل</span></li>
          <li>${I.checkCircle}<span>تقارير فردية سرية + تقرير إجمالي مجمّع للإدارة الطبية</span></li>
          <li>${I.checkCircle}<span>إمكانية تصميم بروفايل فحص خاص بطبيعة نشاطكم</span></li>
          <li>${I.checkCircle}<span>فواتير رسمية وتعاقدات سنوية</span></li>
        </ul>
        <div class="btn-row mt-5">
          <a class="btn btn--primary" href="contact.html">${I.mail} اطلب عرض سعر</a>
          <a class="btn btn--wa" href="${waLink('السلام عليكم، أرغب في الاستفسار عن عقود الفحص الطبي للشركات.')}" target="_blank" rel="noopener">${I.wa} تواصل معنا</a>
        </div>
      </div>
      <div class="reveal">
        <img class="split-img" src="assets/img/lab-2.webp" width="900" height="675" loading="lazy" alt="خدمات الشركات في معمل MSK">
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="sec-head reveal">
      <h2>برامج الفحص المتاحة</h2>
      <p>اختر البرنامج الجاهز أو اطلب تصميم برنامج يناسب نشاطك.</p>
    </div>
    <div class="grid g-3">
      <div class="card reveal"><span class="card__icon">${I.user}</span><h3>فحص ما قبل التوظيف</h3><p>صورة دم، سكر، وظائف كبد وكلى، فيروسات كبدية، وتحليل بول — لتقييم اللياقة الصحية للمتقدم للوظيفة.</p></div>
      <div class="card reveal"><span class="card__icon">${I.calendar}</span><h3>الفحص الدوري السنوي</h3><p>بروفايل شامل يكشف الأمراض الصامتة مبكرًا لدى العاملين ويقلل الغياب المرضي على المدى الطويل.</p></div>
      <div class="card reveal"><span class="card__icon">${I.shield}</span><h3>فحص المخدرات</h3><p>بانل فحص من 10 عناصر مع إمكانية الفحص التأكيدي، بتقارير رسمية معتمدة وسرية تامة.</p></div>
      <div class="card reveal"><span class="card__icon">${I.building}</span><h3>فحص العاملين بالأغذية</h3><p>مزارع البراز والفحوصات المطلوبة للحاصلين على الشهادات الصحية للعاملين في المطاعم والمصانع الغذائية.</p></div>
      <div class="card reveal"><span class="card__icon">${I.microscope}</span><h3>فحص التعرض المهني</h3><p>تحاليل خاصة بالتعرض للمعادن الثقيلة والمذيبات وفق طبيعة نشاط المصنع.</p></div>
      <div class="card reveal"><span class="card__icon">${I.users}</span><h3>برامج المدارس والمعاهد</h3><p>فحوصات دورية للطلاب والعاملين بأسعار خاصة، مع تنظيم أيام سحب داخل المنشأة.</p></div>
    </div>
  </div>
</section>

${ctaBand(0, {
  title: 'اطلب عرض سعر لشركتك',
  text: 'أرسل لنا عدد العاملين والتحاليل المطلوبة، وسنرسل لك عرضًا تفصيليًا خلال 24 ساعة.',
})}`;
}

/* ============================ RESULTS ============================ */
function results() {
  return `
${pageHead({
  title: 'استلام النتائج',
  desc: 'كيف تستلم نتيجة تحاليلك من معمل MSK — على الواتساب أو البريد الإلكتروني أو مطبوعة من المعمل.',
  crumbs: [{ label: 'استلام النتائج' }],
})}

<section class="section">
  <div class="container">
    <div class="sec-head reveal">
      <h2>ثلاث طرق لاستلام نتيجتك</h2>
      <p>اختر الطريقة الأنسب لك عند الحجز، ويمكنك اختيار أكثر من طريقة.</p>
    </div>

    <div class="grid g-3">
      <div class="card reveal">
        <span class="card__icon">${I.wa}</span>
        <h3>على الواتساب</h3>
        <p>ترسل لك النتيجة كملف PDF على رقم الواتساب الذي سجلته عند الحجز، فور اعتمادها من الأخصائي.</p>
        <span class="card__foot"><span class="card__count">الأسرع</span></span>
      </div>
      <div class="card reveal">
        <span class="card__icon">${I.mail}</span>
        <h3>على البريد الإلكتروني</h3>
        <p>مناسب إذا كنت تحتاج إرسال النتيجة لطبيبك أو لجهة عمل أو سفارة، لأنها تصل بجودة طباعة عالية.</p>
        <span class="card__foot"><span class="card__count">للأرشفة</span></span>
      </div>
      <div class="card reveal">
        <span class="card__icon">${I.file}</span>
        <h3>مطبوعة من المعمل</h3>
        <p>استلم نسختك المطبوعة والمختومة من مقر المعمل في أي وقت — المعمل مفتوح 24 ساعة.</p>
        <span class="card__foot"><span class="card__count">نسخة رسمية</span></span>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container">
    <div class="grid g-2">
      <div class="card reveal">
        <span class="card__icon">${I.shield}</span>
        <h3>سياسة تسليم النتائج</h3>
        <ul class="badge-list mt-3">
          <li>${I.check}<span>النتيجة لا تُسلم إلا لصاحبها شخصيًا أو لمن يفوضه كتابيًا.</span></li>
          <li>${I.check}<span>عند الاستلام من المعمل يُطلب إيصال الحجز أو إثبات الهوية.</span></li>
          <li>${I.check}<span>نتائج القاصرين تُسلم لولي الأمر.</span></li>
          <li>${I.check}<span>لا نناقش النتائج هاتفيًا مع أي طرف غير المريض أو طبيبه المعالج.</span></li>
          <li>${I.check}<span>تُحفظ نسخة إلكترونية من تقريرك لدينا يمكن إعادة إرسالها عند الطلب.</span></li>
        </ul>
      </div>
      <div class="card reveal">
        <span class="card__icon">${I.alert}</span>
        <h3>القيم الحرجة</h3>
        <p class="mt-3">
          بعض النتائج تتطلب تدخلًا طبيًا فوريًا (مثل انخفاض شديد في السكر أو البوتاسيوم، أو ارتفاع خطير في إنزيمات القلب).
          في هذه الحالات لا ننتظر حتى تستلم التقرير: يتصل بك المعمل أو بطبيبك فورًا لإبلاغك بالنتيجة وضرورة التصرف السريع.
        </p>
        <p class="mt-3" style="color:var(--muted)">لذلك من المهم جدًا تسجيل رقم هاتف صحيح ومتاح عند الحجز.</p>
      </div>
    </div>

    <div class="alert alert--info mt-5 reveal">
      ${I.info}
      <div>
        <strong>لم تصلك نتيجتك؟</strong>
        تواصل معنا على <a href="tel:${site.phoneIntl}" dir="ltr" style="color:var(--brand);font-weight:700">${site.phone}</a>
        أو عبر <a href="${waLink('السلام عليكم، أرغب في الاستعلام عن نتيجة تحليل.')}" target="_blank" rel="noopener" style="color:var(--brand);font-weight:700">الواتساب</a>
        ومعك رقم الإيصال أو الاسم ورقم الهاتف المسجل، وسنرسلها لك فورًا.
      </div>
    </div>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="sec-head reveal">
      <h2>كيف تقرأ تقريرك؟</h2>
    </div>
    <div class="grid g-3">
      <div class="card reveal"><span class="card__icon">${I.file}</span><h3>بيانات المريض ورقم العينة</h3><p>تأكد أولًا من صحة اسمك وعمرك ونوعك — بعض المعدلات الطبيعية تختلف حسب العمر والنوع.</p></div>
      <div class="card reveal"><span class="card__icon">${I.target}</span><h3>النتيجة والمعدل المرجعي</h3><p>قارن نتيجتك بالمعدل المطبوع في <strong>نفس التقرير</strong>، وليس بمعدل تقرير من معمل آخر.</p></div>
      <div class="card reveal"><span class="card__icon">${I.alert}</span><h3>العلامات والتعليقات</h3><p>الإشارات (H) أو (L) تعني أعلى أو أقل من المعدل. اقرأ أيضًا تعليق الأخصائي أسفل التقرير إن وُجد.</p></div>
    </div>

    <div class="alert alert--warn mt-5 reveal">
      ${I.alert}
      <div><strong>مهم:</strong> نتيجة خارج المعدل الطبيعي لا تعني بالضرورة وجود مرض، ونتيجة داخل المعدل لا تنفي وجوده. التفسير النهائي دائمًا من اختصاص طبيبك بعد ربط النتيجة بحالتك وأعراضك.</div>
    </div>
  </div>
</section>

${ctaBand(0)}`;
}

/* ============================ BOOK ============================ */
function book() {
  const allTests = services.flatMap((s) => s.tests.map((t) => `${t.name} — ${t.en}`));

  return `
${pageHead({
  title: 'حجز موعد تحليل',
  desc: 'احجز موعد تحليلك في معمل MSK بمدينة بدر، أو اطلب سحب العينة من منزلك. الحجز خلال دقيقة عبر الواتساب.',
  crumbs: [{ label: 'حجز موعد' }],
})}

<section class="section">
  <div class="container with-side">
    <div>
      <div class="card reveal">
        <h2>املأ بياناتك وسنؤكد الحجز فورًا</h2>
        <p class="mt-3" style="color:var(--muted)">
          بعد الضغط على زر الحجز سيفتح لك تطبيق الواتساب برسالة جاهزة تحتوي على بياناتك — أرسلها لنا وسنؤكد
          موعدك ونخبرك بالتحضير المطلوب والسعر النهائي.
        </p>

        <div class="alert alert--ok mt-3" data-form-ok hidden>
          ${I.checkCircle}
          <div><strong>تم تجهيز طلبك.</strong> إذا لم يفتح الواتساب تلقائيًا، تواصل معنا مباشرة على <span dir="ltr">${site.phone}</span>.</div>
        </div>

        <form class="form mt-5" data-wa-form="طلب حجز موعد تحليل">
          <div class="form__row">
            <div>
              <label for="b-name">الاسم بالكامل <span>*</span></label>
              <input id="b-name" name="name" type="text" required placeholder="مثال: أحمد محمد علي">
            </div>
            <div>
              <label for="b-phone">رقم الهاتف / واتساب <span>*</span></label>
              <input id="b-phone" name="phone" type="tel" required inputmode="tel" dir="ltr" placeholder="01xxxxxxxxx"
                     pattern="[0-9\\s+\\-]{8,20}">
            </div>
          </div>

          <div class="form__row">
            <div>
              <label for="b-age">العمر</label>
              <input id="b-age" name="age" type="number" min="0" max="120" placeholder="مثال: 35">
            </div>
            <div>
              <label for="b-type">مكان سحب العينة <span>*</span></label>
              <select id="b-type" name="type" required>
                <option value="">اختر…</option>
                <option value="في المعمل">الحضور إلى المعمل</option>
                <option value="زيارة منزلية">سحب العينة من المنزل</option>
              </select>
            </div>
          </div>

          <div class="form__row">
            <div>
              <label for="b-date">التاريخ المفضل</label>
              <input id="b-date" name="date" type="date">
            </div>
            <div>
              <label for="b-time">الوقت المفضل</label>
              <select id="b-time" name="time">
                <option value="">اختر…</option>
                <option value="صباحًا (7 - 11)">صباحًا (7 – 11) — الأنسب لتحاليل الصيام</option>
                <option value="ظهرًا (11 - 3)">ظهرًا (11 – 3)</option>
                <option value="مساءً (3 - 9)">مساءً (3 – 9)</option>
                <option value="ليلًا (9 - 7)">ليلًا (9 – 7)</option>
              </select>
            </div>
          </div>

          <div>
            <label for="b-pkg">باقة جاهزة (اختياري)</label>
            <select id="b-pkg" name="package">
              <option value="">بدون باقة — سأحدد تحاليل بعينها</option>
              ${packages.map((p) => `<option value="${p.title} (${p.price} ${site.currency})">${p.title} — ${p.price} ${site.currency}</option>`).join('')}
            </select>
          </div>

          <div>
            <label for="b-tests">التحاليل المطلوبة</label>
            <input id="b-tests" name="tests" type="text" list="tests-list" placeholder="اكتب اسم التحليل، أو اتركه فارغًا وأرسل صورة الروشتة على الواتساب">
            <datalist id="tests-list">
              ${allTests.map((t) => `<option value="${t.replace(/"/g, '&quot;')}"></option>`).join('')}
            </datalist>
            <p class="form__hint">يمكنك كتابة أكثر من تحليل مفصولين بفاصلة، أو إرسال صورة الروشتة على الواتساب بعد الإرسال.</p>
          </div>

          <div>
            <label for="b-address">العنوان — للزيارة المنزلية</label>
            <input id="b-address" name="address" type="text" placeholder="مثال: مدينة بدر — الحي الأول — عمارة رقم …">
          </div>

          <div>
            <label for="b-notes">ملاحظات إضافية</label>
            <textarea id="b-notes" name="notes" placeholder="مثال: مريض سكري، أو أحتاج نتيجة عاجلة، أو الحالة كبيرة في السن…"></textarea>
          </div>

          <button class="btn btn--wa btn--block" type="submit">${I.wa} إرسال الحجز عبر واتساب</button>

          <p class="form__hint text-center">
            بالضغط على الزر يتم تجهيز رسالة واتساب ببياناتك. لا يتم حفظ أي بيانات على هذا الموقع.
          </p>
        </form>
      </div>
    </div>

    <aside class="side">
      <div class="side__box side__cta">
        <h4>تفضل الحجز الفوري؟</h4>
        <p>اتصل بنا مباشرة على مدار 24 ساعة وسنسجل حجزك في دقيقة.</p>
        <div class="btn-row" style="flex-direction:column">
          <a class="btn btn--accent btn--block" href="tel:${site.phoneIntl}">${I.phone} <span dir="ltr">${site.phone}</span></a>
          <a class="btn btn--outline-light btn--block" href="${waLink('السلام عليكم، أرغب في حجز موعد تحليل.')}" target="_blank" rel="noopener">${I.wa} واتساب</a>
        </div>
      </div>

      <div class="side__box">
        <h4>قبل الحضور تذكّر</h4>
        <ul class="badge-list">
          <li>${I.check}<span>اسأل عن مدة الصيام المطلوبة لتحليلك</span></li>
          <li>${I.check}<span>أحضر روشتة الطبيب إن وُجدت</span></li>
          <li>${I.check}<span>أخبرنا بكل أدويتك ومكملاتك</span></li>
          <li>${I.check}<span>اشرب ماءً بحرية — الجفاف يؤثر على النتائج</span></li>
          <li>${I.check}<span>تجنب المجهود العنيف قبل السحب</span></li>
        </ul>
      </div>

      <div class="side__box">
        <h4>روابط مفيدة</h4>
        <nav class="side__list">
          <a href="prices.html">قائمة الأسعار الكاملة</a>
          <a href="packages.html">الباقات والعروض</a>
          <a href="home-visit.html">الزيارة المنزلية</a>
          <a href="articles/fasting-before-blood-tests.html">دليل الصيام قبل التحاليل</a>
          <a href="faq.html">الأسئلة الشائعة</a>
        </nav>
      </div>
    </aside>
  </div>
</section>`;
}

/* ============================ CONTACT ============================ */
function contact() {
  return `
${pageHead({
  title: 'تواصل معنا',
  desc: `تواصل مع معمل MSK للتحاليل الطبية بمدينة بدر — هاتف وواتساب ${site.phone}، بريد ${site.email}، مفتوح 24 ساعة.`,
  crumbs: [{ label: 'تواصل معنا' }],
})}

<section class="section">
  <div class="container">
    <div class="grid g-4">
      <a class="info reveal" href="tel:${site.phoneIntl}">
        <span class="info__ic">${I.phone}</span>
        <div><h3>اتصل بنا</h3><p><span class="ltr">${site.phone}</span></p><p style="font-size:.82rem">متاح 24 ساعة</p></div>
      </a>
      <a class="info reveal" href="${waLink()}" target="_blank" rel="noopener">
        <span class="info__ic">${I.wa}</span>
        <div><h3>واتساب</h3><p><span class="ltr">${site.phone}</span></p><p style="font-size:.82rem">رد سريع على الاستفسارات</p></div>
      </a>
      <a class="info reveal" href="mailto:${site.email}">
        <span class="info__ic">${I.mail}</span>
        <div><h3>البريد الإلكتروني</h3><p>${site.email}</p><p style="font-size:.82rem">للاستفسارات والتعاقدات</p></div>
      </a>
      <div class="info reveal">
        <span class="info__ic">${I.pin}</span>
        <div><h3>العنوان</h3><p>${site.addressFull}</p><p style="font-size:.82rem">${site.hours}</p></div>
      </div>
    </div>
  </div>
</section>

<section class="section section--soft">
  <div class="container with-side">
    <div class="card reveal">
      <h2>أرسل لنا استفسارك</h2>
      <p class="mt-3" style="color:var(--muted)">املأ النموذج وسيصلنا استفسارك على الواتساب مباشرة، وسنرد عليك في أقرب وقت.</p>

      <div class="alert alert--ok mt-3" data-form-ok hidden>
        ${I.checkCircle}
        <div><strong>تم تجهيز رسالتك.</strong> إذا لم يفتح الواتساب تلقائيًا، راسلنا على <span dir="ltr">${site.phone}</span>.</div>
      </div>

      <form class="form mt-5" data-wa-form="استفسار من الموقع">
        <div class="form__row">
          <div>
            <label for="c-name">الاسم <span>*</span></label>
            <input id="c-name" name="name" type="text" required placeholder="اسمك بالكامل">
          </div>
          <div>
            <label for="c-phone">رقم الهاتف <span>*</span></label>
            <input id="c-phone" name="phone" type="tel" required dir="ltr" inputmode="tel" placeholder="01xxxxxxxxx" pattern="[0-9\\s+\\-]{8,20}">
          </div>
        </div>
        <div>
          <label for="c-subject">موضوع الاستفسار</label>
          <select id="c-subject" name="subject">
            <option value="">اختر…</option>
            <option value="استفسار عن سعر تحليل">استفسار عن سعر تحليل</option>
            <option value="حجز موعد">حجز موعد</option>
            <option value="زيارة منزلية">طلب زيارة منزلية</option>
            <option value="الاستعلام عن نتيجة">الاستعلام عن نتيجة</option>
            <option value="عقود الشركات">عقود الشركات والمصانع</option>
            <option value="شكوى أو اقتراح">شكوى أو اقتراح</option>
            <option value="أخرى">أخرى</option>
          </select>
        </div>
        <div>
          <label for="c-msg">رسالتك <span>*</span></label>
          <textarea id="c-msg" name="message" required placeholder="اكتب استفسارك هنا…"></textarea>
        </div>
        <button class="btn btn--wa btn--block" type="submit">${I.wa} إرسال عبر واتساب</button>
        <p class="form__hint text-center">لا يتم تخزين أي بيانات على هذا الموقع — الرسالة تُرسل مباشرة إلى واتساب المعمل.</p>
      </form>
    </div>

    <aside class="side">
      <div class="side__box">
        <h4>ساعات العمل</h4>
        <ul class="badge-list">
          <li>${I.clock}<div><strong>24 ساعة</strong><br><span style="color:var(--muted);font-size:.88rem">طوال أيام الأسبوع بما فيها الجمعة والعطلات الرسمية والأعياد</span></div></li>
        </ul>
      </div>
      <div class="side__box">
        <h4>خدمات سريعة</h4>
        <nav class="side__list">
          <a href="book.html">حجز موعد تحليل</a>
          <a href="home-visit.html">طلب زيارة منزلية</a>
          <a href="results.html">الاستعلام عن نتيجة</a>
          <a href="prices.html">قائمة الأسعار</a>
          <a href="corporate.html">عقود الشركات</a>
        </nav>
      </div>
      <div class="side__box side__cta">
        <h4>حالة عاجلة؟</h4>
        <p>معملنا يعمل 24 ساعة وتحاليل الطوارئ جاهزة خلال ساعة.</p>
        <a class="btn btn--accent btn--block" href="tel:${site.phoneIntl}">${I.phone} اتصل الآن</a>
      </div>
    </aside>
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="sec-head reveal">
      <h2>موقعنا على الخريطة</h2>
      <p>معمل MSK — ${site.addressFull}</p>
    </div>
    <div class="map-box reveal">
      <iframe
        title="موقع معمل MSK على الخريطة"
        src="https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
        allowfullscreen></iframe>
    </div>
  </div>
</section>`;
}

/* ============================ FAQ ============================ */
function faqPage() {
  const jsonld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  });

  const body = `
${pageHead({
  title: 'الأسئلة الشائعة',
  desc: 'إجابات على أكثر الأسئلة تكرارًا عن معمل MSK: المواعيد، الصيام، الأسعار، استلام النتائج، والزيارة المنزلية.',
  crumbs: [{ label: 'الأسئلة الشائعة' }],
})}

<section class="section">
  <div class="container" style="max-width:900px">
    <div class="faq">
      ${faqs
        .map(
          (f) => `<div class="faq__item reveal">
        <button class="faq__q" type="button" aria-expanded="false"><span>${f.q}</span><i>+</i></button>
        <div class="faq__a"><div><p>${f.a}</p></div></div>
      </div>`
        )
        .join('')}
    </div>

    <div class="alert alert--info mt-5 reveal">
      ${I.info}
      <div>
        لم تجد إجابة سؤالك؟ تواصل معنا على
        <a href="tel:${site.phoneIntl}" dir="ltr" style="color:var(--brand);font-weight:700">${site.phone}</a>
        أو عبر <a href="${waLink()}" target="_blank" rel="noopener" style="color:var(--brand);font-weight:700">الواتساب</a> — نرد على مدار 24 ساعة.
      </div>
    </div>
  </div>
</section>

${ctaBand(0)}`;

  return { body, jsonld };
}

/* ============================ ARTICLES INDEX ============================ */
function articlesIndex() {
  const cats = [...new Set(articles.map((a) => a.cat))];

  return `
${pageHead({
  title: 'المقالات الطبية',
  desc: `${articles.length} مقالًا مبسطًا يشرح لك التحاليل الطبية: التحضير الصحيح، فهم النتائج، ومتى تراجع الطبيب.`,
  crumbs: [{ label: 'المقالات' }],
})}

<section class="section">
  <div class="container">
    <div class="finder reveal">
      <div class="field">
        <input type="search" data-art-search placeholder="ابحث في المقالات… مثال: فيتامين د، صيام، أنيميا" aria-label="ابحث في المقالات">
        ${I.search.replace('<svg', '<svg class="field__ic"')}
      </div>
      <div class="chips" style="margin-top:14px">
        <button class="chip is-active" type="button" data-chip="">كل الموضوعات</button>
        ${cats.map((c) => `<button class="chip" type="button" data-chip="${c}">${c}</button>`).join('')}
      </div>
    </div>

    <div class="grid g-3" data-art-grid>
      ${articles
        .map(
          (a) => `<a class="post reveal" href="articles/${a.slug}.html" data-c="${a.cat}" data-k="${a.title} ${a.excerpt} ${a.cat}">
        <img class="post__img" src="assets/img/${a.img}" width="640" height="400" loading="lazy" alt="${a.title}">
        <div class="post__body">
          <div class="post__meta">
            <span class="post__cat">${a.cat}</span>
            <span>${a.read} دقائق قراءة</span>
          </div>
          <h3>${a.title}</h3>
          <p>${a.excerpt}</p>
          <span class="card__more">اقرأ المقال ${I.arrow}</span>
        </div>
      </a>`
        )
        .join('')}
    </div>

    <div class="empty" data-art-empty hidden>
      ${I.search}
      <h3>لا توجد مقالات مطابقة</h3>
      <p>جرّب كلمة بحث أخرى أو اختر «كل الموضوعات».</p>
    </div>

    <div class="alert alert--warn mt-5 reveal">
      ${I.alert}
      <div><strong>تنويه:</strong> كل ما يُنشر في هذا القسم لأغراض التوعية الصحية العامة، ولا يُغني عن استشارة الطبيب المختص ولا يُستخدم للتشخيص أو العلاج الذاتي.</div>
    </div>
  </div>
</section>

${ctaBand(0)}`;
}

/* ============================ ARTICLE DETAIL ============================ */
function articleDetail(a) {
  const related = articles.filter((x) => x.slug !== a.slug).slice(0, 8);

  const jsonld = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    inLanguage: 'ar',
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  });

  const body = `
${pageHead({
  title: a.title,
  desc: a.excerpt,
  depth: 1,
  crumbs: [{ href: 'articles.html', label: 'المقالات' }, { label: a.cat }],
})}

<section class="section">
  <div class="container with-side">
    <article class="article reveal">
      <img class="article__hero" src="../assets/img/${a.img}" width="1100" height="470" alt="${a.title}">

      <div class="art-meta">
        <span class="post__cat">${a.cat}</span>
        <span>${I.calendar} ${fmtDate(a.date)}</span>
        <span>${I.clock} ${a.read} دقائق قراءة</span>
      </div>

      <div class="prose">
        <p style="font-size:1.08rem;color:var(--ink);font-weight:600">${a.excerpt}</p>
        ${a.body}

        <div class="note" style="background:var(--warn-soft);border-color:#f3ddb6">
          <strong>تنويه طبي:</strong> هذا المقال لأغراض التوعية الصحية العامة فقط ولا يُغني عن استشارة الطبيب المختص.
          لا تبدأ أو توقف أي علاج بناءً على ما قرأته هنا.
        </div>
      </div>

      <div class="btn-row mt-5">
        <a class="btn btn--primary" href="../book.html">${I.calendar} احجز تحليلك الآن</a>
        <a class="btn btn--ghost" href="../prices.html">${I.file} تصفح الأسعار</a>
      </div>
    </article>

    <aside class="side">
      <div class="side__box side__cta">
        <h4>عندك سؤال؟</h4>
        <p>فريقنا متاح 24 ساعة للرد على استفساراتك عن التحاليل والأسعار والتحضير المطلوب.</p>
        <div class="btn-row" style="flex-direction:column">
          <a class="btn btn--accent btn--block" href="${waLink('السلام عليكم، عندي استفسار عن أحد التحاليل.')}" target="_blank" rel="noopener">${I.wa} اسأل على واتساب</a>
          <a class="btn btn--outline-light btn--block" href="tel:${site.phoneIntl}">${I.phone} <span dir="ltr">${site.phone}</span></a>
        </div>
      </div>

      <div class="side__box">
        <h4>مقالات ذات صلة</h4>
        <nav class="side__list">
          ${related.map((r) => `<a href="${r.slug}.html">${r.title}</a>`).join('')}
        </nav>
      </div>

      <div class="side__box">
        <h4>أقسام التحاليل</h4>
        <nav class="side__list">
          ${services.slice(0, 8).map((s) => `<a href="../services/${s.slug}.html">${s.title}</a>`).join('')}
          <a href="../services.html"><strong>كل الأقسام ←</strong></a>
        </nav>
      </div>
    </aside>
  </div>
</section>

${ctaBand(1)}`;

  return { body, jsonld };
}

/* ============================ LEGAL ============================ */
function privacy() {
  return `
${pageHead({
  title: 'سياسة الخصوصية',
  desc: 'كيف يتعامل معمل MSK مع بياناتك الشخصية ونتائج تحاليلك.',
  crumbs: [{ label: 'سياسة الخصوصية' }],
})}

<section class="section">
  <div class="container" style="max-width:860px">
    <div class="article reveal">
      <div class="prose">
        <p>تحتفظ إدارة معمل MSK للتحاليل الطبية بخصوصية زوار الموقع ومرضى المعمل باعتبارها التزامًا مهنيًا وأخلاقيًا. توضح هذه الصفحة كيف نتعامل مع بياناتك.</p>

        <h2>البيانات التي نجمعها</h2>
        <ul>
          <li><strong>بيانات الحجز:</strong> الاسم، رقم الهاتف، العمر، والعنوان في حالة طلب الزيارة المنزلية.</li>
          <li><strong>البيانات الطبية:</strong> التحاليل المطلوبة ونتائجها والتاريخ المرضي الذي تخبرنا به.</li>
          <li><strong>بيانات التواصل:</strong> ما ترسله لنا عبر الواتساب أو البريد الإلكتروني.</li>
        </ul>

        <h2>هذا الموقع لا يخزّن بياناتك</h2>
        <p>نماذج الحجز والتواصل في هذا الموقع لا ترسل بياناتك إلى أي خادم أو قاعدة بيانات. الضغط على زر الإرسال يفتح تطبيق الواتساب برسالة جاهزة تحتوي على ما كتبته، وأنت من يقرر إرسالها إلينا. لا يتم حفظ أي بيانات على الموقع نفسه.</p>

        <h2>استخدام البيانات</h2>
        <p>نستخدم بياناتك حصريًا لتقديم الخدمة المطلوبة: تنفيذ التحاليل، إصدار التقرير، التواصل معك بخصوص موعدك أو نتيجتك، وإبلاغك في حالة وجود نتيجة حرجة تستدعي تدخلًا عاجلًا.</p>

        <h2>سرية النتائج</h2>
        <ul>
          <li>لا تُسلم نتيجة أي مريض إلا له شخصيًا أو لمن يفوضه كتابيًا، أو لولي الأمر في حالة القاصرين.</li>
          <li>لا نناقش النتائج مع أي طرف ثالث — بما في ذلك أفراد العائلة — دون موافقة صريحة من المريض.</li>
          <li>لا نبيع أو نؤجر أو نتبادل بياناتك مع أي جهة تسويقية أيًا كانت.</li>
          <li>قد نُلزم بالإفصاح عن بيانات في حدود ما يفرضه القانون أو أوامر السلطات المختصة فقط.</li>
        </ul>

        <h2>حفظ البيانات</h2>
        <p>نحتفظ بنسخة إلكترونية من التقارير للمدة اللازمة مهنيًا، لتمكينك من طلب نسخة بديلة ولإتاحة المقارنة مع نتائجك السابقة عند المتابعة. التقارير محفوظة في نظام آمن لا يصل إليه إلا الفريق المخوّل.</p>

        <h2>حقوقك</h2>
        <ul>
          <li>الحصول على نسخة من نتائجك في أي وقت.</li>
          <li>طلب تصحيح أي بيانات شخصية غير دقيقة.</li>
          <li>الاعتراض على استخدام بياناتك لأي غرض خارج تقديم الخدمة الطبية.</li>
        </ul>

        <h2>روابط وخدمات خارجية</h2>
        <p>يستخدم هذا الموقع خط Google Fonts وخريطة Google Maps المضمّنة في صفحة التواصل، وهي خدمات تابعة لأطراف خارجية لها سياسات خصوصية خاصة بها. كما أن التواصل عبر الواتساب يخضع لسياسة خصوصية التطبيق نفسه.</p>

        <h2>التواصل بشأن الخصوصية</h2>
        <p>لأي استفسار أو طلب متعلق بخصوصية بياناتك، تواصل معنا على <a href="mailto:${site.email}" style="color:var(--brand);font-weight:700">${site.email}</a> أو على <a href="tel:${site.phoneIntl}" dir="ltr" style="color:var(--brand);font-weight:700">${site.phone}</a>.</p>
      </div>
    </div>
  </div>
</section>`;
}

function terms() {
  return `
${pageHead({
  title: 'شروط الاستخدام',
  desc: 'شروط استخدام موقع معمل MSK للتحاليل الطبية والتنويه الطبي الخاص بالمحتوى المنشور.',
  crumbs: [{ label: 'شروط الاستخدام' }],
})}

<section class="section">
  <div class="container" style="max-width:860px">
    <div class="article reveal">
      <div class="prose">
        <p>باستخدامك لموقع معمل MSK للتحاليل الطبية فإنك توافق على الشروط التالية.</p>

        <h2>1. طبيعة المحتوى الطبي</h2>
        <p>كل ما يُنشر على هذا الموقع من مقالات وشروحات ومعلومات عن التحاليل هو لأغراض التوعية الصحية العامة فقط. هذا المحتوى <strong>لا يُعد استشارة طبية</strong> ولا يُغني عن زيارة الطبيب المختص، ولا يجوز الاعتماد عليه في تشخيص حالة أو بدء علاج أو إيقافه.</p>

        <h2>2. الأسعار</h2>
        <p>الأسعار المعروضة على الموقع استرشادية وقابلة للتغيير في أي وقت دون إشعار مسبق، وقد تختلف حسب نوع العينة أو الحاجة لإعادة الفحص أو التقنية المستخدمة. السعر المعتمد هو ما يتم تأكيده من المعمل قبل إجراء التحليل. نبذل جهدنا للحفاظ على دقة الأسعار المنشورة، لكن قد ترد أخطاء غير مقصودة.</p>

        <h2>3. الحجز عبر الموقع</h2>
        <p>نماذج الحجز والتواصل تعمل عن طريق تجهيز رسالة واتساب. إرسال النموذج لا يُعد حجزًا مؤكدًا، ولا يصبح الحجز نهائيًا إلا بعد تأكيده من فريق المعمل عبر الواتساب أو الهاتف.</p>

        <h2>4. مدد ظهور النتائج</h2>
        <p>المدد المذكورة بجانب كل تحليل تقديرية في الظروف المعتادة، وقد تختلف في حالات إعادة الفحص للتأكد من النتيجة، أو الحاجة لعينة إضافية، أو الظروف الفنية الطارئة. سنبلغك بأي تأخير فور حدوثه.</p>

        <h2>5. مسؤولية المريض</h2>
        <ul>
          <li>تقديم بيانات صحيحة وكاملة (الاسم، السن، رقم هاتف متاح).</li>
          <li>الالتزام بتعليمات التحضير المبلّغة (الصيام، توقيت السحب، إيقاف مكملات معينة).</li>
          <li>إخبار المعمل بكل الأدوية والمكملات التي يتناولها، لأن بعضها يؤثر على دقة النتائج.</li>
        </ul>

        <h2>6. الملكية الفكرية</h2>
        <p>كل محتوى الموقع من نصوص وتصميم وشعار مملوك لمعمل MSK للتحاليل الطبية، ولا يجوز نسخه أو إعادة نشره تجاريًا دون إذن كتابي مسبق.</p>

        <h2>7. الروابط الخارجية</h2>
        <p>قد يحتوي الموقع على روابط أو خدمات مضمّنة من أطراف خارجية، ولا نتحمل مسؤولية محتواها أو سياساتها.</p>

        <h2>8. تعديل الشروط</h2>
        <p>يحق لإدارة المعمل تعديل هذه الشروط في أي وقت، ويسري التعديل من تاريخ نشره على هذه الصفحة.</p>

        <h2>9. التواصل</h2>
        <p>لأي استفسار بخصوص هذه الشروط: <a href="mailto:${site.email}" style="color:var(--brand);font-weight:700">${site.email}</a> — <a href="tel:${site.phoneIntl}" dir="ltr" style="color:var(--brand);font-weight:700">${site.phone}</a>.</p>
      </div>
    </div>
  </div>
</section>`;
}

/* ============================ 404 ============================ */
function notFound() {
  return `
<section class="section" style="min-height:56vh;display:grid;place-items:center">
  <div class="container text-center" style="max-width:640px">
    <div style="font-size:clamp(4rem,14vw,7rem);font-weight:800;color:var(--brand-soft-2);line-height:1">404</div>
    <h1 style="margin-top:10px">الصفحة غير موجودة</h1>
    <p class="mt-3" style="color:var(--muted)">
      يبدو أن الرابط الذي فتحته غير صحيح أو أن الصفحة تم نقلها. يمكنك العودة للرئيسية أو تصفح الأقسام التالية.
    </p>
    <div class="btn-row btn-row--center mt-5">
      <a class="btn btn--primary" href="index.html">${I.home} الصفحة الرئيسية</a>
      <a class="btn btn--ghost" href="services.html">أقسام التحاليل</a>
      <a class="btn btn--ghost" href="prices.html">قائمة الأسعار</a>
      <a class="btn btn--ghost" href="contact.html">تواصل معنا</a>
    </div>
  </div>
</section>`;
}

module.exports = {
  homeVisit, corporate, results, book, contact, faqPage,
  articlesIndex, articleDetail, privacy, terms, notFound, faqs,
};
