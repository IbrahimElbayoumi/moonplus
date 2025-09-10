"use client"
import { useState, useRef, useEffect } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

export default function FAQFull() {
  const sectionRef = useRef(null);
  const [openIndex, setOpenIndex] = useState(null);
  const [visibleIndexes, setVisibleIndexes] = useState([]);

  const faqs = [
    { question: "كم يستغرق تنفيذ الخدمة؟", answer: "مدة تنفيذ الخدمة تختلف حسب نوعها وتعقيد المشروع، عادة بين 3 أيام إلى أسبوعين. سيتم تحديد الوقت بدقة بعد التواصل." },
    { question: "هل يمكنني طلب تعديلات بعد التسليم؟", answer: "نعم، نقدم تعديلات محدودة حسب نوع الباقة أو الخدمة لضمان رضا العميل الكامل." },
    { question: "هل تقدمون دعم بعد التسليم؟", answer: "نعم، نقدم دعم فني واستشارات مجانية لمدة محددة بعد التسليم لضمان عمل المشروع بكفاءة." },
    { question: "هل يمكن دمج عدة خدمات في مشروع واحد؟", answer: "بالتأكيد، يمكن دمج عدة خدمات ضمن مشروع واحد وسيتم تحديد السعر والمدة بناءً على الخدمات المطلوبة." },
    { question: "ما هي طرق الدفع المتاحة؟", answer: "نقبل الدفع عبر التحويل البنكي، PayPal، وأحياناً الدفع نقداً حسب الاتفاق مع العميل." },
    { question: "هل يمكن طلب خدمات إضافية بعد إتمام المشروع؟", answer: "نعم، يمكن دائمًا طلب خدمات إضافية جديدة وسيتم حساب السعر وفق الخدمة المطلوبة." },
    { question: "هل تقدمون عروضًا خاصة أو باقات مجمعة؟", answer: "نقدم أحيانًا باقات مجمعة وعروض خاصة حسب الموسم أو المشاريع الكبيرة، يمكن الاستفسار عنها مباشرة." },
    { question: "كيف يمكنني التواصل معكم لطلب خدمة؟", answer: "يمكنك التواصل معنا عبر نموذج التواصل في الموقع، أو أزرار التواصل المباشر مثل واتساب، تليجرام، أو البريد الإلكتروني." },
    { question: "هل يمكنني استلام الملفات المصدرية بعد التصميم؟", answer: "نعم، حسب نوع الخدمة والاتفاق، يمكن تسليم الملفات المصدرية عند الطلب." },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting && !visibleIndexes.includes(index)) {
            setVisibleIndexes((prev) => [...prev, index]);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      sectionRef.current.querySelectorAll(".faq-card").forEach((el) => observer.observe(el));
    }
  }, [visibleIndexes]);

  return (
    <section ref={sectionRef} id="faq" className="py-24 bg-gray-50 overflow-hidden" dir="rtl">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-5xl font-extrabold mb-4 text-gray-900">
            الأسئلة الشائعة
          </h2>
          <p className="text-gray-600 text-lg">
            إليك أبرز الأسئلة التي يتكرر طرحها من عملائنا. إذا لم تجد جوابك، يمكنك التواصل معنا مباشرة.
          </p>
        </div>

        {/* Accordion */}
        <div className="flex flex-col gap-4 max-w-3xl mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const isVisible = visibleIndexes.includes(idx);
            return (
              <div
                key={idx}
                data-index={idx}
                className={`faq-card bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-700 transform ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={`w-full flex justify-between items-center p-6 text-lg font-semibold transition-colors text-right ${
                    isOpen ? "bg-blue-50 text-blue-700" : "text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {faq.question}
                  {isOpen ? <FaChevronUp className="text-gray-600" /> : <FaChevronDown className="text-gray-600" />}
                </button>

                <div
                  className={`px-6 overflow-hidden text-gray-700 text-base transition-[max-height,padding] duration-500 ease-in-out`}
                  style={{
                    maxHeight: isOpen ? "500px" : "0px",
                    paddingTop: isOpen ? "1rem" : "0px",
                    paddingBottom: isOpen ? "1rem" : "0px",
                  }}
                >
                  <div className="text-right">{faq.answer}</div>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-4">لم تجد إجابتك؟ تواصل معنا مباشرة!</p>
          <a
            href="mailto:email@example.com"
            className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-blue-400 hover:scale-105 transition transform duration-300"
          >
            تواصل معنا
          </a>
        </div>
      </div>
    </section>
  );
}
