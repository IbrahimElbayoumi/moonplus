// Header.jsx
'use client'
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-gray-900 text-white fixed w-full z-50 shadow">
      <div className="container mx-auto px-4 flex justify-between items-center h-16">
        {/* شعار الشركة */}
        <div className="text-2xl font-bold">
          MonPlus
        </div>

        {/* قائمة التنقل للديسكتوب */}
        <nav className="hidden md:flex gap-8">
          <a href="#home" className="hover:text-blue-400 transition-colors">الرئيسية</a>
          <a href="#services" className="hover:text-blue-400 transition-colors">الخدمات</a>
          <a href="#portfolio" className="hover:text-blue-400 transition-colors">أعمالنا</a>
          <a href="#testimonials" className="hover:text-blue-400 transition-colors">آراء العملاء</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">تواصل معنا</a>
        </nav>

        {/* أيقونة القائمة للهاتف */}
        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      {/* قائمة الهاتف */}
      {isOpen && (
        <div className="md:hidden bg-gray-900 text-white px-4 py-4 flex flex-col gap-4">
          <a href="#home" className="hover:text-blue-400 transition-colors">الرئيسية</a>
          <a href="#services" className="hover:text-blue-400 transition-colors">الخدمات</a>
          <a href="#portfolio" className="hover:text-blue-400 transition-colors">أعمالنا</a>
          <a href="#testimonials" className="hover:text-blue-400 transition-colors">آراء العملاء</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">تواصل معنا</a>
        </div>
      )}
    </header>
  );
}
