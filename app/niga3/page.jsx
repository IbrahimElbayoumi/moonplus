import { FaRocket, FaUserFriends, FaChalkboardTeacher, FaBook } from "react-icons/fa";
import PortfolioHighlights from "../_components/works";
import Testimonials from "../_components/Rate"
import Hero from "../_components/Hero"


export default function LandingPage() {
  return (
    <div className="font-sans text-gray-800">
        <Hero/>

      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white min-h-screen flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-bg.jpg" // استبدل بالصورة المناسبة
          alt="Hero Background"
          className="w-full h-full object-cover brightness-50"
        />
      </div>

      {/* Overlay Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        {/* العنوان الرئيسي */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          حلول رقمية مبتكرة
        </h1>

        {/* الوصف القصير */}
        <p className="text-lg sm:text-xl md:text-2xl mb-10 max-w-2xl">
          نقدم تصميم، مونتاج، موشن جرافيك، وبرمجة حسب الطلب بأسلوب احترافي.
        </p>

        {/* أزرار CTA */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="https://wa.me/1234567890"
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-colors"
          >
            تواصل معنا الآن
          </a>
          <a
            href="/services"
            className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold transition-colors"
          >
            اشترِ الباقة الآن
          </a>
        </div>
      </div>

      {/* Optional Decorative Shapes */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-gray-800 to-transparent z-20"></div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 px-6 py-16 max-w-6xl mx-auto text-center">
        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center">
          <FaUserFriends className="text-5xl text-teal-600 mb-4" />
          <h3 className="font-bold text-lg mb-2">تصميم جرافيكي </h3>
          <p className="text-gray-600 text-sm">نقدّم شعارات وهوية بصرية وتصاميم إعلانية احترافية.</p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center">
          <FaChalkboardTeacher className="text-5xl text-teal-600 mb-4" />
          <h3 className="font-bold text-lg mb-2">مونتاج الفيديو</h3>
          <p className="text-gray-600 text-sm">تحويل الفيديوهات لمحتوى جذاب مع مؤثرات احترافية.</p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center">
          <FaRocket className="text-5xl text-teal-600 mb-4" />
          <h3 className="font-bold text-lg mb-2">موشن جرافيك</h3>
          <p className="text-gray-600 text-sm">إنشاء رسوم متحركة وفيديوهات توضيحية جذابة وسلسة.</p>
        </div>

        <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition flex flex-col items-center">
          <FaBook className="text-5xl text-teal-600 mb-4" />
          <h3 className="font-bold text-lg mb-2">خدمات برمجية </h3>
          <p className="text-gray-600 text-sm">تطوير مواقع وتطبيقات وأنظمة مخصصة حسب احتياجاتك.</p>
        </div>
      </section>
      <PortfolioHighlights/>
      <Testimonials/>
      <section className="py-16 bg-blue-50 text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold mb-6">هل أنت جاهز للبدء؟</h2>
        <p className="text-gray-700 mb-8">
          تواصل معنا الآن أو اختر الباقة المناسبة لك وابدأ مشروعك اليوم.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          {/* زر التواصل */}
          <a
            href="https://wa.me/1234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors"
          >
            تواصل معنا الآن
          </a>
          {/* زر شراء الباقة */}
          <a
            href="/services"
            className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors"
          >
            اشترِ الباقة الآن
          </a>
        </div>
      </div>
    </section>
    </div>
  );
}
