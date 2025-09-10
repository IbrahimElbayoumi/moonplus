import { FaRocket, FaUserFriends, FaChalkboardTeacher, FaBook } from "react-icons/fa";
import PortfolioHighlights from "../_components/works";
import Testimonials from "../_components/Rate"
import Footer from "../_components/Foot"


export default function LandingPage() {
  return (
    <div className="font-sans text-gray-800">
      {/* Navbar */}
      <header className="flex justify-between items-center px-6 py-4 bg-teal-700 text-white">
        <div className="text-2xl font-bold">Dalilk</div>
        <nav className="space-x-6 hidden md:flex rtl:space-x-reverse">
          <a href="#" className="hover:text-yellow-300">الرئيسية</a>
          <a href="#" className="hover:text-yellow-300">القدرات</a>
          <a href="#" className="hover:text-yellow-300">التحصيلي</a>
          <a href="#" className="hover:text-yellow-300">الباقات</a>
          <a href="#" className="hover:text-yellow-300">منصات التواصل الاجتماعي</a>
        </nav>
        <div>
          <button className="bg-white text-teal-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 transition">سجل الآن</button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-teal-600 to-teal-700 text-white py-20 px-6 text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="mx-auto mb-6 w-40 h-40 flex items-center justify-center rounded-full bg-white shadow-lg">
            <FaBook className="text-6xl text-teal-600" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold leading-relaxed mb-4">
            "لا تقل لوحدي أو كيف السبيل، أنت بالتحدي تصنع المستحيل"
          </h1>
          <p className="mb-6 text-lg">
            نعمل جاهدين لمساعدتك في تخطي المستحيل والحصول على أفضل درجة لك لتحقيق أهدافك وإنجازاتك
          </p>
          <button className="bg-yellow-400 text-black px-8 py-3 rounded-full text-lg font-semibold hover:bg-yellow-500 transition">
            ابدأ الآن
          </button>
        </div>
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
    <Footer/>
    </div>
  );
}
