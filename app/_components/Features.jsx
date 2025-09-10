"use client";
import { FaPalette, FaVideo, FaFilm, FaCode } from "react-icons/fa";
import { useState, useEffect, useRef } from "react";

export default function FeaturesEliteUltimate() {
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRefs = useRef([]);

  const services = [
    {
      icon: FaPalette,
      title: "تصميم جرافيكي",
      description: "شعارات وهوية بصرية جذابة واحترافية.",
    },
    {
      icon: FaVideo,
      title: "مونتاج الفيديو",
      description: "تحويل الفيديوهات لمحتوى جذاب ومؤثر.",
    },
    {
      icon: FaFilm,
      title: "موشن جرافيك",
      description: "رسوم متحركة وفيديوهات توضيحية سلسة.",
    },
    {
      icon: FaCode,
      title: "خدمات برمجية",
      description: "تطوير مواقع وتطبيقات بمعايير عالية.",
    },
  ];

  // Intersection Observer لإظهار البطاقات
  useEffect(() => {
    const timeout = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timeout);
  }, []);

  // Mouse position لكل بطاقة
  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const getReflection = (idx) => {
    if (!cardRefs.current[idx]) return {};
    const rect = cardRefs.current[idx].getBoundingClientRect();
    const posX = ((mousePos.x - rect.left) / rect.width) * 100;
    const posY = ((mousePos.y - rect.top) / rect.height) * 100;
    return {
      background: `radial-gradient(circle at ${posX}% ${posY}%, rgba(255,255,255,0.3), transparent 70%)`,
    };
  };

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      {/* خلفيات Blobs */}
      <div className="absolute top-0 left-1/4 w-[250px] h-[250px] bg-cyan-100 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-blue-100 rounded-full blur-3xl opacity-15"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* العنوان */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-gray-900">
          خدماتنا 
        </h2>
        <p className="text-gray-600 text-lg md:text-xl mb-24 max-w-3xl mx-auto leading-relaxed">
          حلول متكاملة في التصميم والإنتاج والبرمجة بأسلوب عصري واحترافي.
        </p>

        {/* البطاقات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
          {services.map((service, idx) => {
            const Icon = service.icon;

            return (
              <div
                key={idx}
                ref={(el) => (cardRefs.current[idx] = el)}
                className={`group relative p-8 rounded-3xl bg-white shadow-xl border border-gray-100
                           flex flex-col items-center text-center 
                           transform transition-all duration-500
                           ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}
                           hover:-translate-y-3 hover:shadow-2xl`}
              >
                {/* Dynamic Reflection */}
                <div
                  className="absolute inset-0 pointer-events-none rounded-3xl"
                  style={getReflection(idx)}
                ></div>

                {/* Icon */}
                <div className="mb-5 p-5 rounded-full bg-gradient-to-tr from-cyan-400 to-blue-500 text-white shadow-md transition-all duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_25px_rgba(0,204,255,0.6)]">
                  <Icon size={40} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold mb-2 text-gray-900 transition-colors duration-500 group-hover:text-cyan-600">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-snug max-w-[180px]">
                  {service.description}
                </p>

                {/* Decorative underline */}
                <div className="mt-4 h-1 w-12 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full opacity-90 transition-all duration-500 group-hover:w-20"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
