import { useState, useEffect } from "react";

function App() {
  // State untuk mobile menu dan gallery
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [galleryFilter, setGalleryFilter] = useState("all");

  // State lainnya
  const [greeting, setGreeting] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");
  const fullText = "Web Developer & Designer";

  // Data Pendidikan
  const education = [
    {
      id: 1,
      degree: "Teknik Informatika",
      school: "Sekolah Tinggi Teknologi Cipasung",
      year: "2023 - Sekarang",
      description:
        "IPK: 3.6/4.00 | Fokus pada Software Engineering dan UI/UX Design",
      achievements: ["HMIF", "PMII", "KPUM"],
    },
    {
      id: 2,
      degree: "SMA AL-HIDAYAH PUSPAHIANG & MTS AL-HIDAYAH SALEBU",
      school: "TU DAN GURU TIK",
      year: "2024 - Sekarang",
      description:
        "Selain saya kuliah kesibukan saya setelah lulus SMA yaitu jadi TU dan Guru di sekolah tersebut",
      achievements: ["Pengalaman", "Koneksi"],
    },
    {
      id: 3,
      degree: "SMA AL-HIDAYAH PUSPAHIANG",
      school: "IPS",
      year: "2020 - 2023",
      description:
        "Saya menjalankan pendidikan di SMA Al-Hidayah Puspahiang, di samping sekolah formal saya juga mondok disana selama 3 tahun dan mendapatkan banyak ilmu dan pengalaman baru",
      achievements: ["OSIS", "PRAMUKA", "PASKIBRA"],
    },
  ];

  // Data Projects
  const projects = [
    {
      id: 1,
      title: "Profil",
      category: "web",
      image: "images/por1.jpg",
      description: "Portofolio pribadi berbasis web",
      tech: ["React", "Tailwind CSS"],
    },
    {
      id: 2,
      title: "Media Sosial",
      category: "design",
      image: "images/por2.jpg",
      description: "Desain Media Sosial sekolah SMA AL-HIDAYAH SALEBU",
      tech: ["Canva"],
    },
    {
      id: 3,
      title: "Website Haji dan Umroh",
      category: "web",
      image: "images/por3.jpg",
      description: "Website travel dan dashboard admin",
      tech: ["HTML CSS", "Tailwind", "PHP", "XAMPP"],
    },
    {
      id: 4,
      title: "UI/UX Web Sekolah",
      category: "design",
      image: "images/por4.jpg",
      description: "Pengembangan website sekolah SMA AL-Hidayah Puspahiang",
      tech: ["Figma"],
    },
  ];

  // Data Galeri Foto Pribadi
  const galleryImages = [
    {
      id: 1,
      url: "images/foto1.jpg",
      category: "personal",
      title: "Foto Profil",
      description: "Foto profil pribadi",
    },
    {
      id: 2,
      url: "images/foto2.jpg",
      category: "travel",
      title: "Wisata Bandung",
      description: "Liburan ke Bandung 2024",
    },
    {
      id: 3,
      url: "images/foto3.jpg",
      category: "event",
      title: "Seminar Kampus",
      description: "Menghadiri seminar teknologi di kampus",
    },
    {
      id: 4,
      url: "images/foto4.jpg",
      category: "hobby",
      title: "Fotografi",
      description: "Hobi fotografi di waktu luang",
    },
    {
      id: 5,
      url: "images/foto5.jpg",
      category: "personal",
      title: "Keluarga",
      description: "Momen bersama keluarga",
    },
    {
      id: 6,
      url: "images/foto6.jpg",
      category: "travel",
      title: "Gunung Tangkuban Perahu",
      description: "Wisata ke Tangkuban Perahu",
    },
  ];

  // Filter galeri
  const filteredGallery =
    galleryFilter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === galleryFilter);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) setGreeting("Selamat Pagi 👋");
    else if (hour >= 12 && hour < 15) setGreeting("Selamat Siang ☀️");
    else if (hour >= 15 && hour < 18) setGreeting("Selamat Sore 🌤️");
    else setGreeting("Selamat Malam 🌙");

    let i = 0;
    const typingInterval = setInterval(() => {
      setDisplayedText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) clearInterval(typingInterval);
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormStatus("Pesan terkirim! Terima kasih telah menghubungi saya. 🎉");
    setFormData({ name: "", email: "", message: "" });
    setTimeout(() => setFormStatus(""), 5000);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar dengan Mobile Menu */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1
            className="text-xl md:text-2xl font-bold text-dark cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            Portfo<span className="text-primary">lio.</span>
          </h1>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-6 lg:space-x-8 font-medium text-slate-600">
            {[
              "Home",
              "About",
              "Education",
              "Skills",
              "Projects",
              "Gallery",
              "Contact",
            ].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-primary transition capitalize text-sm lg:text-base"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-slate-600 text-2xl p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 shadow-lg">
            <ul className="flex flex-col py-4">
              {[
                "Home",
                "About",
                "Education",
                "Skills",
                "Projects",
                "Gallery",
                "Contact",
              ].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="block px-4 py-3 text-slate-600 hover:bg-slate-50 hover:text-primary transition"
                    onClick={() => scrollToSection(item.toLowerCase())}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-20 pb-12 bg-gradient-to-br from-white via-slate-50 to-indigo-50 relative overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-48 h-48 md:w-72 md:h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-56 h-56 md:w-96 md:h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 lg:gap-12 items-center relative z-10">
          {/* Text Content */}
          <div className="text-center md:text-left order-2 md:order-1">
            <p className="text-primary font-semibold mb-4 tracking-wide uppercase animate-fade-in inline-block px-4 py-2 bg-primary/10 rounded-full text-xs md:text-sm">
              {greeting}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-dark mb-4 md:mb-6 leading-tight px-2">
              Halo, Saya Akmal K <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary animate-gradient">
                {displayedText}
                <span className="animate-pulse">|</span>
              </span>
            </h1>
            <p className="text-slate-500 text-base md:text-lg lg:text-xl mb-8 md:mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed px-4">
              Membangun pengalaman digital yang estetis, fungsional, dan
              menyenangkan untuk digunakan.
            </p>

            <div className="flex justify-center md:justify-start gap-3 md:gap-4 flex-wrap mb-8 md:mb-12 px-4">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-primary to-indigo-600 text-white rounded-full font-semibold shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 text-sm md:text-base"
              >
                Lihat Karya →
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-6 py-3 md:px-8 md:py-4 bg-white text-primary border-2 border-primary rounded-full font-semibold hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-lg text-sm md:text-base"
              >
                Hubungi Saya
              </button>
            </div>

            {/* Social Links - Instagram, Facebook, WhatsApp */}
            <div className="flex justify-center md:justify-start gap-4 md:gap-6 px-4">
              {[
                {
                  name: "Instagram",
                  icon: "📷",
                  color: "hover:text-pink-600",
                  url: "https://www.instagram.com/a_kmal20/",
                },
                {
                  name: "Facebook",
                  icon: "f",
                  color: "hover:text-blue-700",
                  url: "https://web.facebook.com/akmal.kamaludin.777",
                },
                {
                  name: "WhatsApp",
                  icon: "📱",
                  color: "hover:text-green-600",
                  url: "https://wa.me/6282130938060",
                },
              ].map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-white shadow-md text-slate-400 ${social.color} hover:shadow-lg hover:scale-110 transition-all duration-300 border border-slate-200`}
                  title={social.name}
                >
                  <span className="text-base md:text-lg font-bold">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Photo Container */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              {/* Animated Rings */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full animate-spin-slow opacity-20 blur-xl scale-110"></div>
              <div className="absolute inset-0 border-4 border-primary/30 rounded-full animate-ping-slow"></div>
              <div className="absolute inset-0 border-2 border-secondary/40 rounded-full animate-pulse"></div>

              {/* Main Photo Container */}
              <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
                {/* Gradient Border */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-secondary rounded-full p-1 animate-gradient-rotate">
                  <div className="w-full h-full bg-white rounded-full p-2">
                    {/* Photo */}
                    <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 relative">
                      <img
                        src="images/profil.jpeg"
                        alt="Your Profile"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="hidden sm:block absolute -top-2 md:-top-4 -right-2 md:-right-4 bg-white px-3 py-1 md:px-4 md:py-2 rounded-full shadow-xl animate-float border-2 border-primary/20">
                  <span className="text-xl md:text-2xl">💻</span>
                  <span className="ml-1 md:ml-2 font-bold text-dark text-xs md:text-sm">
                    2+ Years
                  </span>
                </div>

                <div className="hidden sm:block absolute -bottom-2 md:-bottom-4 -left-2 md:-left-4 bg-gradient-to-r from-primary to-secondary text-white px-3 py-1 md:px-4 md:py-2 rounded-full shadow-xl animate-float-delayed">
                  <span className="font-bold text-xs md:text-sm">
                    5+ Projects
                  </span>
                  <span className="ml-1">✓</span>
                </div>

                {/* Corner Decorations */}
                <div className="hidden md:block absolute top-1/2 -right-8 w-16 h-16 bg-yellow-400 rounded-full opacity-60 animate-bounce-slow blur-sm"></div>
                <div className="hidden md:block absolute -bottom-4 right-1/4 w-12 h-12 bg-pink-400 rounded-full opacity-60 animate-bounce-slow delay-700 blur-sm"></div>
                <div className="hidden md:block absolute top-1/4 -left-6 w-10 h-10 bg-cyan-400 rounded-full opacity-60 animate-bounce-slow delay-500 blur-sm"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="hidden md:block absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-dark mb-4 md:mb-6">
                Tentang Saya
              </h2>
              <p className="text-slate-600 text-base md:text-lg mb-4 leading-relaxed">
                Saya seorang Mahasiswa Informatika yang mendalami di bidang{" "}
                <span className="text-primary font-semibold">
                  Web Developer & Designer
                </span>{" "}
                yang passionate dalam menciptakan pengalaman digital yang indah
                dan fungsional.
              </p>
              <p className="text-slate-600 text-base md:text-lg mb-6 leading-relaxed">
                Dengan pengalaman dalam pengembangan web dan desain UI/UX, saya
                membantu bisnis dan individu mewujudkan ide mereka menjadi
                produk digital yang berkualitas.
              </p>
              <div className="grid grid-cols-3 gap-3 md:gap-4 text-center">
                <div className="p-3 md:p-4 bg-slate-50 rounded-lg">
                  <h3 className="text-2xl md:text-3xl font-bold text-primary">
                    5+
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm">Projects</p>
                </div>
                <div className="p-3 md:p-4 bg-slate-50 rounded-lg">
                  <h3 className="text-2xl md:text-3xl font-bold text-primary">
                    1+
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm">Clients</p>
                </div>
                <div className="p-3 md:p-4 bg-slate-50 rounded-lg">
                  <h3 className="text-2xl md:text-3xl font-bold text-primary">
                    2+
                  </h3>
                  <p className="text-slate-600 text-xs md:text-sm">
                    Years Exp.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 rounded-2xl overflow-hidden">
                <img
                  src="images/foto1.png"
                  alt="About Me"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-secondary/20 rounded-full -z-10"></div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="py-16 md:py-20 lg:py-24 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-72 h-72 md:w-96 md:h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-72 h-72 md:w-96 md:h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Pendidikan & Pengalaman
            </h2>
            <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto px-4">
              Perjalanan akademik dan pengalaman hidup saya
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary via-purple-500 to-secondary rounded-full"></div>

            <div className="space-y-8 md:space-y-12">
              {education.map((edu, index) => (
                <div
                  key={edu.id}
                  className={`relative flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4 md:w-6 md:h-6 bg-gradient-to-r from-primary to-secondary rounded-full border-4 border-slate-900 z-10 shadow-lg"></div>

                  {/* Spacer */}
                  <div className="hidden lg:block w-1/2"></div>

                  {/* Content Card */}
                  <div
                    className={`w-full lg:w-1/2 ${
                      index % 2 === 0
                        ? "lg:pr-12 lg:text-right"
                        : "lg:pl-12 lg:text-left"
                    } mb-6 lg:mb-0`}
                  >
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 md:p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 border border-white/20 shadow-2xl mx-auto max-w-lg">
                      <div
                        className={`flex items-center gap-3 mb-4 ${
                          index % 2 === 0
                            ? "lg:justify-end"
                            : "lg:justify-start"
                        } justify-center flex-wrap`}
                      >
                        <span className="px-4 py-2 bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold rounded-full shadow-lg">
                          {edu.year}
                        </span>
                      </div>

                      <h3 className="text-xl md:text-2xl font-bold text-white mb-2 leading-tight">
                        {edu.degree}
                      </h3>
                      <p className="text-primary font-semibold text-base md:text-lg mb-3">
                        {edu.school}
                      </p>
                      <p className="text-slate-300 text-sm md:text-base mb-4 leading-relaxed">
                        {edu.description}
                      </p>

                      <div
                        className={`flex flex-wrap gap-2 ${
                          index % 2 === 0
                            ? "lg:justify-end"
                            : "lg:justify-start"
                        } justify-center`}
                      >
                        {edu.achievements.map((achievement, i) => (
                          <span
                            key={i}
                            className="px-3 py-2 bg-white/10 text-slate-200 rounded-lg text-xs md:text-sm border border-white/20 hover:bg-white/20 transition"
                          >
                            ✓ {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="py-12 md:py-20 bg-gradient-to-br from-slate-50 to-indigo-50"
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-dark mb-3 md:mb-4">
            Skills & Expertise
          </h2>
          <p className="text-slate-600 text-sm md:text-base text-center mb-8 md:mb-12 max-w-2xl mx-auto px-4">
            Teknologi dan tools yang saya gunakan untuk menciptakan produk
            digital berkualitas
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {/* Development */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl md:text-5xl mb-4">💻</div>
              <h3 className="text-lg md:text-xl font-bold text-dark mb-4">
                Development
              </h3>
              <div className="space-y-2 md:space-y-3">
                {[
                  "React.js / Next.js",
                  "Laravel",
                  "HTML CSS",
                  "Tailwind",
                  "Laragon/XAMPP",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between"
                  >
                    <span className="text-slate-600 text-sm md:text-base">
                      {skill}
                    </span>
                    <div className="w-20 md:w-24 h-2 bg-slate-200 rounded-full overflow-hidden ml-2">
                      <div className="h-full bg-primary w-4/5 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl md:text-5xl mb-4">🎨</div>
              <h3 className="text-lg md:text-xl font-bold text-dark mb-4">
                Design
              </h3>
              <div className="space-y-2 md:space-y-3">
                {["UI/UX Design", "Figma", "Corel Draw", "Canva"].map(
                  (skill) => (
                    <div
                      key={skill}
                      className="flex items-center justify-between"
                    >
                      <span className="text-slate-600 text-sm md:text-base">
                        {skill}
                      </span>
                      <div className="w-20 md:w-24 h-2 bg-slate-200 rounded-full overflow-hidden ml-2">
                        <div className="h-full bg-secondary w-4/5 rounded-full"></div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            {/* Office */}
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-4xl md:text-5xl mb-4">🖼</div>
              <h3 className="text-lg md:text-xl font-bold text-dark mb-4">
                Office
              </h3>
              <div className="space-y-2 md:space-y-3">
                {["Word", "Excel", "PowerPoint"].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between"
                  >
                    <span className="text-slate-600 text-sm md:text-base">
                      {skill}
                    </span>
                    <div className="w-20 md:w-24 h-2 bg-slate-200 rounded-full overflow-hidden ml-2">
                      <div className="h-full bg-purple-500 w-4/5 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 md:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-dark mb-3 md:mb-4">
            Portfolio Projects
          </h2>
          <p className="text-slate-600 text-sm md:text-base text-center mb-8 md:mb-12 max-w-2xl mx-auto px-4">
            Beberapa karya yang telah saya kerjakan
          </p>

          {/* Filter Buttons */}
          <div className="flex justify-center gap-3 md:gap-4 mb-8 md:mb-12 flex-wrap px-2">
            {[
              { key: "all", label: "Semua" },
              { key: "web", label: "Web Dev" },
              { key: "design", label: "Design" },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-4 py-2 md:px-6 md:py-2 rounded-full font-semibold transition text-sm md:text-base ${
                  activeFilter === filter.key
                    ? "bg-primary text-white shadow-lg"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-4">
                    <button className="text-white font-semibold text-sm md:text-base">
                      Lihat Detail →
                    </button>
                  </div>
                </div>
                <div className="p-4 md:p-6">
                  <h3 className="text-lg md:text-xl font-bold text-dark mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4 text-sm md:text-base">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 md:px-3 md:py-1 bg-slate-100 text-slate-600 rounded-full text-xs md:text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section - Foto Pribadi */}
      <section
        id="gallery"
        className="py-12 md:py-20 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-48 h-48 md:w-96 md:h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-48 h-48 md:w-96 md:h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Galeri Foto Saya
            </h2>
            <p className="text-slate-300 text-sm md:text-lg max-w-2xl mx-auto px-4">
              Dokumentasi momen dan aktivitas sehari-hari saya
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex justify-center gap-2 md:gap-4 mb-8 md:mb-12 flex-wrap px-2">
            {[
              { key: "all", label: "Semua", icon: "📸" },
              { key: "personal", label: "Pribadi", icon: "👤" },
              { key: "travel", label: "Travel", icon: "✈️" },
              { key: "event", label: "Event", icon: "🎉" },
              { key: "hobby", label: "Hobi", icon: "🎯" },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setGalleryFilter(filter.key)}
                className={`px-4 py-2 md:px-6 md:py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 text-sm md:text-base ${
                  galleryFilter === filter.key
                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-lg shadow-primary/30 scale-105"
                    : "bg-white/10 text-slate-300 hover:bg-white/20 backdrop-blur-sm border border-white/20"
                }`}
              >
                <span>{filter.icon}</span>
                <span>{filter.label}</span>
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredGallery.map((image, index) => (
              <div
                key={image.id}
                className="group relative overflow-hidden rounded-2xl cursor-pointer transform hover:-translate-y-2 transition-all duration-300"
                onClick={() => setSelectedImage(image)}
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                }}
              >
                {/* Image Container */}
                <div className="aspect-[4/3] overflow-hidden bg-slate-800">
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4 md:p-6">
                  <span className="text-primary font-semibold text-xs md:text-sm mb-2 capitalize">
                    {image.category}
                  </span>
                  <h3 className="text-base md:text-xl font-bold text-white mb-2">
                    {image.title}
                  </h3>
                  <p className="text-slate-300 text-xs md:text-sm">
                    {image.description}
                  </p>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-4 right-4 w-8 h-8 md:w-10 md:h-10 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-lg md:text-xl">🔍</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-lg flex items-center justify-center p-4 animate-fadeIn"
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 md:top-6 md:right-6 text-white/80 hover:text-white text-3xl md:text-4xl font-bold transition z-10 p-2"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-3xl md:text-5xl font-bold transition p-2 md:p-4"
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = filteredGallery.findIndex(
                  (img) => img.id === selectedImage.id,
                );
                const prevIndex =
                  currentIndex > 0
                    ? currentIndex - 1
                    : filteredGallery.length - 1;
                setSelectedImage(filteredGallery[prevIndex]);
              }}
            >
              ‹
            </button>

            <button
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-3xl md:text-5xl font-bold transition p-2 md:p-4"
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = filteredGallery.findIndex(
                  (img) => img.id === selectedImage.id,
                );
                const nextIndex =
                  currentIndex < filteredGallery.length - 1
                    ? currentIndex + 1
                    : 0;
                setSelectedImage(filteredGallery[nextIndex]);
              }}
            >
              ›
            </button>

            {/* Image Container */}
            <div
              className="max-w-5xl w-full animate-scaleIn"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[70vh] md:max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />

              {/* Image Info */}
              <div className="mt-4 md:mt-6 text-center px-4">
                <span className="inline-block px-3 py-1 md:px-4 md:py-1 bg-primary/20 text-primary rounded-full text-xs md:text-sm font-semibold mb-3 capitalize">
                  {selectedImage.category}
                </span>
                <h3 className="text-xl md:text-3xl font-bold text-white mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-slate-300 text-sm md:text-base">
                  {selectedImage.description}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-12 md:py-20 bg-gradient-to-br from-primary to-secondary"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="text-white">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 md:mb-6">
                Mari Bekerja Sama!
              </h2>
              <p className="text-white/90 text-sm md:text-lg mb-6 md:mb-8">
                Punya ide proyek menarik? Jangan ragu untuk menghubungi saya.
                Saya siap membantu mewujudkan visi Anda.
              </p>

              <div className="space-y-4 md:space-y-6">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center text-xl md:text-2xl">
                    📧
                  </div>
                  <div>
                    <p className="text-white/70 text-xs md:text-sm">Email</p>
                    <p className="font-semibold text-sm md:text-base">
                      your.email@example.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center text-xl md:text-2xl">
                    📍
                  </div>
                  <div>
                    <p className="text-white/70 text-xs md:text-sm">Lokasi</p>
                    <p className="font-semibold text-sm md:text-base">
                      Indonesia
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 md:gap-4 mt-6 md:mt-8">
                  <a
                    href="https://instagram.com/username-anda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition text-xl"
                    title="Instagram"
                  >
                    📷
                  </a>
                  <a
                    href="https://facebook.com/username-anda"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition text-xl"
                    title="Facebook"
                  >
                    f
                  </a>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 md:w-12 md:h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition text-xl"
                    title="WhatsApp"
                  >
                    📱
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-2xl">
              <form
                onSubmit={handleFormSubmit}
                className="space-y-4 md:space-y-6"
              >
                <div>
                  <label className="block text-slate-700 font-semibold mb-2 text-sm md:text-base">
                    Nama
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm md:text-base"
                    placeholder="Nama Anda"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-2 text-sm md:text-base">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm md:text-base"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-2 text-sm md:text-base">
                    Pesan
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows="4"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm md:text-base"
                    placeholder="Tulis pesan Anda..."
                  ></textarea>
                </div>

                {formStatus && (
                  <div className="p-4 bg-green-100 text-green-700 rounded-lg text-sm md:text-base">
                    {formStatus}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 md:py-4 bg-primary text-white rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg text-sm md:text-base"
                >
                  Kirim Pesan 🚀
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-6 md:py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400 text-sm md:text-base">
            © {new Date().getFullYear()} Portofolio. Dibuat dengan ❤️
            menggunakan React & Tailwind CSS
          </p>
          <button
            onClick={() => scrollToSection("home")}
            className="mt-4 text-primary hover:text-secondary transition text-sm md:text-base"
          >
            ↑ Kembali ke Atas
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
