"use client";
import { useState, useEffect } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Testimonials3DLoopFull() {
  const reviews = [
    {
      name: "أحمد علي",
      role: "صاحب قناة يوتيوب",
      text: "عمل رائع، الفيديو كان ممتازًا وتجاوز توقعاتي.",
      image: "/images/moon.jpg",
    },
    {
      name: "سارة محمد",
      role: "مديرة محتوى",
      text: "تصميم الهوية البصرية كان احترافي للغاية وسهل الاستخدام.",
      image: "/images/moon.jpg",
    },
    {
      name: "خالد سعيد",
      role: "رائد أعمال",
      text: "البوتات التي طُورت لخادم Discord ساعدتنا كثيرًا في الإدارة.",
      image: "/images/moon.jpg",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const total = reviews.length;

  const nextReview = () => setCurrent((prev) => (prev + 1) % total);
  const prevReview = () => setCurrent((prev) => (prev - 1 + total) % total);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(nextReview, 5000);
    return () => clearInterval(interval);
  }, [current, isHovered]);

  const get3DPositions = () => {
    return reviews.map((_, idx) => {
      const diff = idx - current;
      let translateX = diff * 260; // أقل لتناسب الشاشات الصغيرة
      let rotateY = diff * -20;
      let scale = 1 - Math.abs(diff) * 0.15;
      let zIndex = diff === 0 ? 20 : 10;
      let opacity = diff === 0 ? 1 : 0.7;

      // تعديل اللوب الدائري
      if (diff === total - 1) {
        translateX = -260;
        rotateY = 20;
        scale = 0.85;
        zIndex = 10;
        opacity = 0.7;
      } else if (diff === -(total - 1)) {
        translateX = 260;
        rotateY = -20;
        scale = 0.85;
        zIndex = 10;
        opacity = 0.7;
      }

      return { translateX, rotateY, scale, zIndex, opacity };
    });
  };

  const positions = get3DPositions();

  return (
    <section className="relative py-24 md:py-32 bg-white overflow-x-hidden perspective-1000">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-2xl md:text-4xl font-extrabold mb-4 md:mb-6 text-gray-900">
          آراء العملاء
        </h2>
        <p className="text-gray-600 text-sm md:text-lg mb-12 md:mb-16 max-w-3xl mx-auto leading-relaxed">
          إليك آراء بعض عملائنا حول خدماتنا الاحترافية وحلولنا الرقمية.
        </p>

        {/* Carousel 3D */}
        {/* Carousel 3D */}
        <div
          className="relative flex justify-center items-center h-72 md:h-96 overflow-visible"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {reviews.map((review, idx) => {
            const { translateX, rotateY, scale, zIndex, opacity } = positions[idx];
            return (
              <div
                key={idx}
                className="absolute transition-all duration-700 ease-in-out"
                style={{
                  transform: `translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  zIndex,
                  opacity,
                  pointerEvents: idx === current ? "auto" : "none",
                  transformStyle: "preserve-3d",
                  width: "90%", // يتناسب مع الشاشات الصغيرة
                  maxWidth: "320px",
                }}
              >
                <div className="bg-white p-4 md:p-8 rounded-3xl shadow-2xl text-center">
                  {review.image && (
                    <img
                      src={review.image}
                      alt={review.name}
                      className="w-16 h-16 md:w-24 md:h-24 rounded-full mx-auto mb-3 md:mb-4 object-cover border-2 border-cyan-400 shadow-md"
                    />
                  )}
                  <p className="text-gray-700 text-sm md:text-base mb-3 md:mb-4 leading-relaxed">
                    "{review.text}"
                  </p>
                  <h3 className="font-semibold text-base md:text-lg text-gray-900">
                    {review.name}
                  </h3>
                  <span className="text-gray-500 text-xs md:text-sm">{review.role}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center mt-12 gap-6">
          <button
            onClick={prevReview}
            className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-full shadow hover:scale-110 transition-transform"
          >
            &#8592;
          </button>
          <button
            onClick={nextReview}
            className="w-12 h-12 flex items-center justify-center bg-gradient-to-r from-cyan-400 to-blue-500 text-white rounded-full shadow hover:scale-110 transition-transform"
          >
            &#8594;
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-4 md:mt-6 gap-2 md:gap-3">
          {reviews.map((_, idx) => (
            <span
              key={idx}
              className={`w-2 h-2 md:w-3 md:h-3 rounded-full transition-all duration-500 ${
                current === idx ? "bg-cyan-500 scale-125" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
