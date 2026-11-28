import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { AR_PAGE_META } from "@/lib/page-meta";

export default function TermsOfServiceAr() {
  useDocumentMeta(AR_PAGE_META["/ar/terms-of-service"]);
  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              شروط الاستخدام
            </h1>
            <p className="text-sm text-muted-foreground">آخر تحديث: أبريل 2026</p>
            <p className="text-sm text-muted-foreground">
              هذه ترجمة عربية{" "}
              <a href="/terms-of-service" className="text-accent hover:underline">للنسخة الإنجليزية</a>
              {" "}من شروط الاستخدام، وفي حال وجود أي اختلاف يُعتمد النص الإنجليزي.
            </p>
          </header>

          <div className="space-y-10 text-foreground/90 leading-relaxed">
            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">1. الموافقة على الشروط</h2>
              <p>
                بدخولك إلى الموقع الإلكتروني لشركة PLACES Real Estate على النطاق places-egy.com
                أو باستخدامك له، فإنك توافق على الالتزام بشروط الاستخدام هذه. وإذا كنت لا توافق
                على هذه الشروط، يُرجى عدم استخدام موقعنا.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">2. نبذة عن PLACES</h2>
              <p>
                PLACES Real Estate شركة متخصصة في الخدمات الاستشارية والوساطة العقارية في مجال
                العقارات التجارية، ومقرها مصر. ونقدّم المعلومات والخدمات الاستشارية، وإمكانية
                الوصول إلى الوحدات المعروضة من العقارات التجارية والإدارية في القاهرة والمناطق
                المحيطة بها.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">3. استخدام الموقع</h2>
              <p className="mb-3">لا يجوز لك استخدام موقعنا إلا للأغراض المشروعة. وتوافق على عدم القيام بما يلي:</p>
              <ul className="list-disc ps-6 space-y-2 text-foreground/90">
                <li>استخدام الموقع بأي طريقة تخالف القوانين المصرية أو الدولية المعمول بها</li>
                <li>محاولة الوصول غير المصرّح به إلى أي جزء من الموقع أو أنظمته</li>
                <li>إرسال أي محتوى ضار أو احتيالي أو مضلل من خلال نماذج التواصل أو الاستفسار الخاصة بنا</li>
                <li>نسخ أي محتوى على هذا الموقع أو توزيعه أو استغلاله تجاريًا دون الحصول على إذن كتابي منا</li>
                <li>استخدام أدوات آلية لكشط محتوى موقعنا أو الزحف إليه أو استخراج البيانات منه</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                4. الوحدات العقارية المعروضة والمعلومات
              </h2>
              <p className="mb-3">
                تُقدَّم الوحدات العقارية المعروضة والأسعار ومدى التوفر ومعلومات السوق المنشورة على
                هذا الموقع لأغراض إعلامية فقط.
              </p>
              <p className="mb-3">
                تبذل PLACES جهودًا معقولة لضمان الدقة، إلا أننا لا نضمن أن تكون جميع معلومات
                الوحدات المعروضة كاملة أو محدَّثة أو خالية من الأخطاء. ويخضع توفر العقارات
                وأسعارها وشروطها للتغيير دون إشعار.
              </p>
              <p>
                لا يُشكّل أي محتوى على هذا الموقع عرضًا رسميًا أو عقدًا أو التزامًا مُلزِمًا بشأن
                أي عقار.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">5. الخدمات الاستشارية</h2>
              <p className="mb-3">
                تقدّم PLACES الخدمات الاستشارية في مجال العقارات التجارية، بما في ذلك مسوح السوق،
                ودعم إجراءات الفحص النافي للجهالة (العناية الواجبة)، وتقييم الوحدات. وتُقدَّم هذه
                الخدمات من خلال التعامل المباشر مع فريقنا، وهي منفصلة عن المعلومات العامة المتاحة
                على هذا الموقع.
              </p>
              <p>
                المعلومات المقدَّمة على هذا الموقع ذات طابع عام، ولا تُشكّل مشورة استثمارية أو
                قانونية أو مالية رسمية. وينبغي لك الحصول على مشورة مهنية مستقلة قبل اتخاذ أي قرار
                عقاري أو استثماري.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">6. الملكية الفكرية</h2>
              <p className="mb-3">
                جميع المحتويات على هذا الموقع — بما في ذلك النصوص والصور والبيانات والشعارات
                وتخطيطات الصفحات والتصميم الهيكلي — مملوكة لشركة PLACES Real Estate أو لشركائها
                المرخَّص لهم، ومحمية بموجب قوانين حقوق المؤلف والملكية الفكرية المعمول بها.
              </p>
              <p>
                لا يجوز لك نسخ أي محتوى من هذا الموقع أو إعادة نشره أو توزيعه دون الحصول على
                موافقة كتابية مسبقة من PLACES.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">7. روابط الأطراف الثالثة</h2>
              <p>
                قد يحتوي موقعنا على روابط لمواقع إلكترونية تابعة لأطراف ثالثة، بما في ذلك مواقع
                المطوّرين العقاريين ومصادر خارجية. وتُتاح هذه الروابط على سبيل التيسير فقط. ولا
                تؤيد PLACES محتوى أي موقع تابع لطرف ثالث أو ممارساته، ولا تتحكم فيه، ولا تتحمل
                المسؤولية عنه.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                8. إخلاء المسؤولية عن الضمانات
              </h2>
              <p className="mb-3">
                يُقدَّم موقعنا على أساس «كما هو» و«حسب التوفر». ولا تقدّم PLACES أي ضمانات، صريحة
                كانت أو ضمنية، فيما يتعلق بدقة الموقع أو محتواه أو موثوقيتهما أو توفرهما.
              </p>
              <p>
                ولا نضمن أن يعمل الموقع دون انقطاع، أو أن يكون خاليًا من الأخطاء، أو خاليًا من
                الفيروسات أو غيرها من المكونات الضارة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                9. حدود المسؤولية
              </h2>
              <p className="mb-3">
                إلى أقصى حد يسمح به القانون المعمول به، لا تكون شركة PLACES Real Estate مسؤولة عن
                أي أضرار غير مباشرة أو عرضية أو تبعية أو عقابية تنشأ عن استخدامك لهذا الموقع أو
                اعتمادك على أي معلومات منشورة عليه.
              </p>
              <p>
                ولا يتجاوز إجمالي مسؤوليتنا عن أي مطالبة تنشأ عن استخدامك لهذا الموقع المبلغَ الذي
                دفعته إلى PLACES، إن وُجد، مقابل خدمات تتصل اتصالًا مباشرًا بتلك المطالبة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">10. التعويض</h2>
              <p>
                توافق على تعويض شركة PLACES Real Estate وفريق عملها والجهات التابعة لها، وعدم
                تحميلهم أي مسؤولية، عن أي مطالبات أو خسائر أو أضرار — بما في ذلك الأتعاب القانونية —
                تنشأ عن استخدامك لهذا الموقع أو مخالفتك لشروط الاستخدام هذه.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">11. القانون الواجب التطبيق</h2>
              <p>
                تخضع شروط الاستخدام هذه لقوانين جمهورية مصر العربية. وتخضع أي نزاعات تنشأ عن هذه
                الشروط أو عن استخدامك لهذا الموقع للاختصاص الحصري للمحاكم المختصة في مصر.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                12. التعديلات على هذه الشروط
              </h2>
              <p>
                يجوز لنا تحديث شروط الاستخدام هذه في أي وقت. وسيُشار إلى التغييرات بتحديث تاريخ
                «آخر تحديث» الوارد أعلى هذه الصفحة. ويُعدّ استمرارك في استخدام الموقع بعد إجراء أي
                تغييرات قبولًا منك للشروط المعدَّلة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">13. التواصل</h2>
              <p className="mb-3">للاستفسار عن شروط الاستخدام هذه، يُرجى التواصل معنا عبر:</p>
              <address className="not-italic text-muted-foreground">
                <p className="font-semibold text-primary">PLACES Real Estate</p>
                <p>admin@places-egy.com</p>
                <p>01063618217</p>
              </address>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
