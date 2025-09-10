"use client"
import { useState, useEffect, useRef } from "react";

export default function TestimonialsBeautiful() {
  const clients = [
    {
      name: "أحمد علي",
      role: "مالك شركة XYZ",
      photo: "/images/clients/client1.jpg",
      review:
        "خدمة ممتازة وسريعة، فريق عمل محترف حقًا. أنصح بالتعامل معهم.",
      rating: 5,
      highlight: true,
    },
    {
      name: "ليلى محمد",
      role: "مسؤولة تسويق في ABC",
      photo: "/images/clients/client2.jpg",
      review: "العمل كان احترافي جدًا وتم تسليمه في الوقت المحدد. تجربة رائعة.",
      rating: 4,
      highlight: false,
    },
    {
      name: "شركة DEF",
      role: "شريك أعمال",
      photo: "/images/clients/company1.png",
      review: "تعامل ممتاز وخدمات متكاملة. بالتأكيد سنتعاون معهم مرة أخرى.",
      rating: 5,
      highlight: false,
    },
    {
      name: "محمد فؤاد",
      role: "Freelancer Client",
      photo: "/images/clients/client3.jpg",
      review: "تجربة رائعة، فريق محترف وسريع جدًا.",
      rating: 4,
      highlight: false,
    },
  ];

  const logos = [
    "/images/logos/logo1.png",
    "/images/logos/logo2.png",
    "/images/logos/logo3.png",
    "/images/logos/logo4.png",
  ];

  const sectionRef = useRef(null);
  const [visibleClients, setVisibleClients] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);

  // Intersection Observer لتفعيل fade-in عند Scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            clients.forEach((_, i) => {
              setTimeout(() => {
                setVisibleClients((prev) => [...prev, i]);
              }, i * 200);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
  }, []);

  // Carousel تلقائي
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % clients.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const displayedClients = showMore ? clients : [clients[currentIndex]];

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="py-20 relative overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-50"
    >
      {/* Decorative Separator */}
      <div className="absolute top-0 left-0 w-full h-2 bg-blue-300 animate-pulse"></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* عنوان الصفحة */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-extrabold mb-4">آراء العملاء</h2>
          <p className="text-gray-600">
            ما قاله عملاؤنا عن خدماتنا وتجاربهم معنا
          </p>
        </div>

        {/* Testimonials Carousel / Grid */}
        <div className="flex justify-center gap-8 flex-wrap">
          {displayedClients.map((client, idx) => (
            <div
              key={idx}
              className={`bg-white p-6 rounded-lg shadow-lg flex flex-col items-center text-center transition-transform duration-500 hover:scale-105 hover:shadow-blue-400 hover:-translate-y-1 ${
                client.highlight ? "border-2 border-yellow-400 shadow-2xl" : ""
              }`}
              style={{
                opacity: visibleClients.includes(idx) ? 1 : 0,
                transform: visibleClients.includes(idx)
                  ? "translateY(0) rotate(0deg)"
                  : "translateY(20px) rotate(-1deg)",
                transition: "all 0.5s ease",
              }}
            >
              {client.photo.endsWith(".mp4") ? (
                <video
                  src={client.photo}
                  className="w-24 h-24 rounded-full mb-4 object-cover"
                  autoPlay
                  loop
                  muted
                />
              ) : (
                <img
                  src={client.photo}
                  alt={client.name}
                  className="w-24 h-24 rounded-full mb-4 object-cover"
                />
              )}
              <h3 className="text-xl font-semibold mb-1">{client.name}</h3>
              <p className="text-gray-500 mb-2 text-sm">{client.role}</p>
              <p className="text-gray-700 mb-4">{client.review}</p>
              {/* Animated Stars */}
              <div className="flex gap-1">
                {Array.from({ length: client.rating }).map((_, i) => (
                  <span
                    key={i}
                    className="text-yellow-400 text-lg animate-fadeIn"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    ★
                  </span>
                ))}
                {Array.from({ length: 5 - client.rating }).map((_, i) => (
                  <span
                    key={i}
                    className="text-gray-300 text-lg animate-fadeIn"
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    ★
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Show More Button */}
        {!showMore && clients.length > 1 && (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowMore(true)}
              className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:shadow-blue-400 hover:scale-105 hover:-translate-y-1 transition-all duration-300 animate-pulse"
            >
              عرض كل الآراء
            </button>
          </div>
        )}

        {/* شعارات الشركات */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8">
          {logos.map((logo, idx) => (
            <img
              key={idx}
              src={logo}
              alt={`شعار ${idx + 1}`}
              className="h-16 object-contain filter grayscale hover:grayscale-0 hover:scale-110 transition-all duration-300"
            />
          ))}
        </div>

        {/* CTA أسفل القسم */}
        <div className="text-center mt-16">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-full font-bold shadow-lg hover:shadow-blue-400 hover:scale-105 hover:-translate-y-1 transition-all duration-300 animate-pulse">
            اطلب خدماتنا الآن
          </button>
        </div>
      </div>
    </section>
  );
}
