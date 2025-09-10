export default function PortfolioHero() {
    return (
      <div className="font-sans bg-white">
        {/* Navbar */}
        <header className="flex justify-between items-center px-10 py-6 bg-transparent absolute top-0 left-0 w-full z-20">
          <div className="text-white font-extrabold text-2xl tracking-wide">AmalZaky</div>
          <nav className="hidden md:flex space-x-10 rtl:space-x-reverse text-white font-medium text-sm">
            <a href="#" className="hover:text-pink-200 transition">Home</a>
            <a href="#" className="hover:text-pink-200 transition">Services</a>
            <a href="#" className="hover:text-pink-200 transition">Skills</a>
            <a href="#" className="hover:text-pink-200 transition">Testimonial</a>
            <a href="#" className="hover:text-pink-200 transition">Experience</a>
            <a href="#" className="hover:text-pink-200 transition">Portfolio</a>
            <a href="#" className="hover:text-pink-200 transition">Contact Me</a>
          </nav>
        </header>
  
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-pink-600 via-fuchsia-600 to-purple-700 text-white min-h-screen flex items-center overflow-hidden">
          <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center z-10 relative">
            {/* Left Side */}
            <div className="space-y-6 animate-fadeIn">
              <h2 className="text-lg font-light">Hi, I'm</h2>
              <h1 className="text-5xl md:text-6xl font-extrabold">Amal Zaky</h1>
              <p className="text-pink-200 font-semibold text-lg">Html, Css, Bootstrap, Jquery</p>
              <p className="text-white/90 leading-relaxed max-w-lg">
                I'm a Front End Developer from Tanta, Egypt. I enjoy turning complex problems
                into simple, beautiful and intuitive interface designs and currently working
                as a freelancer designer.
              </p>
              <button className="mt-6 px-8 py-3 border-2 border-white rounded-full flex items-center space-x-3 hover:bg-white hover:text-pink-600 font-semibold transition">
                <span>Hire Me</span>
                <span className="text-xl">→</span>
              </button>
            </div>
  
            {/* Right Side */}
            <div className="flex justify-center md:justify-end animate-slideIn">
              <img
                src="https://cdni.iconscout.com/illustration/premium/thumb/developer-working-on-laptop-5427264-4530983.png"
                alt="developer illustration"
                className="w-96 md:w-[480px] drop-shadow-2xl"
              />
            </div>
          </div>
  
          {/* Decorative Waves */}
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
  <svg
    className="block w-full h-40"
    viewBox="0 0 1440 320"
    xmlns="http://www.w3.org/2000/svg"
    preserveAspectRatio="none"
  >
    <path
      fill="#fff"
      fillOpacity="1"
      d="M0,224L48,224C96,224,192,224,288,197.3C384,171,480,117,576,106.7C672,96,768,128,864,133.3C960,139,1056,117,1152,117.3C1248,117,1344,139,1392,149.3L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
    ></path>
    <path
      fill="#f472b6"
      fillOpacity="0.4"
      d="M0,288L48,272C96,256,192,224,288,218.7C384,213,480,235,576,245.3C672,256,768,256,864,240C960,224,1056,192,1152,181.3C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
    ></path>
    <path
      fill="#ec4899"
      fillOpacity="0.6"
      d="M0,256L48,245.3C96,235,192,213,288,213.3C384,213,480,235,576,245.3C672,256,768,256,864,250.7C960,245,1056,235,1152,213.3C1248,192,1344,160,1392,144L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
    ></path>
  </svg>
</div>

        </section>
      </div>
    );
  }
  