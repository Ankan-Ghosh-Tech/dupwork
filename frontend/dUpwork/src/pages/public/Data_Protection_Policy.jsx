import {
  FiShield,
  FiLock,
  FiDatabase,
  FiEye,
  FiServer,
  FiActivity,
  FiUserCheck,
  FiLayers,
  FiKey,
  FiMail,
  FiClock,
  FiArrowRight,
  FiCheckCircle,
} from "react-icons/fi";

const Data_Protection_Policy = () => {
  const principles = [
    {
      title: "Transparency",
      icon: <FiEye size={30} />,
      desc: "Clear communication about how client data is collected and managed.",
    },
    {
      title: "Infrastructure Security",
      icon: <FiShield size={30} />,
      desc: "Protected cloud systems and encrypted environments.",
    },
    {
      title: "Access Management",
      icon: <FiKey size={30} />,
      desc: "Restricted internal access and authentication systems.",
    },
    {
      title: "Client Ownership",
      icon: <FiDatabase size={30} />,
      desc: "Clients maintain ownership of projects and business assets.",
    },
  ];

  const protections = [
    {
      title: "SSL Encryption",
      icon: <FiLock size={28} />,
    },
    {
      title: "Secure Databases",
      icon: <FiDatabase size={28} />,
    },
    {
      title: "Cloud Backup",
      icon: <FiServer size={28} />,
    },
    {
      title: "24/7 Monitoring",
      icon: <FiActivity size={28} />,
    },
    {
      title: "Authentication Systems",
      icon: <FiUserCheck size={28} />,
    },
    {
      title: "Security Policies",
      icon: <FiLayers size={28} />,
    },
  ];

  const rights = [
    "Request Data Access",
    "Request Data Export",
    "Request Account Removal",
    "Correct Information",
    "Manage Permissions",
    "Communication Preferences",
  ];

  return (
    <div className=" min-h-screen text-slate-900 overflow-hidden pt-25">
      {/* HERO */}
      <section className="relative px-6 lg:px-20 py-24 overflow-hidden h-[85vh] flex justify-center item-center">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-100 rounded-full blur-3xl opacity-70"></div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-3 bg-white border border-slate-200 rounded-full px-5 py-2 shadow-sm mb-8">
              <FiShield className="text-cyan-600" />
              <span className="font-medium text-slate-700">
                Enterprise Data Protection
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8">
              Data
              <span className="block text-cyan-600">Protection</span>
              Policy
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed mb-10 max-w-2xl">
              We implement strong operational security, encrypted systems,
              protected infrastructure, and responsible data handling practices
              across all services and client projects.
            </p>
          </div>

          {/* RIGHT CARD */}
          <div className="p-8">
            <div className="grid grid-cols-2 gap-5">
              <div className="bg-slate-50 rounded-3xl p-7 border shadow border-slate-100">
                <div className="w-14 h-14 rounded-2xl bg-cyan-100 shadow text-cyan-700 flex items-center justify-center mb-5">
                  <FiShield size={28} />
                </div>

                <h2 className="text-4xl font-black">256</h2>
                <p className="text-slate-500 mt-2">Bit Encryption</p>
              </div>

              <div className="shadow rounded-3xl p-7 border border-slate-100">
                <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center mb-5">
                  <FiActivity size={28} />
                </div>

                <h2 className="text-4xl font-black">24/7</h2>
                <p className="text-slate-500 mt-2">Monitoring</p>
              </div>

              <div className="col-span-2 rounded-3xl p-8 shadow shadow-gray-400">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-2xl font-bold">
                    Security Compliance
                  </h3>

                  <div className="bg-green-500/20 text-green-800 px-4 py-1 rounded-full text-sm">
                    Active
                  </div>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Infrastructure Security</span>
                      <span>98%</span>
                    </div>

                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[98%] bg-cyan-400 rounded-full"></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>Client Confidentiality</span>
                      <span>99%</span>
                    </div>

                    <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                      <div className="h-full w-[99%] bg-green-400 rounded-full"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="px-6 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Core Protection Principles
            </h2>

            <p className="text-lg text-slate-600">
              Our systems are designed around confidentiality, transparency,
              accountability, and operational security.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {principles.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-[28px] border border-slate-200 p-8 shadow-lg hover:-translate-y-2 transition-all duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-cyan-50 text-cyan-700 flex items-center justify-center mb-6">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold mb-4">
                  {item.title}
                </h3>

                <p className="text-slate-600 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECURITY */}
      <section className="px-6 lg:px-20 py-24 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block bg-cyan-100 text-cyan-700 px-5 py-2 rounded-full font-semibold mb-6">
              Security Infrastructure
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-6">
              Advanced Protection Systems
            </h2>

            <p className="text-lg text-slate-600">
              Modern technologies and operational controls are used to protect
              all client and business data.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {protections.map((item, index) => (
              <div
                key={index}
                className="bg-[#f8fafc] border border-slate-200 rounded-[28px] p-8 hover:shadow-xl transition"
              >
                <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center mb-6">
                  {item.icon}
                </div>

                <h3 className="text-2xl font-bold">
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USER RIGHTS */}
      <section className="px-6 lg:px-20 py-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div className="bg-gradient-to-br from-cyan-500 to-blue-700 rounded-[40px] p-10 text-white">
            <h2 className="text-4xl font-black leading-tight mb-6">
              Client Confidentiality & Privacy
            </h2>

            <p className="text-lg text-cyan-100 leading-relaxed mb-10">
              We do not sell, distribute, or expose client projects,
              confidential files, or business data without authorization.
            </p>

            <div className="space-y-5">
              <div className="bg-white/10 rounded-3xl p-5 flex items-center gap-4">
                <FiCheckCircle size={28} />
                <span className="font-medium">
                  Protected Project Infrastructure
                </span>
              </div>

              <div className="bg-white/10 rounded-3xl p-5 flex items-center gap-4">
                <FiCheckCircle size={28} />
                <span className="font-medium">
                  Authorized Access Only
                </span>
              </div>

              <div className="bg-white/10 rounded-3xl p-5 flex items-center gap-4">
                <FiCheckCircle size={28} />
                <span className="font-medium">
                  Secure Operational Workflow
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="inline-block bg-indigo-100 text-indigo-700 px-5 py-2 rounded-full font-semibold mb-6">
              User Rights
            </div>

            <h2 className="text-4xl md:text-5xl font-black mb-8">
              Data Rights & Controls
            </h2>

            <div className="space-y-5">
              {rights.map((item, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-200 rounded-3xl p-6 flex items-center justify-between hover:border-cyan-400 transition"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center">
                      <FiCheckCircle size={24} />
                    </div>

                    <span className="font-semibold text-lg">
                      {item}
                    </span>
                  </div>

                  <FiArrowRight />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 lg:px-20 py-24 bg-white">
        <div className="max-w-6xl mx-auto bg-slate-900 rounded-[40px] p-10 md:p-16 text-white">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block bg-white/10 rounded-full px-5 py-2 mb-6">
                Contact & Support
              </div>

              <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                Need Privacy Assistance?
              </h2>

              <p className="text-slate-300 text-lg leading-relaxed">
                Contact our support team regarding account privacy, project
                confidentiality, data access requests, or operational concerns.
              </p>
            </div>

            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center">
                  <FiMail size={24} />
                </div>

                <div>
                  <p className="text-slate-400 text-sm">Support Email</p>
                  <h3 className="text-xl font-bold">
                    <a href="mailto:ananyo@databydupwork.com">
                      ananyo@databydupwork.com
                    </a>
                  </h3>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500 flex items-center justify-center">
                  <FiClock size={24} />
                </div>

                <div>
                  <p className="text-slate-400 text-sm">Response Time</p>
                  <h3 className="text-xl font-bold">
                    Within 24 - 48 Hours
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

export default Data_Protection_Policy;