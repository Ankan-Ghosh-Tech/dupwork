import {
  ShieldCheck,
  Database,
  Lock,
  Globe,
  Users,
  FileText,
  Briefcase,
  Cookie,
  Mail,
} from "lucide-react";
import Logo from "../../components/common/logo";

const sections = [
  {
    icon: <Users size={24} />,
    title: "Information We Collect",
    points: [
      "Full Name",
      "Email Address",
      "Phone Number",
      "Company/Business Name",
      "Type of Business",
      "Billing Information",
      "Business Requirements",
      "Project Details",
      "Uploaded Files & Documents",
    ],
  },
  {
    icon: <Briefcase size={24} />,
    title: "Why We Collect Information",
    points: [
      "Provide digital services",
      "Improve user experience",
      "Understand business requirements",
      "Deliver better future services",
      "Customer support & communication",
      "Security and performance improvements",
    ],
  },
  {
    icon: <ShieldCheck size={24} />,
    title: "Client Data Confidentiality",
    points: [
      "We NEVER sell project data",
      "We NEVER sell business information",
      "We NEVER share source code without permission",
      "Client files remain confidential",
      "Projects are protected with secure systems",
    ],
  },
  {
    icon: <Lock size={24} />,
    title: "Data Security",
    points: [
      "SSL Encryption",
      "Secure Databases",
      "Restricted Staff Access",
      "Firewall Protection",
      "Regular Backups",
      "Authentication Systems",
    ],
  },
  {
    icon: <Cookie size={24} />,
    title: "Cookies & Tracking",
    points: [
      "Improve website performance",
      "Remember user preferences",
      "Analytics and traffic monitoring",
      "Enhance browsing experience",
    ],
  },
  {
    icon: <Database size={24} />,
    title: "Data Retention",
    points: [
      "Store data only when necessary",
      "Maintain legal/business records",
      "Delete inactive data securely",
      "Protect long-term client information",
    ],
  },
  {
    icon: <Globe size={24} />,
    title: "Third-Party Services",
    points: [
      "Hosting providers",
      "Cloud infrastructure",
      "Payment systems",
      "Analytics tools",
      "Email communication services",
    ],
  },
  {
    icon: <FileText size={24} />,
    title: "User Rights",
    points: [
      "Request data access",
      "Correct personal information",
      "Delete stored data",
      "Withdraw consent",
      "Request data copy",
    ],
  },
];

const Privacy_policy = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-gray-800 scroll-smooth pt-30">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-200 bg-white">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 opacity-70"></div>

        <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-12">
          <div className="max-w-4xl">
            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
              Legal & Privacy
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight text-gray-900 md:text-6xl">
              Privacy Policy
            </h1>

            <p className="mt-6 text-lg leading-8 text-gray-600">
              Your privacy, business information, and project confidentiality
              are extremely important to us. We are committed to protecting all
              user and client data with professional security standards.
            </p>

            <div className="mt-8 flex flex-wrap gap-4 text-sm text-gray-500">
              <span>Effective Date: May 21, 2026</span>
              <span>•</span>
              <span>Secure & Transparent Policy</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-8 md:grid-cols-2">
          {sections.map((section, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white">
                {section.icon}
              </div>

              <h2 className="mb-5 text-2xl font-bold text-gray-900">
                {section.title}
              </h2>

              <ul className="space-y-3">
                {section.points.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-gray-600"
                  >
                    <span className="mt-2 h-2 w-2 rounded-full bg-blue-600"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Confidentiality Highlight */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-24 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-12">
          <ShieldCheck
            size={70}
            className="mx-auto mb-8 rounded-full bg-white/10 p-4"
          />

          <h2 className="text-4xl font-bold md:text-5xl">
            We Never Sell Client Data
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-blue-100">
            Your business information, source code, uploaded documents,
            databases, and project files remain completely confidential. We do
            not sell, distribute, or publicly share client project data without
            explicit permission.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl rounded-3xl border border-gray-200 bg-gray-50 p-10 shadow-sm">
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 rounded-2xl bg-blue-100 p-5 text-blue-700">
              <Mail size={38} />
            </div>

            <h2 className="text-4xl font-bold text-gray-900">
              Contact Information
            </h2>

            <p className="mt-4 max-w-2xl text-lg text-gray-600">
              If you have questions regarding this Privacy Policy or your data,
              feel free to contact us anytime.
            </p>

            <div className="mt-10 space-y-3 text-lg">
              <p className="flex items-center gap-3">
                <span className="font-semibold text-gray-900">Company:</span>{" "}
                <Logo size={90} />
              </p>

              <p>
                <span className="font-semibold text-gray-900">Email:</span>{" "}
                <a href="mailto:ananyo@databydupwork.com">
                  ananyo@databydupwork.com
                </a>
              </p>

              <p>
                <span className="font-semibold text-gray-900">Website:</span>{" "}
                <a href="https://databydupwork.com" target="_blank">
                  http://databydupwork.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-[#f8fafc] py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-gray-500 md:flex-row lg:px-12">
          <p>
            © 2026 Your Company Name. All rights reserved.
          </p>

          <p>
            Privacy • Security • Transparency
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Privacy_policy;