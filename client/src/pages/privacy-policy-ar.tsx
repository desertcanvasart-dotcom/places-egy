import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useDocumentMeta } from "@/lib/use-document-meta";
import { AR_PAGE_META } from "@/lib/page-meta";

export default function PrivacyPolicyAr() {
  useDocumentMeta(AR_PAGE_META["/ar/privacy-policy"]);
  return (
    <div lang="ar" className="min-h-screen flex flex-col font-sans bg-background">
      <Navbar />

      <main className="pt-32 pb-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <header className="mb-12">
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
              سياسة الخصوصية
            </h1>
            <p className="text-sm text-muted-foreground">آخر تحديث: أبريل 2026</p>
            <p className="text-sm text-muted-foreground">
              هذه ترجمة عربية{" "}
              <a href="/privacy-policy" className="text-accent hover:underline">للنسخة الإنجليزية</a>
              {" "}من سياسة الخصوصية، وفي حال وجود أي اختلاف يُعتمد النص الإنجليزي.
            </p>
          </header>

          <div className="space-y-10 text-foreground/90 leading-relaxed">
            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">1. مقدمة</h2>
              <p className="mb-3">
                تتولى PLACES Real Estate تشغيل الموقع الإلكتروني places-egy.com. وتوضح سياسة
                الخصوصية هذه كيفية جمعنا للمعلومات التي تقدمها عند استخدامك لموقعنا الإلكتروني،
                وكيفية استخدامنا لها وحمايتنا إياها.
              </p>
              <p>
                باستخدامك لموقعنا الإلكتروني، فإنك توافق على جمع المعلومات واستخدامها وفقاً لهذه
                السياسة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                2. المعلومات التي نجمعها
              </h2>
              <h3 className="text-lg font-semibold text-primary mb-2">
                المعلومات التي تقدمها مباشرةً
              </h3>
              <p className="mb-4">
                عند إرسالك نموذج تواصل أو استفسار، نجمع اسمك وعنوان بريدك الإلكتروني ورقم هاتفك (في
                حال تقديمه) ومحتوى رسالتك. ولا يُشترط منك في أي حال من الأحوال تقديم معلومات شخصية
                لتصفح موقعنا الإلكتروني.
              </p>
              <h3 className="text-lg font-semibold text-primary mb-2">
                المعلومات التي تُجمع تلقائياً
              </h3>
              <p>
                عند زيارتك لموقعنا الإلكتروني، تجمع أداة Google Analytics تلقائياً نوع المتصفح،
                والصفحات التي تمت زيارتها، ومدة البقاء في الصفحة، ومصدر الإحالة، والموقع الجغرافي
                العام، ونوع الجهاز. وهذه البيانات مُجمَّعة ولا ترتبط بهويتك.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                3. كيفية استخدامنا لمعلوماتك
              </h2>
              <p className="mb-3">
                نستخدم المعلومات التي تقدمها للرد على استفسارك، وتزويدك بمعلومات ذات صلة عن
                العقارات أو السوق، والمتابعة معك عند الاقتضاء.
              </p>
              <p>
                ونستخدم البيانات التي تُجمع تلقائياً لفهم كيفية استخدام الزوار لموقعنا الإلكتروني،
                وتحسين محتواه وبنيته.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                4. كيفية مشاركتنا لمعلوماتك
              </h2>
              <p className="mb-3">
                لا نقوم ببيع معلوماتك الشخصية أو مبادلتها أو تأجيرها إلى أطراف ثالثة.
              </p>
              <p className="mb-3">
                قد نشارك معلوماتك مع مقدمي الخدمات، مثل Google Analytics، الذين يعالجون البيانات
                نيابةً عنا، أو مع السلطات القانونية حيثما يقتضي ذلك القانون المصري أو القانون الدولي
                الواجب التطبيق.
              </p>
              <p>
                لا نشارك معلوماتك مع بوابات العقارات الإلكترونية، أو شبكات الإعلانات، أو جهات
                التسويق من أطراف ثالثة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">5. Google Analytics</h2>
              <p>
                يستخدم موقعنا الإلكتروني أداة Google Analytics لفهم سلوك الزوار. والبيانات التي
                تُجمع مجهولة الهوية ومُجمَّعة. ويمكنك إلغاء الاشتراك بتثبيت إضافة المتصفح Google
                Analytics Opt-out Browser Add-on المتاحة على tools.google.com/dlpage/gaoptout.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                6. ملفات تعريف الارتباط (الكوكيز)
              </h2>
              <p className="mb-3">
                يستخدم موقعنا الإلكتروني ملفات تعريف الارتباط (الكوكيز) لدعم الوظائف الأساسية
                وأدوات التحليل.
              </p>
              <p>
                ونستخدم نوعين منها: ملفات تعريف الارتباط الضرورية للغاية، وهي لازمة لعمل الموقع
                الإلكتروني ولا يمكن تعطيلها، وملفات تعريف الارتباط الخاصة بأدوات التحليل التي
                تستخدمها Google Analytics، والتي يمكنك إلغاء الاشتراك فيها في أي وقت من خلال
                إعدادات متصفحك.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                7. الاحتفاظ بالبيانات
              </h2>
              <p>
                نحتفظ ببيانات التواصل والاستفسارات طوال المدة اللازمة للرد على طلبك والاحتفاظ بسجل
                لمراسلاتنا. ولطلب حذف بياناتك، تواصل معنا مباشرةً.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                8. المستخدمون الدوليون
              </h2>
              <p>
                يقع مقر PLACES في مصر، وتخدم بصفة رئيسية المستخدمين في مصر والشرق الأوسط. وإذا دخلت
                إلى موقعنا الإلكتروني من خارج مصر، فقد تُنقل معلوماتك إلى مصر وتُعالَج فيها.
                وباستخدامك لموقعنا الإلكتروني، فإنك توافق على ذلك.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">9. حقوقك</h2>
              <p>
                قد يحق لك الاطلاع على المعلومات الشخصية التي نحتفظ بها عنك أو تصحيحها أو طلب
                حذفها، وكذلك سحب موافقتك حيثما ينطبق ذلك. تواصل معنا لممارسة أي من هذه الحقوق.
                وسنقوم بالرد خلال مدة زمنية معقولة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">10. أمن البيانات</h2>
              <p>
                نطبّق تدابير تقنية وتنظيمية معقولة لحماية بياناتك الشخصية. ولا توجد وسيلة لنقل
                البيانات عبر الإنترنت آمنة تماماً، إلا أننا نتخذ جميع الخطوات المعقولة لحماية
                معلوماتك.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                11. خصوصية الأطفال
              </h2>
              <p>
                موقعنا الإلكتروني غير موجَّه إلى الأفراد الذين تقل أعمارهم عن 18 عاماً. ولا نجمع عن
                علم معلومات شخصية من القاصرين. تواصل معنا إذا كنت تعتقد أن قاصراً قد قدّم معلومات،
                وسنقوم بحذفها على وجه السرعة.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">
                12. التغييرات على هذه السياسة
              </h2>
              <p>
                قد نقوم بتحديث هذه السياسة من وقت لآخر. وسيعكس تاريخ «آخر تحديث» الظاهر أعلى هذه
                الصفحة أي تغييرات.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-serif font-bold text-primary mb-3">13. التواصل</h2>
              <p className="mb-3">
                لأي أسئلة بشأن سياسة الخصوصية هذه أو لممارسة حقوقك، تواصل معنا عبر:
              </p>
              <p>
                الهاتف / واتساب:{" "}
                <a href="tel:+201063618217" dir="ltr" className="text-accent hover:underline">+20 106 361 8217</a>
              </p>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
