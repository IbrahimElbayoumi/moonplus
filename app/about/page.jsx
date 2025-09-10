export default function AboutUsRTL() {
    return (
      <section id="about" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 space-y-20">
  
          {/* العنوان الرئيسي */}
          <h2 className="text-4xl sm:text-5xl font-extrabold text-center mb-12 text-gray-900">
            من نحن
          </h2>
  
          {/* فقرة نبذة عن الشركة */}
          <div className="space-y-6 text-right">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">نبذة عن الشركة</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              تأسست شركتنا بهدف تقديم حلول رقمية مبتكرة تلبي احتياجات العملاء المختلفة. نحن نعمل على تحويل الأفكار إلى واقع ملموس من خلال تصميم مبتكر، مونتاج احترافي، موشن جرافيك ديناميكي، وخدمات برمجية مخصصة حسب احتياجات كل عميل.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              رؤيتنا تتمحور حول توفير خدمات رقمية متكاملة تلبي توقعات العملاء وتفوقها. نؤمن بأن الابتكار والجودة هما حجر الأساس في نجاح أي مشروع، ولذلك نركز على تقديم حلول مبتكرة وسهلة الاستخدام.
            </p>
  
            {/* صورة توضيحية */}
            <div className="w-full flex justify-center mt-6">
              <img
                src="/images/moon.jpg"
                alt="Company Overview"
                className="rounded-xl shadow-lg w-full max-w-[550px] h-auto"
              />
            </div>
          </div>
  
          {/* فقرة الفريق / الخبرات */}
          <div className="space-y-6 text-right">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">فريقنا وخبراتنا</h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              يضم فريقنا مجموعة من المصممين والمطورين والمبدعين الذين يمتلكون خبرة واسعة في مجالاتهم. كل عضو في الفريق ملتزم بتقديم أفضل الحلول وأكثرها احترافية، مع الاهتمام بأدق التفاصيل لضمان تحقيق نتائج ملموسة ترضي عملائنا.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              خبراتنا تشمل العمل مع شركات صغيرة ومتوسطة، بالإضافة إلى المشاريع الكبيرة التي تتطلب تنسيقًا عاليًا وإبداعًا مستمرًا. نحن نفهم احتياجات العملاء ونعمل على تحويلها إلى نتائج عملية ومرئية.
            </p>
  
            {/* صورة الفريق */}
            <div className="w-full flex justify-center mt-6">
              <img
                src="/images/us.jfif"
                alt="Our Team"
                className="rounded-xl shadow-lg w-full max-w-[550px] h-auto"
              />
            </div>
          </div>
  
          {/* فقرة لماذا تختارنا */}
          <div className="space-y-6 text-right">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">لماذا تختارنا</h3>
            <p className="text-gray-700 text-lg leading-relaxed font-semibold">
              نتميز بالإبداع والجودة والالتزام بالمواعيد، مما يجعل عملائنا يثقون بنا ويختاروننا لتحقيق أفكارهم بأفضل شكل ممكن. نحن نركز على التواصل المستمر مع العملاء لضمان تحقيق الرؤية المطلوبة، وتقديم دعم كامل طوال مدة المشروع.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed font-semibold">
              اختياركم لشركتنا يعني الحصول على فريق ملتزم، مبتكر، ويضع احتياجاتكم في المقام الأول. نحن نسعى دائمًا لتجاوز توقعاتكم وتحقيق أفضل النتائج لكل مشروع نعمل عليه.
            </p>
  
            {/* صورة رمزية أو فواصل زخرفية */}
            <div className="w-full flex justify-center mt-6">
              <img
                src="/images/start.jfif"
                alt="Why Choose Us"
                className="rounded-xl shadow-lg w-full max-w-[550px] h-auto"
              />
            </div>
          </div>
        </div>
      </section>
    );
  }
  