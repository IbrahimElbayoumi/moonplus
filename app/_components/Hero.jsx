"use client";

import { useState, useEffect } from "react";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  // تظهر العناصر تدريجيًا بعد تحميل الصفحة
  useEffect(() => {
    setVisible(true);
  }, []);

  return (
    
    
   // <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
       <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-r from-teal-600 via-yellow-500 to-cyan-800">

      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-teal-600 via-indigo-950 to-yellow-800 bg-[length:200%_200%] animate-gradient-move" />

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-2xl px-6">
        <h1
          className={`text-5xl md:text-6xl font-extrabold leading-tight transform transition-all duration-800 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          حول فكرتك إلى <span className="text-yellow-300">واقع</span>
        </h1>

        <p
          className={`mt-6 text-lg md:text-xl text-gray-100 transform transition-all duration-1000 delay-300 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          نحن نقدم حلول تصميم احترافية تساعدك على إبراز مشروعك بأجمل صورة.
        </p>

        <div
          className={`mt-8 transform transition-all duration-1000 delay-600 ${
            visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <a
            href="#services"
            className="bg-yellow-400 text-gray-900 font-bold px-8 py-4 rounded-2xl shadow-lg hover:scale-105 transition-transform"
          >
            ابدأ الآن
          </a>
        </div>
      </div>
    </section>
  );
}
/* 
<section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">
  
  <div className="absolute inset-0 bg-[length:200%_200%] animate-gradient-move" />
  <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_200%] animate-gradient-move" />

  <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-6xl px-6">
    <div className="text-white max-w-xl md:mr-12">
      <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
        حول فكرتك إلى <span className="text-yellow-300">واقع</span>
      </h1>
      <p className="mt-6 text-lg md:text-xl text-gray-100">
        نحن نقدم حلول تصميم احترافية تساعدك على إبراز مشروعك بأجمل صورة.
      </p>
      <a
        href="#services"
        className="mt-8 inline-block bg-yellow-400 text-gray-900 font-bold px-8 py-4 rounded-2xl shadow-lg hover:scale-105 transition-transform"
      >
        ابدأ الآن
      </a>
    </div>

    <div className="mt-8 md:mt-0">
      <img
        src="/images/hero-image.png"
        alt="Hero Illustration"
        className="w-80 md:w-96 rounded-lg shadow-2xl"
      />
    </div>
  </div>
</section>
*/