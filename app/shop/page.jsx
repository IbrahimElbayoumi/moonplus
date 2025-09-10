"use client"
import { useState, useEffect } from "react";

export default function PricingAnimated() {
  const [modalPackage, setModalPackage] = useState(null);
  const [visiblePackages, setVisiblePackages] = useState([]);

  const packages = [
    {
      title: "باقة تصميم شعار",
      features: ["3 خيارات تصميم", "ملفات عالية الجودة", "تسليم خلال 3 أيام"],
      price: "$150",
      description:
        "باقة متكاملة لتصميم شعار احترافي وهوية بصرية لشركتك، تشمل جميع الملفات اللازمة للاستخدام الرقمي والطباعة.",
      image: "/images/portfolio/design1.jpg",
      highlight: true,
    },
    {
      title: "باقة مونتاج فيديو قصير",
      features: ["30 ثانية فيديو", "مونتاج احترافي", "تسليم خلال 5 أيام"],
      price: "$100",
      description:
        "مونتاج فيديو احترافي قصير للإعلانات أو السوشيال ميديا، يشمل تعديل الألوان والمؤثرات الصوتية.",
      image: "/images/portfolio/video1.jpg",
      highlight: false,
    },
    {
      title: "باقة موشن جرافيك",
      features: ["60 ثانية فيديو", "رسوم متحركة جذابة", "تسليم خلال 7 أيام"],
      price: "$250",
      description:
        "فيديو موشن جرافيك جذاب لتوضيح فكرة أو منتجك بطريقة إبداعية ومبتكرة.",
      image: "/images/portfolio/motion1.jpg",
      highlight: false,
    },
    {
      title: "باقة خدمات برمجية",
      features: ["موقع ويب أو تطبيق ويب", "لوحة إدارة", "دعم لمدة أسبوع"],
      price: "$400",
      description:
        "تطوير موقع ويب أو تطبيق ويب متكامل مع لوحة إدارة سهلة الاستخدام ودعم فني أول أسبوع.",
      image: "/images/portfolio/code1.jpg",
      highlight: false,
    },
  ];

  // Animate البطاقات عند دخول الصفحة
  useEffect(() => {
    packages.forEach((_, i) => {
      setTimeout(() => {
        setVisiblePackages((prev) => [...prev, i]);
      }, i * 150); // ظهور تدريجي لكل بطاقة
    });
  }, []);

  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Hero */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4">اختر باقتك المفضلة</h2>
          <p className="text-gray-600">
            أسعار واضحة وباقات جاهزة لتسهيل طلبك، اختر ما يناسبك وابدأ اليوم.
          </p>
        </div>

        {/* Grid الباقات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-lg shadow-lg flex flex-col justify-between transition-transform duration-300 hover:scale-105 hover:shadow-2xl ${
                pkg.highlight ? "bg-yellow-100 border-2 border-yellow-400" : "bg-white"
              }`}
              style={{
                opacity: visiblePackages.includes(idx) ? 1 : 0,
                transform: visiblePackages.includes(idx)
                  ? "translateY(0)"
                  : "translateY(20px)",
                transition: "all 0.5s ease",
              }}
            >
              {/* عنوان الباقة */}
              <h3 className="text-xl font-semibold mb-4 text-center">{pkg.title}</h3>

              {/* مميزات الباقة */}
              <ul className="mb-6 space-y-2 text-gray-600">
                {pkg.features.map((feat, i) => (
                  <li key={i} className="flex items-center">
                    <span className="mr-2 text-green-500 font-bold">✓</span>
                    {feat}
                  </li>
                ))}
              </ul>

              {/* السعر + زر Modal */}
              <div className="text-center">
                <p className="text-2xl font-bold mb-4">{pkg.price}</p>
                <button
                  onClick={() => setModalPackage(pkg)}
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-transform duration-300 transform hover:scale-105 hover:-translate-y-1"
                >
                  اطلب الآن
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal لكل باقة */}
        {modalPackage && (
          <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-3xl w-full p-6 relative">
              <button
                onClick={() => setModalPackage(null)}
                className="absolute top-4 right-4 text-gray-700 text-2xl font-bold hover:text-gray-900"
              >
                &times;
              </button>
              <h3 className="text-2xl font-semibold mb-4">{modalPackage.title}</h3>
              <img
                src={modalPackage.image}
                alt={modalPackage.title}
                className="w-full rounded-lg mb-4"
              />
              <p className="text-gray-700 mb-4">{modalPackage.description}</p>
              <p className="text-gray-500 mb-4">السعر: {modalPackage.price}</p>
              <div className="text-center">
                <a
                  href="#contact"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-transform duration-300 transform hover:scale-105 hover:-translate-y-1"
                >
                  تأكيد الطلب / الدفع
                </a>
              </div>
            </div>
          </div>
        )}

        {/* فقرة توضيحية */}
        <div className="mt-12 text-center text-gray-600">
          <p>
            بعد اختيار الباقة، سيتم توجيهك لنموذج الطلب، ويمكنك الدفع أونلاين
            أو التواصل معنا لتفاصيل إضافية.
          </p>
        </div>
      </div>
    </section>
  );
}
