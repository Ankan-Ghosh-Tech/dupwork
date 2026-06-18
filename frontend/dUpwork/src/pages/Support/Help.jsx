import { useState } from "react";
import {
  FaChevronDown,
  FaHeadset,
  FaEnvelope,
  FaPhoneAlt,
  FaSearch,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from 'react-router-dom';

const faqs = [
  {
    question: "How do I start a project?",
    answer:
      "Go to the Contact page or click the Get Started button. Share your project details, and our team will contact you with a roadmap, pricing, and timeline.",
  },
  {
    question: "What services do you provide?",
    answer:
      "We provide Full Stack Web Development, Mobile App Development, UI/UX Design, Data Analysis, AI Integrations, API Development, Software Solutions, and Digital Business Services.",
  },
  {
    question: "Do you work with startups and small businesses?",
    answer:
      "Yes. We work with startups, creators, agencies, and businesses of all sizes. We also help businesses scale digitally with custom solutions.",
  },
  {
    question: "How does payment work?",
    answer:
      "We usually take an initial advance before starting the project. Remaining payments are divided into milestones based on project progress.",
  },
  {
    question: "Can I track my project progress?",
    answer:
      "Yes. Clients receive regular updates, previews, reports, and direct communication during development.",
  },
  {
    question: "Do you provide support after project completion?",
    answer:
      "Yes. We provide maintenance, bug fixes, updates, and technical support depending on the selected service package.",
  },
];

const supportCards = [
  {
    title: "Email Support",
    description: "Get support from our team through email communication.",
    icon: <FaEnvelope />,
    contact: "ananyo@databydupwork.com",
  },
  {
    title: "Call Support",
    description: "Talk directly with our support team for urgent issues.",
    icon: <FaPhoneAlt />,
    contact: "+91 86539 88535",
  },
  {
    title: "Live Assistance",
    description: "Get quick help and guidance for your project needs.",
    icon: <FaHeadset />,
    contact: "Available Mon - Sat",
  },
];

const Help = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className=" text-gray-900">
      {/* HERO */}
      <section className="w-full px-6 md:px-16 py-20 bg-gradient-to-br from-blue-50 to-indigo-100 pt-50">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-blue-600 font-semibold tracking-wide uppercase mb-4">
            Support Center
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            How Can We Help You?
          </h1>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-10">
            Find answers, support resources, and professional guidance for all
            your digital service needs.
          </p>

          {/* SEARCH */}
          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder="Search help articles..."
              className="w-full rounded-2xl border border-gray-200 py-5 pl-14 pr-5 text-lg outline-none focus:ring-4 focus:ring-blue-200 shadow-sm"
            />

            <FaSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
          </div>
        </div>
      </section>

      {/* SUPPORT OPTIONS */}
      <section className="px-6 md:px-16 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Support Options
            </h2>

            <p className="text-gray-600 text-lg">
              Choose the best way to contact our support team.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {supportCards.map((card, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition duration-300"
              >
                <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 text-2xl mb-6">
                  {card.icon}
                </div>

                <h3 className="text-2xl font-bold mb-3">{card.title}</h3>

                <p className="text-gray-600 mb-6">{card.description}</p>

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-gray-900">
                    {card.contact}
                  </span>

                  <FaArrowRight className="text-blue-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 md:px-16 py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-600 text-lg">
              Quick answers to common questions.
            </p>
          </div>

          <div className="space-y-5">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <h3 className="text-lg md:text-xl font-semibold">
                    {faq.question}
                  </h3>

                  <FaChevronDown
                    className={`transition duration-300 ${openFAQ === index ? "rotate-180" : ""
                      }`}
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-in-out ${openFAQ === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-gray-600 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-6 md:px-16 py-24">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[40px] p-10 md:p-16 text-white text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Still Need Help?
          </h2>

          <p className="text-blue-100 text-lg max-w-2xl mx-auto mb-10">
            Our team is ready to help you with your business, software, website,
            or digital project requirements.
          </p>
          
          <Link to="/contact">
            <button className="bg-white text-blue-700 font-semibold px-8 py-4 rounded-2xl hover:scale-105 transition duration-300">
              Contact Support
            </button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Help;