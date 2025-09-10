'use client'
import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { usePathname } from "next/navigation";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);

  // links لازم تكون هنا
  const links = [
    { href: "/", label: "الرئيسية" },
    { href: "/Services", label: "الخدمات" },
    { href: "/Portfolio", label: "أعمالنا" },
    { href: "/Clients", label: "آراء العملاء" },
    { href: "/ContactUs", label: "تواصل معنا" },
  ];

  // Scroll effect للشفافية والـ Shadow
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-cyan-700/70 shadow-lg backdrop-blur" : "bg-cyan-700"
      }`}
    >
      <div className="container mx-auto px-4 flex justify-between items-center text-white h-16">
        <div className="text-2xl font-bold">MoonPlus</div>

        <nav className="hidden md:flex gap-8">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className={`transition-colors duration-300 ${
                pathname === link.href ? "text-yellow-400 font-semibold" : "hover:text-yellow-400"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="md:hidden">
          <button onClick={toggleMenu} className="focus:outline-none">
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden bg-gray-900 text-white overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 py-4" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-4 px-4">
          {links.map((link, idx) => (
            <a
              key={idx}
              href={link.href}
              className={`transition-colors duration-300 hover:text-blue-400 ${
                pathname === link.href ? "text-blue-400 font-semibold" : ""
              }`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
