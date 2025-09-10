"use client";
import { FaWhatsapp, FaShoppingCart } from "react-icons/fa";
import { useState, useEffect } from "react";

export default function CallUsUltraInteractive() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const getBlobStyle = (speed) => ({
    transform: `translate(${mousePos.x * speed}px, ${mousePos.y * speed}px)`,
    transition: "transform 0.1s ease-out",
  });

  return (
    <section className="relative py-20 bg-white overflow-hidden">
      {/* Background blobs */}
      <div
        className="absolute top-0 left-1/4 w-[200px] h-[200px] bg-blue-200 rounded-full blur-2xl opacity-20 transition-transform duration-300"
        style={getBlobStyle(0.02)}
      ></div>
      <div
        className="absolute bottom-0 right-1/3 w-[250px] h-[250px] bg-purple-200 rounded-full blur-2xl opacity-20 transition-transform duration-300"
        style={getBlobStyle(0.015)}
      ></div>
      <div
        className="absolute top-1/3 right-1/4 w-[150px] h-[150px] bg-pink-200 rounded-full blur-xl opacity-15 transition-transform duration-300"
        style={getBlobStyle(0.01)}
      ></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        {/* Header */}
        <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 drop-shadow-md">
          هل أنت جاهز للبدء؟
        </h2>
        <p className="text-gray-700 text-base md:text-lg mb-10 max-w-3xl mx-auto">
          تواصل معنا الآن أو اختر الباقة المناسبة لك وابدأ مشروعك اليوم بسهولة وسرعة.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {/* WhatsApp Button */}
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="relative flex items-center justify-center gap-2 bg-gradient-to-r from-green-400 to-green-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden text-base"
          >
            <FaWhatsapp size={18} /> تواصل معنا الآن
            <span className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500 pointer-events-none"></span>
          </a>

          {/* Purchase Button */}
          <a
            href="/services"
            className="relative flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 overflow-hidden text-base"
          >
            <FaShoppingCart size={18} /> اشترِ الباقة الآن
            <span className="absolute inset-0 rounded-full bg-white/20 scale-0 group-hover:scale-100 transition-transform duration-500 pointer-events-none"></span>
          </a>
        </div>

        {/* Decorative underline */}
        <div className="mt-8 h-1 w-32 mx-auto bg-gradient-to-r from-green-400 via-blue-400 to-purple-500 rounded-full opacity-60 animate-pulse relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-1 bg-white rounded-full animate-sparkle"></div>
        </div>
      </div>
    </section>
  );
}
