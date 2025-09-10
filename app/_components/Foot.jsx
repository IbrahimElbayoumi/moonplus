"use client"
import { useState, useEffect } from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin, FaArrowUp } from "react-icons/fa";

export default function Footer() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
//    <footer className="relative bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 text-white py-12">
    <footer className="relative bg-gradient-to-r from-cyan-700 via-cyan-600 to-cyan-700 text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* شعار الشركة */}
        <div>
          <h3 className="text-2xl font-bold mb-4">MoonPlus</h3>
          <p>نحو حلول رقمية مبتكرة لكل فكرة.</p>
        </div>

        {/* روابط الأقسام */}
        <div>
          <h4 className="text-lg font-semibold mb-4">روابط مهمة</h4>
          <ul className="space-y-2">
            <li>
              <a href="/" className="hover:text-yellow-400 transition-colors duration-300">
                الرئيسية
              </a>
            </li>
            <li>
              <a href="/about" className="hover:text-yellow-400 transition-colors duration-300">
                من نحن
              </a>
            </li>
            <li>
              <a href="/FAQ" className="hover:text-yellow-400 transition-colors duration-300">
                أسئلة شائعة
              </a>
            </li>
            <li>
              <a href="/shop" className="hover:text-yellow-400 transition-colors duration-300">
                الباقات
              </a>
            </li>
          </ul>
        </div>

        {/* التواصل والسوشيال */}
        <div>
          <h4 className="text-lg font-semibold mb-4">تواصل معنا</h4>
          <p>البريد: info@monplus.com</p>
          <p>
            واتساب:{" "}
            <a href="https://wa.me/1234567890" className="hover:text-yellow-400 transition-colors duration-300">
              1234567890
            </a>
          </p>
          <div className="flex gap-4 mt-4">
            {[
              { Icon: FaFacebook, href: "https://www.facebook.com/moonplus64" },
              { Icon: FaInstagram, href: "https://www.instagram.com/moonplus64/" },
              { Icon: FaTwitter, href: "https://x.com/moonplus64" },
              { Icon: FaLinkedin, href: "https://linkedin.com/company/monplus" },
            ].map(({ Icon, href }, idx) => (
              <a
                key={idx}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-yellow-400 hover:scale-110 transition-all duration-300"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* حقوق الملكية */}
      <div className="mt-8 text-center text-gray-300">
        © 2025 MoonPlus. جميع الحقوق محفوظة.
      </div>

      {/* زر الصعود للأعلى مع Fade */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 bg-cyan-800 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50 ${
          showTop ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <FaArrowUp size={20} />
      </button>
    </footer>
  );
}
