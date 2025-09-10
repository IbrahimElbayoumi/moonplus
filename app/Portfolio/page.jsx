"use client"
import { useState } from "react";

export default function PortfolioEnhancedModal() {
  const categories = ["الكل", "تصميم", "مونتاج", "موشن جرافيك", "برمجة"];
  const [activeCategory, setActiveCategory] = useState("الكل");
  const [modalProject, setModalProject] = useState(null);
  const [currentImage, setCurrentImage] = useState(0);

  const projects = [
    {
      title: "شعار شركة XYZ",
      category: "تصميم",
      description: "تصميم شعار وهوية بصرية كاملة لشركة ناشئة.",
      images: ["/images/portfolio/tabsera.webp", "/images/portfolio/tabsera1.webp"],
      video: null,
      client: "شركة XYZ",
      thumbnail: "/images/portfolio/tabsera2.webp",
    },
    {
      title: "فيديو ترويجي",
      category: "مونتاج",
      description: "مونتاج فيديو إعلاني قصير لمنتج جديد.",
      images: ["/images/portfolio/video1.jpg"],
      video: "/videos/video1.mp4",
      client: "منتج ABC",
      thumbnail: "/images/portfolio/video1_thumb.jpg",
    },
    {
      title: "موشن جرافيك تعليمي",
      category: "تصميم",
      description: "فيديو موشن جرافيك لتوضيح فكرة تعليمية.",
      images: ["/images/portfolio/vision1.webp"],
      video: "/videos/motion1.mp4",
      client: "مؤسسة تعليمية",
      thumbnail: "/images/portfolio/vision.webp",
    },
    {
      title: "اعمالنا للماسة",
      category: "تصميم",
      description: "فيديو موشن جرافيك لتوضيح فكرة تعليمية.",
      images: ["/images/portfolio/masa1.webp"],
      video: "/videos/motion1.mp4",
      client: "مؤسسة تعليمية",
      thumbnail: "/images/portfolio/masa.webp",
    },
    {
      title: "موشن جرافيك تعليمي",
      category: "تصميم",
      description: "فيديو موشن جرافيك لتوضيح فكرة تعليمية.",
      images: ["/images/portfolio/coffee1.webp", "/images/portfolio/coffee2.webp", "/images/portfolio/coffee3.webp", "/images/portfolio/coffee4.webp", "/images/portfolio/coffee5.webp", "/images/portfolio/coffee6.webp"],
      video: "/videos/motion1.mp4",
      client: "مؤسسة تعليمية",
      thumbnail: "/images/portfolio/coffee.webp",
    },
    {
      title: "موقع ويب لشركة ABC",
      category: "برمجة",
      description: "تطوير موقع ويب متكامل مع لوحة إدارة.",
      images: ["/images/portfolio/code1.jpg", "/images/portfolio/code2.jpg"],
      video: null,
      client: "شركة ABC",
      thumbnail: "/images/portfolio/code1_thumb.jpg",
    },
  ];

  const filteredProjects =
    activeCategory === "الكل"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-900">
          أعمالنا
        </h2>

        {/* فلاتر الفئات */}
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full font-semibold transition-colors ${
                activeCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-blue-500 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid المشاريع */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProjects.map((project, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
              onClick={() => {
                setModalProject(project);
                setCurrentImage(0);
              }}
            >
              <img
                src={project.thumbnail}
                alt={project.title}
                className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-end text-right p-4">
                <h3 className="text-white text-xl font-semibold mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-200 text-sm">{project.description}</p>
                <button className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full text-sm">
                  شاهد التفاصيل
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {modalProject && (
          <div className="fixed inset-0 z-50 bg-black bg-opacity-70 flex justify-center items-center p-4">
            <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] p-6 relative flex flex-col">
              
              {/* زر الإغلاق */}
              <button
                onClick={() => setModalProject(null)}
                className="absolute top-4 right-4 text-gray-700 text-2xl font-bold hover:text-gray-900 z-10"
              >
                &times;
              </button>

              {/* النصوص ثابتة */}
              <div className="mb-4">
                <h3 className="text-2xl font-semibold mb-2">{modalProject.title}</h3>
                <p className="text-gray-700 mb-2">{modalProject.description}</p>
                <p className="text-gray-500 mb-4">العميل: {modalProject.client}</p>
              </div>

              {/* الصور كسلايدر مع scroll */}
              {modalProject.images && modalProject.images.length > 0 && (
                <div className="overflow-auto mb-4 flex justify-center relative max-h-[70vh]">
                  <div className="flex flex-col gap-4">
                    <img
                      src={modalProject.images[currentImage]}
                      alt={`${modalProject.title} - ${currentImage + 1}`}
                      className="w-auto max-w-full object-contain rounded-lg mx-auto"
                    />
                  </div>

                  {/* أزرار التنقل ثابتة وسط المودال */}
                  {modalProject.images.length > 1 && (
                    <>
                      <button
                        onClick={() =>
                          setCurrentImage(
                            (prev) =>
                              (prev - 1 + modalProject.images.length) %
                              modalProject.images.length
                          )
                        }
                        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full z-20"
                      >
                        ‹
                      </button>
                      <button
                        onClick={() =>
                          setCurrentImage(
                            (prev) => (prev + 1) % modalProject.images.length
                          )
                        }
                        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black bg-opacity-50 text-white p-3 rounded-full z-20"
                      >
                        ›
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* زر الطلب ثابت */}
              <div className="mt-auto text-center">
                <a
                  href="#contact"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-full font-semibold transition-colors"
                >
                  اطلب خدمة مشابهة
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
