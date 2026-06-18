import { useState } from "react";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqData = [
  {
    question: "What services does dUpwork provide?",
    answer:
      "We provide web development, mobile app development, software solutions, API integration, data analytics, AI solutions, UI/UX design, video editing, and many other digital services.",
  },
  {
    question: "How do I start a project with dUpwork?",
    answer:
      "You can contact us through the website, submit your project requirements, and our team will discuss pricing, timeline, and project execution with you.",
  },
  {
    question: "Do you provide NDA and contracts?",
    answer:
      "Yes. We provide secure agreements, NDA protection, and project contracts before starting any work.",
  },
  {
    question: "Can I hire a dedicated team?",
    answer:
      "Absolutely. You can hire dedicated developers, designers, analysts, or full project teams based on your requirements.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. We work with businesses and individuals globally and provide remote collaboration support.",
  },
];

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 bg-slate-50" id="faq">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-4">
            FAQ
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>

          <p className="mt-5 text-slate-600 text-lg max-w-2xl mx-auto">
            Find answers to common questions about our services,
            workflow, pricing, and project process.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-5">
          {faqData.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden transition-all duration-300"
              >
                {/* Question */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between text-left px-6 py-5"
                >
                  <h3 className="text-lg md:text-xl font-semibold text-slate-900">
                    {faq.question}
                  </h3>

                  <div className="ml-4 flex-shrink-0">
                    {isOpen ? (
                      <FiMinus className="text-slate-700" size={22} />
                    ) : (
                      <FiPlus className="text-slate-700" size={22} />
                    )}
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 text-slate-600 leading-relaxed">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQSection;