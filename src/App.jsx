import { useState, useEffect } from "react";

function App() {
  // ✅ State harus ADA DI DALAM component
  const [greeting, setGreeting] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState("");
  const [selectedImage, setSelectedImage] = useState(null); // ✅ DIPINDAHKAN KE SINI
  const [galleryFilter, setGalleryFilter] = useState("all"); // ✅ DIPINDAHKAN KE SINI

  const fullText = "Developer & Designer";

  // Data Pendidikan
  const education = [
    {
      id: 1,
      degree: "Sarjana Teknik Informatika",
      school: "Universitas Indonesia",
      year: "2018 - 2022",
      description:
        "IPK: 3.85/4.00 | Fokus pada Software Engineering dan UI/UX Design",
      achievements: [
        "Cum Laude",
        "Best Final Project Award",
        "Dean's List 2020-2022",
      ],
    },
    {
      id: 2,
      degree: "SMA - Ilmu Pengetahuan Alam",
      school: "SMA Negeri 1 Jakarta",
      year: "2015 - 2018",
      description: "Nilai UN: 95.5 | Aktif dalam klub programming dan robotik",
      achievements: [
        "Juara 1 Olimpiade Komputer Tingkat Kota",
        "Ketua OSIS 2017-2018",
      ],
    },
    {
      id: 3,
      degree: "Sertifikasi Profesional",
      school: "Google UX Design Certificate",
      year: "2022",
      description: "Sertifikasi desain UX/UI dari Google melalui Coursera",
      achievements: [
        "User Research",
        "Wireframing & Prototyping",
        "Usability Testing",
      ],
    },
  ];

  // Data Projects
  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      category: "web",
      image:
        "https://via.placeholder.com/400x300/6366f1/ffffff?text=E-Commerce",
      description: "Platform e-commerce modern dengan fitur lengkap",
      tech: ["React", "Node.js", "MongoDB"],
    },
    {
      id: 2,
      title: "Mobile Banking App",
      category: "mobile",
      image:
        "https://via.placeholder.com/400x300/ec4899/ffffff?text=Banking+App",
      description: "Aplikasi mobile banking yang aman dan user-friendly",
      tech: ["React Native", "Firebase"],
    },
    {
      id: 3,
      title: "Brand Identity Design",
      category: "design",
      image:
        "https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Brand+Design",
      description: "Desain identitas merek untuk startup teknologi",
      tech: ["Figma", "Illustrator"],
    },
    {
      id: 4,
      title: "Dashboard Analytics",
      category: "web",
      image: "https://via.placeholder.com/400x300/10b981/ffffff?text=Dashboard",
      description: "Dashboard analitik real-time untuk bisnis",
      tech: ["Vue.js", "D3.js", "Python"],
    },
    {
      id: 5,
      title: "Social Media App",
      category: "mobile",
      image:
        "https://via.placeholder.com/400x300/f59e0b/ffffff?text=Social+App",
      description: "Aplikasi media sosial dengan fitur messaging",
      tech: ["Flutter", "Dart"],
    },
    {
      id: 6,
      title: "UI/UX Design System",
      category: "design",
      image:
        "https://via.placeholder.com/400x300/ef4444/ffffff?text=Design+System",
      description: "Design system komprehensif untuk enterprise",
      tech: ["Figma", "Storybook"],
    },
  ];

  // Data Galeri Foto
  const galleryImages = [
    {
      id: 1,
      url: "https://via.placeholder.com/600x400/6366f1/ffffff?text=Web+Design+1",
      category: "web",
      title: "Website E-Commerce",
      description: "Desain modern untuk platform e-commerce",
    },
    {
      id: 2,
      url: "https://via.placeholder.com/600x400/ec4899/ffffff?text=Mobile+App+1",
      category: "mobile",
      title: "Mobile Banking UI",
      description: "Interface aplikasi mobile banking",
    },
    {
      id: 3,
      url: "https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Branding+1",
      category: "branding",
      title: "Brand Identity",
      description: "Desain identitas merek startup",
    },
    {
      id: 4,
      url: "https://via.placeholder.com/600x400/10b981/ffffff?text=Dashboard+1",
      category: "web",
      title: "Analytics Dashboard",
      description: "Dashboard analitik real-time",
    },
    {
      id: 5,
      url: "https://via.placeholder.com/600x400/f59e0b/ffffff?text=UI+Design+1",
      category: "uiux",
      title: "UI Kit Design",
      description: "Komponen UI untuk aplikasi mobile",
    },
    {
      id: 6,
      url: "https://via.placeholder.com/600x400/ef4444/ffffff?text=Illustration+1",
      category: "illustration",
      title: "Digital Illustration",
      description: "Ilustrasi untuk campaign marketing",
    },
    {
      id: 7,
      url: "https://via.placeholder.com/600x400/6366f1/ffffff?text=Web+Design+2",
      category: "web",
      title: "Company Profile",
      description: "Website company profile korporat",
    },
    {
      id: 8,
      url: "https://via.placeholder.com/600x400/ec4899/ffffff?text=Mobile+App+2",
      category: "mobile",
      title: "Food Delivery App",
      description: "Desain aplikasi pesan makanan",
    },
    {
      id: 9,
      url: "https://via.placeholder.com/600x400/8b5cf6/ffffff?text=Branding+2",
      category: "branding",
      title: "Logo Design",
      description: "Desain logo untuk restoran",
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
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md shadow-sm transition-all duration-300">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1
            className="text-2xl font-bold text-dark cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            Portfo<span className="text-primary">lio.</span>
          </h1>
          <ul className="hidden md:flex space-x-8 font-medium text-slate-600">
            {[
              "Home",
              "About",
              "Education",
              "Skills",
              "Projects",
              "Gallery", // ✅ ADDED
              "Contact",
            ].map((item) => (
              <li key={item}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="hover:text-primary transition capitalize"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <button className="md:hidden text-slate-600 text-2xl">☰</button>
        </div>
      </nav>

      {/* Hero Section dengan Foto */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center pt-20 bg-gradient-to-br from-white via-slate-50 to-indigo-50 relative overflow-hidden"
      >
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-primary/10 to-secondary/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          {/* Text Content */}
          <div className="text-center md:text-left order-2 md:order-1">
            <p className="text-primary font-semibold mb-4 tracking-wide uppercase animate-fade-in inline-block px-4 py-2 bg-primary/10 rounded-full">
              {greeting}
            </p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-dark mb-6 leading-tight">
              Halo, Saya <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary animate-gradient">
                {displayedText}
                <span className="animate-pulse">|</span>
              </span>
            </h1>
            <p className="text-slate-500 text-lg md:text-xl mb-10 max-w-xl mx-auto md:mx-0 leading-relaxed">
              Membangun pengalaman digital yang estetis, fungsional, dan
              menyenangkan untuk digunakan.
            </p>

            <div className="flex justify-center md:justify-start gap-4 flex-wrap mb-12">
              <button
                onClick={() => scrollToSection("projects")}
                className="px-8 py-4 bg-gradient-to-r from-primary to-indigo-600 text-white rounded-full font-semibold shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300 transform hover:-translate-y-1 hover:scale-105"
              >
                Lihat Karya →
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-4 bg-white text-primary border-2 border-primary rounded-full font-semibold hover:bg-gradient-to-r hover:from-primary hover:to-secondary hover:text-white transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
              >
                Hubungi Saya
              </button>
            </div>

            {/* Social Links dengan Icon */}
            <div className="flex justify-center md:justify-start gap-6">
              {[
                { name: "GitHub", icon: "⌘", color: "hover:text-gray-800" },
                { name: "LinkedIn", icon: "in", color: "hover:text-blue-600" },
                { name: "Instagram", icon: "📷", color: "hover:text-pink-600" },
                { name: "Dribbble", icon: "🏀", color: "hover:text-red-500" },
              ].map((social) => (
                <a
                  key={social.name}
                  href="#"
                  className={`w-12 h-12 flex items-center justify-center rounded-full bg-white shadow-md text-slate-400 ${social.color} hover:shadow-lg hover:scale-110 transition-all duration-300 border border-slate-200`}
                  title={social.name}
                >
                  <span className="text-lg font-bold">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Photo Container dengan Efek */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              {/* Animated Rings */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-full animate-spin-slow opacity-20 blur-xl scale-110"></div>
              <div className="absolute inset-0 border-4 border-primary/30 rounded-full animate-ping-slow"></div>
              <div className="absolute inset-0 border-2 border-secondary/40 rounded-full animate-pulse"></div>

              {/* Main Photo Container */}
              <div className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px]">
                {/* Gradient Border */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-purple-500 to-secondary rounded-full p-1 animate-gradient-rotate">
                  <div className="w-full h-full bg-white rounded-full p-2">
                    {/* Photo */}
                    <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 relative">
                      {/* Ganti src dengan foto Anda */}
                      <img
                        src="/images/profil.jpeg"
                        alt="Your Profile"
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                      />
                      {/* Overlay Effect */}
                      <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  </div>
                </div>

                {/* Floating Badges */}
                <div className="absolute -top-4 -right-4 bg-white px-4 py-2 rounded-full shadow-xl animate-float border-2 border-primary/20">
                  <span className="text-2xl">💻</span>
                  <span className="ml-2 font-bold text-dark">5+ Years</span>
                </div>

                <div className="absolute -bottom-4 -left-4 bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-full shadow-xl animate-float-delayed">
                  <span className="font-bold">50+ Projects</span>
                  <span className="ml-2">✓</span>
                </div>

                {/* Corner Decorations */}
                <div className="absolute top-1/2 -right-8 w-16 h-16 bg-yellow-400 rounded-full opacity-60 animate-bounce-slow blur-sm"></div>
                <div className="absolute -bottom-4 right-1/4 w-12 h-12 bg-pink-400 rounded-full opacity-60 animate-bounce-slow delay-700 blur-sm"></div>
                <div className="absolute top-1/4 -left-6 w-10 h-10 bg-cyan-400 rounded-full opacity-60 animate-bounce-slow delay-500 blur-sm"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center pt-2">
            <div className="w-1 h-3 bg-primary rounded-full animate-scroll"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-dark mb-6">
                Tentang Saya
              </h2>
              <p className="text-slate-600 text-lg mb-4 leading-relaxed">
                Saya seorang{" "}
                <span className="text-primary font-semibold">
                  Developer & Designer
                </span>{" "}
                yang passionate dalam menciptakan pengalaman digital yang indah
                dan fungsional.
              </p>
              <p className="text-slate-600 text-lg mb-6 leading-relaxed">
                Dengan pengalaman dalam pengembangan web, mobile, dan desain
                UI/UX, saya membantu bisnis dan individu mewujudkan ide mereka
                menjadi produk digital yang berkualitas.
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="text-3xl font-bold text-primary">50+</h3>
                  <p className="text-slate-600">Projects</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="text-3xl font-bold text-primary">30+</h3>
                  <p className="text-slate-600">Clients</p>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg">
                  <h3 className="text-3xl font-bold text-primary">5+</h3>
                  <p className="text-slate-600">Years Exp.</p>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="w-full h-96 rounded-2xl overflow-hidden">
                <img
                  src="/images/foto1.png" /* ← Ganti dengan path foto Anda */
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
        className="py-20 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Pendidikan & Sertifikasi
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Perjalanan akademik dan pengembangan kompetensi saya
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-secondary rounded-full"></div>

            <div className="space-y-12">
              {education.map((edu, index) => (
                <div
                  key={edu.id}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  } flex-col`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-gradient-to-r from-primary to-secondary rounded-full border-4 border-slate-900 z-10"></div>

                  {/* Content */}
                  <div
                    className={`w-full md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12" : "md:pl-12"
                    }`}
                  >
                    <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-2 border border-white/20 shadow-2xl">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-4 py-1 bg-gradient-to-r from-primary to-secondary text-white text-sm font-semibold rounded-full">
                          {edu.year}
                        </span>
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2">
                        {edu.degree}
                      </h3>
                      <p className="text-primary font-semibold text-lg mb-3">
                        {edu.school}
                      </p>
                      <p className="text-slate-300 mb-4">{edu.description}</p>

                      <div className="flex flex-wrap gap-2">
                        {edu.achievements.map((achievement, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 bg-white/10 text-slate-200 rounded-lg text-sm border border-white/20"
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
        className="py-20 bg-gradient-to-br from-slate-50 to-indigo-50"
      >
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-dark mb-4">
            Skills & Expertise
          </h2>
          <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            Teknologi dan tools yang saya gunakan untuk menciptakan produk
            digital berkualitas
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Development */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">💻</div>
              <h3 className="text-xl font-bold text-dark mb-4">Development</h3>
              <div className="space-y-3">
                {[
                  "React.js / Next.js",
                  "Node.js / Express",
                  "Python / Django",
                  "MongoDB / PostgreSQL",
                  "TypeScript",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between"
                  >
                    <span className="text-slate-600">{skill}</span>
                    <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-primary w-4/5 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Design */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-bold text-dark mb-4">Design</h3>
              <div className="space-y-3">
                {[
                  "UI/UX Design",
                  "Figma",
                  "Adobe Creative Suite",
                  "Prototyping",
                  "Design System",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between"
                  >
                    <span className="text-slate-600">{skill}</span>
                    <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-secondary w-4/5 rounded-full"></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Mobile */}
            <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition">
              <div className="text-5xl mb-4">📱</div>
              <h3 className="text-xl font-bold text-dark mb-4">Mobile</h3>
              <div className="space-y-3">
                {[
                  "React Native",
                  "Flutter",
                  "iOS Development",
                  "Android Development",
                  "Firebase",
                ].map((skill) => (
                  <div
                    key={skill}
                    className="flex items-center justify-between"
                  >
                    <span className="text-slate-600">{skill}</span>
                    <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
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
      <section id="projects" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-dark mb-4">
            Portfolio Projects
          </h2>
          <p className="text-slate-600 text-center mb-12 max-w-2xl mx-auto">
            Beberapa karya terbaik yang telah saya kerjakan
          </p>

          {/* Filter Buttons */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {[
              { key: "all", label: "Semua" },
              { key: "web", label: "Web Dev" },
              { key: "mobile", label: "Mobile" },
              { key: "design", label: "Design" },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-2 rounded-full font-semibold transition ${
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
                    <button className="text-white font-semibold">
                      Lihat Detail →
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-dark mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-sm"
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

      {/* Gallery Section */}
      <section
        id="gallery"
        className="py-20 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 relative overflow-hidden"
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Galeri Karya
            </h2>
            <p className="text-slate-300 text-lg max-w-2xl mx-auto">
              Dokumentasi visual dari berbagai proyek yang telah saya kerjakan
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex justify-center gap-4 mb-12 flex-wrap">
            {[
              { key: "all", label: "Semua", icon: "📸" },
              { key: "web", label: "Web Design", icon: "💻" },
              { key: "mobile", label: "Mobile", icon: "📱" },
              { key: "uiux", label: "UI/UX", icon: "🎨" },
              { key: "branding", label: "Branding", icon: "✨" },
              { key: "illustration", label: "Illustration", icon: "🖼️" },
            ].map((filter) => (
              <button
                key={filter.key}
                onClick={() => setGalleryFilter(filter.key)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                  <span className="text-primary font-semibold text-sm mb-2 capitalize">
                    {image.category}
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {image.title}
                  </h3>
                  <p className="text-slate-300 text-sm">{image.description}</p>
                  <div className="mt-4 flex items-center text-white font-semibold">
                    <span>Lihat Detail</span>
                    <span className="ml-2 transform group-hover:translate-x-2 transition-transform">
                      →
                    </span>
                  </div>
                </div>

                {/* Corner Decoration */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="text-white text-xl">🔍</span>
                </div>
              </div>
            ))}
          </div>

          {/* Load More Button */}
          <div className="text-center mt-12">
            <button className="px-8 py-3 bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white rounded-full font-semibold hover:bg-white/20 transition-all duration-300">
              Muat Lebih Banyak
            </button>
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
              className="absolute top-6 right-6 text-white/80 hover:text-white text-4xl font-bold transition z-10"
              onClick={() => setSelectedImage(null)}
            >
              ×
            </button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-5xl font-bold transition p-4"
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
              className="absolute right-6 top-1/2 -translate-y-1/2 text-white/80 hover:text-white text-5xl font-bold transition p-4"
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
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg shadow-2xl"
              />

              {/* Image Info */}
              <div className="mt-6 text-center">
                <span className="inline-block px-4 py-1 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-3 capitalize">
                  {selectedImage.category}
                </span>
                <h3 className="text-3xl font-bold text-white mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-slate-300">{selectedImage.description}</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 bg-gradient-to-br from-primary to-secondary"
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">Mari Bekerja Sama!</h2>
              <p className="text-white/90 text-lg mb-8">
                Punya ide proyek menarik? Jangan ragu untuk menghubungi saya.
                Saya siap membantu mewujudkan visi Anda.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                    📧
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Email</p>
                    <p className="font-semibold">your.email@example.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">
                    📍
                  </div>
                  <div>
                    <p className="text-white/70 text-sm">Lokasi</p>
                    <p className="font-semibold">Indonesia</p>
                  </div>
                </div>

                <div className="flex gap-4 mt-8">
                  {["GitHub", "LinkedIn", "Instagram"].map((social) => (
                    <a
                      key={social}
                      href="#"
                      className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition"
                    >
                      <span className="text-white font-semibold text-sm">
                        {social[0]}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-2xl">
              <form onSubmit={handleFormSubmit} className="space-y-6">
                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    Nama
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Nama Anda"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    required
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="email@example.com"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-semibold mb-2">
                    Pesan
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    required
                    rows="4"
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Tulis pesan Anda..."
                  ></textarea>
                </div>

                {formStatus && (
                  <div className="p-4 bg-green-100 text-green-700 rounded-lg">
                    {formStatus}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3 bg-primary text-white rounded-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
                >
                  Kirim Pesan 🚀
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-8">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-slate-400">
            © {new Date().getFullYear()} Portofolio. Dibuat dengan ❤️
            menggunakan React & Tailwind CSS
          </p>
          <button
            onClick={() => scrollToSection("home")}
            className="mt-4 text-primary hover:text-secondary transition"
          >
            ↑ Kembali ke Atas
          </button>
        </div>
      </footer>
    </div>
  );
}

export default App;
