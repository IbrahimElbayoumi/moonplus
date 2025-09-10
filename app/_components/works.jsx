import { useRef, useState, useEffect } from "react";

export default function PortfolioHighlights() {
  const projects = [
    { title: "تصميم شعار", category: "تصميم جرافيكي", image: "/images/portfolio/coffee5.webp" },
    { title: "مونتاج فيديو", category: "مونتاج احترافي", image: "/images/portfolio/coffee5.webp" },
    { title: "موشن جرافيك", category: "فيديو متحرك", image: "/images/portfolio/coffee5.webp" },
  ];

  const cardRefs = useRef([]);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // تتبع الماوس
  useEffect(() => {
    const handleMouse = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  const getCardStyle = (idx) => {
    const card = cardRefs.current[idx];
    if (!card) return {};
    const rect = card.getBoundingClientRect();
    const cardX = rect.left + rect.width / 2;
    const cardY = rect.top + rect.height / 2;
    const rotateY = ((mousePos.x - cardX) / rect.width) * 2;
    const rotateX = -((mousePos.y - cardY) / rect.height) * 2;
    return {
      transform: `perspective(1200px) rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1)`,
      transition: "transform 0.25s ease-out",
    };
  };

  const getOverlayStyle = (idx) => {
    const card = cardRefs.current[idx];
    if (!card) return {};
    const rect = card.getBoundingClientRect();
    const posX = mousePos.x - rect.left;
    const posY = mousePos.y - rect.top;
    return {
      background: `radial-gradient(circle at ${posX}px ${posY}px, rgba(255,255,255,0.15), transparent 60%)`,
      mixBlendMode: "screen",
      borderRadius: "1rem",
    };
  };

  return (
    <section className="relative py-24 bg-gray-50 text-center overflow-hidden">
      {/* Dynamic Gradient Background */}
      <div className="absolute inset-0 -z-20 animate-gradient-move bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-400 bg-[length:200%_200%]"></div>

      {/* Background Blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 -z-10 w-[500px] h-[500px] bg-cyan-300 rounded-full blur-3xl opacity-25 animate-blob"></div>
      <div className="absolute bottom-10 right-1/4 -z-10 w-[400px] h-[400px] bg-purple-300 rounded-full blur-2xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/3 left-1/4 -z-10 w-[300px] h-[300px] bg-pink-300 rounded-full blur-2xl opacity-15 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6">
        {/* العنوان */}
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12 bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 drop-shadow-lg">
          أعمال مختارة
        </h2>

        {/* البطاقات */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              ref={(el) => (cardRefs.current[idx] = el)}
              style={getCardStyle(idx)}
              className="relative rounded-3xl overflow-hidden shadow-xl transition-transform duration-500 group bg-white hover:shadow-2xl hover:scale-[1.08]"
            >
              <div className="overflow-hidden h-80 relative">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1"
                />

                {/* Gradient Overlay ثابت يظهر عند Hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/25 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

                {/* Dynamic Mouse Light يظهر فقط عند Hover */}
                <div
                  className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                  style={getOverlayStyle(idx)}
                />

                {/* Sparkles صغيرة تظهر عند Hover */}
                <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100">
                  <div className="w-1 h-1 bg-white rounded-full animate-sparkle absolute"></div>
                </div>
              </div>

              {/* نص المشروع */}
              <div className="absolute inset-0 flex flex-col justify-center items-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-white/90 mb-3">{project.category}</p>
                <a
                  href="/Portfolio"
                  className="inline-block bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-full text-white font-semibold shadow hover:from-cyan-600 hover:to-blue-600 hover:shadow-lg transition-all duration-300"
                >
                  مشاهدة المشروع
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* زر عرض كل الأعمال */}
        <div className="mt-16">
          <a
            href="/Portfolio"
            className="inline-block bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 text-white px-14 py-4 rounded-full font-bold shadow hover:from-cyan-700 hover:via-blue-700 hover:to-purple-700 hover:shadow-xl transition-all duration-500"
          >
            شاهد كل الأعمال
          </a>
        </div>
      </div>
    </section>
  );
}
