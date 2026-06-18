import {
  FiArrowRight,
  FiBriefcase,
  FiCheckCircle,
  FiCode,
  FiDatabase,
  FiGlobe,
  FiLayers,
  FiMonitor,
  FiShield,
  FiSmartphone,
  FiStar,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from "react-icons/fi";

const About = () => {
  const services = [
    {
      title: "Full Stack Web Development",
      icon: <FiCode size={30} />,
      desc: "Modern responsive websites, dashboards, SaaS platforms, APIs, and scalable systems.",
    },
    {
      title: "Mobile App Development",
      icon: <FiSmartphone size={30} />,
      desc: "Cross-platform mobile applications with clean UI and optimized performance.",
    },
    {
      title: "Software Development",
      icon: <FiMonitor size={30} />,
      desc: "Custom software systems, automation tools, desktop applications, and business solutions.",
    },
    {
      title: "Data Analysis",
      icon: <FiDatabase size={30} />,
      desc: "Business analytics, reports, insights, dashboards, and data processing solutions.",
    },
  ];

  const values = [
    "Professional Communication",
    "Transparent Workflow",
    "Secure Project Handling",
    "Modern Technologies",
    "Scalable Development",
    "Long-Term Support",
  ];

  const stats = [
    {
      title: "Projects",
      value: "100+",
    },
    {
      title: "Client Support",
      value: "24/7",
    },
    {
      title: "Technologies",
      value: "20+",
    },
    {
      title: "Security Focus",
      value: "99%",
    },
  ];

  return (
    
    <div className="bg-[#f6f8fc] text-slate-900 overflow-hidden">
      {/* HERO */}
      <section className="relative px-6 lg:px-20 py-28 overflow-hidden pt-40">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-100 rounded-full blur-3xl opacity-60"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-3 bg-white border border-slate-200 rounded-full px-5 py-2 shadow-sm mb-8">
              <FiStar className="text-cyan-600" />
              <span className="font-medium text-slate-700">
                Digital Service Company
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Building Modern
              <span className="block text-cyan-600">
                Digital Solutions
              </span>
              For Businesses
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl">
              We provide professional digital services including full stack web
              development, mobile app development, software engineering, data
              analysis, automation systems, and scalable technology solutions
              for modern businesses and startups.
            </p>

            <div className="flex flex-wrap gap-5">
              <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-semibold shadow-xl hover:scale-[1.02] transition">
                Explore Services
              </button>

              <button className="bg-white border border-slate-300 px-8 py-4 rounded-2xl font-semibold hover:bg-slate-100 transition">
                Start Your Project
              </button>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="bg-white rounded-[36px] border border-slate-200 shadow-2xl p-8">
            <div className="grid grid-cols-2 gap-5">
              {stats.map((item, index) => (
                <div
                  key={index}
                  className="bg-slate-50 rounded-3xl p-8 border border-slate-100"
                >
                  <h2 className="text-5xl font-black text-cyan-600">
                    {item.value}
                  </h2>

                  <p className="text-slate-500 mt-3 text-lg">
                    {item.title}
                  </p>
                </div>
              ))}

              <div className="col-span-2 bg-slate-900 rounded-3xl p-8 text-white">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold">
                    Business Growth Focus
                  </h3>

                  <div className="bg-green-500/20 text-green-300 px-4 py-1 rounded-full text-sm">
                    Active
                  </div>
                </div>

                <p className="text-slate-300 leading-relaxed text-lg">
                  We help businesses build strong digital presence, scalable
                  software systems, automation tools, and modern applications
                  that improve performance and business growth.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-700 rounded-[40px] p-10 text-white">
            <div className="w-20 h-20 rounded-3xl bg-white/20 flex items-center justify-center mb-8">
              <FiBriefcase size={40} />
            </div>

            <h2 className="text-4xl font-black leading-tight mb-8">
              Who We Are
            </h2>

            <p className="text-lg leading-relaxed text-cyan-100 mb-8">
              We are a modern digital solutions company focused on delivering
              high-quality development services, scalable systems, and
              innovative technology solutions for businesses, startups, and
              entrepreneurs.
            </p>

            <p className="text-lg leading-relaxed text-cyan-100">
              Our mission is to help businesses grow using modern technologies,
              secure infrastructure, professional design systems, and optimized
              digital experiences.
            </p>
          </div>

          <div>
            <div className="inline-block bg-cyan-100 text-cyan-700 px-5 py-2 rounded-full font-semibold mb-6">
              About Company
            </div>

            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">
              Professional Digital
              <span className="block text-cyan-600">
                Development Partner
              </span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              We specialize in building professional web applications, mobile
              apps, software systems, APIs, automation solutions, analytics
              dashboards, and modern digital platforms using industry-standard
              technologies.
            </p>

            <div className="space-y-5">
              {values.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-5 bg-white border border-slate-200 rounded-3xl p-5 shadow-sm"
                >
                  <div className="w-14 h-14 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center">
                    <FiCheckCircle size={26} />
                  </div>

                  <span className="font-semibold text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 lg:px-20 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="inline-block bg-cyan-100 text-cyan-700 px-5 py-2 rounded-full font-semibold mb-6">
              Our Services
            </div>

            <h2 className="text-4xl md:text-6xl font-black mb-8">
              What We Provide
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed">
              We provide complete digital solutions for startups, businesses,
              agencies, and entrepreneurs with scalable and modern technology
              systems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((item, index) => (
              <div
                key={index}
                className="bg-[#f8fafc] border border-slate-200 rounded-[32px] p-10 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-2xl"
              >
                <div className="w-20 h-20 rounded-3xl bg-slate-900 text-white flex items-center justify-center mb-8">
                  {item.icon}
                </div>

                <h3 className="text-3xl font-black mb-5">
                  {item.title}
                </h3>

                <p className="text-lg text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-6 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-block bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-semibold mb-6">
              Why Choose Us
            </div>

            <h2 className="text-4xl md:text-5xl font-black leading-tight mb-8">
              Modern Technology &
              <span className="block text-cyan-600">
                Professional Workflow
              </span>
            </h2>

            <p className="text-lg text-slate-600 leading-relaxed mb-10">
              We focus on quality, scalability, performance, security, and
              modern user experience while building digital products for our
              clients.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center flex-shrink-0">
                  <FiZap size={28} />
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    Fast Development
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    Efficient workflows and modern frameworks for faster project
                    delivery.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center flex-shrink-0">
                  <FiShield size={28} />
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    Secure Systems
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    Protected infrastructure and responsible data handling
                    across projects.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center flex-shrink-0">
                  <FiTrendingUp size={28} />
                </div>

                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    Scalable Solutions
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    Systems designed for long-term business growth and
                    scalability.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden">
            <div className="absolute right-0 top-0 w-[300px] h-[300px] bg-cyan-500/20 rounded-full blur-3xl"></div>

            <div className="relative z-10">
              <div className="w-20 h-20 rounded-3xl bg-white/10 flex items-center justify-center mb-8">
                <FiUsers size={40} />
              </div>

              <h2 className="text-4xl font-black mb-8">
                Internship & Team Growth
              </h2>

              <p className="text-slate-300 text-lg leading-relaxed mb-10">
                We also provide opportunities for interns and developers to gain
                real-world project experience, improve technical skills, and
                work on modern digital systems.
              </p>

              <div className="space-y-5">
                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 flex items-center justify-between">
                  <span className="font-medium">
                    Real Project Experience
                  </span>

                  <FiArrowRight />
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 flex items-center justify-between">
                  <span className="font-medium">
                    Modern Technology Stack
                  </span>

                  <FiArrowRight />
                </div>

                <div className="bg-white/5 border border-white/10 rounded-3xl p-5 flex items-center justify-between">
                  <span className="font-medium">
                    Professional Development
                  </span>

                  <FiArrowRight />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 lg:px-20 py-24 bg-white">
        <div className="max-w-6xl mx-auto bg-gradient-to-br from-cyan-500 to-blue-700 rounded-[40px] p-10 md:p-16 text-white">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-white/10 rounded-full px-5 py-2 mb-6">
                Contact Us
              </div>

              <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                Let’s Build Something Amazing
              </h2>

              <p className="text-cyan-100 text-lg leading-relaxed">
                Contact us for modern digital solutions, scalable applications,
                software systems, mobile apps, analytics, and business
                technology services.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white/10 rounded-3xl p-6 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-white text-cyan-700 flex items-center justify-center">
                  <FiGlobe size={30} />
                </div>

                <div>
                  <p className="text-cyan-100 text-sm">Services</p>
                  <h3 className="text-2xl font-bold">
                    Web • Mobile • Software
                  </h3>
                </div>
              </div>

              <div className="bg-white/10 rounded-3xl p-6 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-white text-cyan-700 flex items-center justify-center">
                  <FiUsers size={30} />
                </div>

                <div>
                  <p className="text-cyan-100 text-sm">Support</p>
                  <h3 className="text-2xl font-bold">
                    Professional Assistance
                  </h3>
                </div>
              </div>

              <div className="bg-white/10 rounded-3xl p-6 flex items-center gap-5">
                <div className="w-16 h-16 rounded-2xl bg-white text-cyan-700 flex items-center justify-center">
                  <FiLayers size={30} />
                </div>

                <div>
                  <p className="text-cyan-100 text-sm">Solutions</p>
                  <h3 className="text-2xl font-bold">
                    Scalable & Modern Systems
                  </h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;