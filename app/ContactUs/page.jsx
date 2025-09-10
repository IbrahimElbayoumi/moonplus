"use client";
import { useRef, useEffect, useState } from "react";
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { FaWhatsapp, FaTelegram } from "react-icons/fa";

export default function ContactSectionWOW() {
  const sectionRef = useRef(null);
  const formRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true);
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  // Mouse move for dynamic light reflection
  useEffect(() => {
    const handleMouseMove = (e) => {
      const form = formRef.current;
      if (!form) return;
      const rect = form.getBoundingClientRect();
      setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const getReflectionStyle = () => {
    const form = formRef.current;
    if (!form) return {};
    const rect = form.getBoundingClientRect();
    const posX = (mousePos.x / rect.width) * 100;
    const posY = (mousePos.y / rect.height) * 100;
    return {
      background: `radial-gradient(circle at ${posX}% ${posY}%, rgba(255,255,255,0.35), transparent 70%)`,
      transition: "background 0.2s ease-out",
    };
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 overflow-hidden bg-white"
    >
      {/* Subtle Floating Shadows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 rounded-full blur-3xl opacity-50 animate-float-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-r from-pink-50 via-red-50 to-yellow-50 rounded-full blur-2xl opacity-40 animate-float-slower"></div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 drop-shadow-md mb-4">
            تواصل معنا
          </h2>
          <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto">
            نحن هنا للإجابة على استفساراتك ومساعدتك على بدء مشروعك الرقمي بسهولة.
          </p>
        </div>

        {/* Main Flex Container */}
        <div
          className={`flex flex-col lap:flex-row justify-between items-start gap-12 transition-all duration-700 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          {/* Left: Contact Form */}
          <div
            ref={formRef}
            className="relative bg-white/90 backdrop-blur-md p-12 rounded-3xl shadow-2xl w-full max-w-lg border border-gray-200 transition-all duration-500 hover:shadow-3xl overflow-hidden"
          >
            {/* Dynamic Light Reflection */}
            <div
              className="absolute inset-0 pointer-events-none rounded-3xl"
              style={getReflectionStyle()}
            ></div>

            <form className="flex flex-col gap-6 relative z-10">
              <input
                type="text"
                placeholder="الاسم الكامل"
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 shadow-sm transition duration-300 bg-white"
              />
              <input
                type="email"
                placeholder="البريد الإلكتروني"
                className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 shadow-sm transition duration-300 bg-white"
              />
              <textarea
                placeholder="رسالتك"
                className="w-full p-4 border border-gray-300 rounded-xl h-44 focus:outline-none focus:ring-2 focus:ring-blue-400 placeholder-gray-400 shadow-sm transition duration-300 bg-white"
              ></textarea>
              <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold shadow-lg hover:shadow-indigo-500 hover:scale-105 transition transform duration-300">
                أرسل الرسالة
              </button>
            </form>
          </div>

          {/* Right: Social Buttons & Info */}
          <div className="flex flex-col justify-between gap-8">
            {/* Social Buttons */}
            <div className="grid grid-cols-1 gap-4">
              <a
                href="https://wa.me/123456789"
                className="flex items-center justify-center gap-3 bg-green-600 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:scale-105 hover:shadow-lg transition transform duration-300"
              >
                <FaWhatsapp size={20} /> واتساب
              </a>
              <a
                href="https://t.me/username"
                className="flex items-center justify-center gap-3 bg-blue-500 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:scale-105 hover:shadow-lg transition transform duration-300"
              >
                <FaTelegram size={20} /> تليجرام
              </a>
              <a
                href="mailto:email@example.com"
                className="flex items-center justify-center gap-3 bg-gray-900 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:scale-105 hover:shadow-lg transition transform duration-300"
              >
                <FiMail size={20} /> إيميل
              </a>
            </div>

            {/* Contact Info */}
            <div className="text-gray-800 space-y-4 text-lg">
              <p className="flex items-center gap-2">
                <FiPhone size={18} /> +970 123 456 789
              </p>
              <p className="flex items-center gap-2">
                <FiMail size={18} /> email@example.com
              </p>
              <p className="flex items-center gap-2">
                <FiMapPin size={18} /> شارع المدينة، فلسطين
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
