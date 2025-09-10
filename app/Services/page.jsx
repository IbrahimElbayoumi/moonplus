"use client";
import { useEffect, useRef, useState } from "react";
import { FaPaintBrush, FaVideo, FaFilm, FaCode, FaPlus } from "react-icons/fa";

export default function ServicesEnhanced() {
    const services = [
    {
      title: "تصميم جرافيك",
      description:
        "نقدم تصميم شعارات، هويات بصرية، بوستات سوشيال ميديا احترافية تناسب علامتك التجارية.",
      image: "/images/design.webp",
      icon: <FaPaintBrush size={30} className="text-blue-600" />,
      packages: [
        { name: "أساسي", price: "100$", features: "شعار + هوية بسيطة" },
        { name: "متوسط", price: "200$", features: "شعار + هوية + 5 بوستات" },
        { name: "متقدم", price: "350$", features: "شامل كامل مع تعديل 3 مرات" },
      ],
    },
    {
      title: "مونتاج فيديو",
      description:
        "مونتاج فيديوهات لليوتيوب، إعلانات، وسوشيال ميديا بأسلوب احترافي.",
      image: "/images/done.png",
      icon: <FaVideo size={30} className="text-red-600" />,
      packages: [
        { name: "أساسي", price: "150$", features: "مقطع قصير حتى دقيقة" },
        { name: "متوسط", price: "300$", features: "مونتاج فيديو 3 دقائق" },
        { name: "متقدم", price: "500$", features: "مونتاج كامل + تأثيرات" },
      ],
    },
    {
      title: "موشن جرافيك",
      description:
        "فيديوهات توضيحية ورسوم متحركة لتوضيح الأفكار بطريقة مبتكرة وجذابة.",
      image: "/images/motion.jpg",
      icon: <FaFilm size={30} className="text-green-600" />,
      packages: [
        { name: "أساسي", price: "200$", features: "10 ثانية رسوم متحركة" },
        { name: "متوسط", price: "400$", features: "30 ثانية + مؤثرات صوتية" },
        { name: "متقدم", price: "700$", features: "دقيقة كاملة + تصميم مخصص" },
      ],
    },
    {
      title: "خدمات برمجية",
      description:
        "نطور مواقع ويب، تطبيقات، وأنظمة إدارة حسب احتياجاتك.",
      image: "/images/programming.jpg",
      icon: <FaCode size={30} className="text-purple-600" />,
      packages: [
        { name: "أساسي", price: "300$", features: "صفحة ويب واحدة" },
        { name: "متوسط", price: "600$", features: "موقع متعدد الصفحات" },
        { name: "متقدم", price: "1200$", features: "موقع + لوحة إدارة + دعم" },
      ],
    },
    {
      title: "خدمات إضافية",
      description:
        "كتابة محتوى، تسويق رقمي، واستشارات رقمية لدعم مشروعك.",
      image: "/images/extra-services.jpg",
      icon: <FaPlus size={30} className="text-yellow-600" />,
      packages: [],
    },
  ];
  
  const [visibleIndexes, setVisibleIndexes] = useState([]);
  const containerRef = useRef(null);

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

    const cards = containerRef.current.querySelectorAll(".service-card");
    cards.forEach((card) => observer.observe(card));

    return () => {
      cards.forEach((card) => observer.unobserve(card));
    };
  }, []); // خليها [] عشان تعمل مرة وحدة فقط

  return (
    <section id="services" className="py-20 bg-gray-50" ref={containerRef}>
      <div className="container mx-auto px-4 space-y-20">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900">
          خدماتنا
        </h2>

        {services.map((service, idx) => {
          const isVisible = visibleIndexes.includes(idx);
          return (
            <div
              key={idx}
              data-index={idx}
              className={`service-card grid md:grid-cols-2 gap-12 items-center p-8 rounded-xl shadow-lg transform transition-all duration-700 ${
                idx % 2 === 0 ? "bg-white" : "bg-gray-100"
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
            >
              {/* الصورة */}
              <div className="space-y-4">
                <img
                  src={service.image}
                  alt={service.title}
                  className="rounded-lg shadow-md w-full h-auto transform hover:scale-105 hover:shadow-xl transition-transform duration-500"
                />
              </div>

              {/* نصوص الخدمة + CTA + باقات */}
              <div className="text-right space-y-4">
                <div className="flex items-center justify-end gap-2">
                  {service.icon}
                  <h3 className="text-2xl font-semibold text-gray-800">{service.title}</h3>
                </div>
                <p className="text-gray-700 text-lg leading-relaxed">{service.description}</p>

                {service.packages.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-4">
                    {service.packages.map((pkg, i) => (
                      <div
                        key={i}
                        className="p-4 border rounded-lg bg-white shadow hover:shadow-2xl hover:scale-105 transition-all duration-300"
                      >
                        <h4 className="font-semibold text-gray-800">{pkg.name}</h4>
                        <p className="text-gray-600">{pkg.features}</p>
                        <p className="text-blue-600 font-bold mt-2">{pkg.price}</p>
                      </div>
                    ))}
                  </div>
                )}

                <a
                  href="/Contactus"
                  className="inline-block mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transform transition-transform duration-300 hover:scale-105"
                >
                  اطلب الخدمة الآن
                </a>
              </div>
            </div>
          );
        })}

        {/* CTA أسفل الصفحة */}
        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-full font-bold text-lg transition-colors hover:scale-105 transform"
          >
            تواصل معنا لطلب الخدمات
          </a>
        </div>
      </div>
    </section>
  );
}
