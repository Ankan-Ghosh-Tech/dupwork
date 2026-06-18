import { useEffect } from "react";
import HeroSlider_solutionsPage from "../../components/imageSlider/imageSlider";
import TechnologyStack from "../../components/Solution_page/TechnologyStack";
import {solutions} from '../../json/solutions.json';





export default function Solutions() {
  useEffect(() => {
    document.title = "Solutions we provide";
  }, []);


  const process = [
    {
      step: "01",
      title: "Requirement Analysis",
      text: "We understand your business goals, project scope, and technical requirements before execution.",
    },
    {
      step: "02",
      title: "Planning & Strategy",
      text: "Our experts create a strategic roadmap with timelines, technologies, and execution methods.",
    },
    {
      step: "03",
      title: "Development & Execution",
      text: "The project is developed with agile workflows, continuous testing, and transparent communication.",
    },
    {
      step: "04",
      title: "Launch & Support",
      text: "After deployment, we continue monitoring, maintaining, and improving the solution.",
    },
  ];

  return (
    <div className="bg-white text-gray-900 overflow-hidden">
      {/* HERO SECTION */}
      <HeroSlider_solutionsPage />

      {/* SOLUTIONS GRID */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-widest mb-4">
              Our Solutions
            </p>
            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              End-to-End Digital Services
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto text-lg leading-relaxed">
              dUpwork provides complete digital transformation solutions for
              businesses, startups, and individuals worldwide.
            </p>
          </div>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 border border-gray-200 
                hover:border-indigo-500 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-3xl mb-6">
                  {solution.icon}
                </div>

                <span className="text-sm font-semibold text-indigo-600 uppercase">
                  {solution.subtitle}
                </span>

                <h3 className="text-2xl font-bold mt-2 mb-4">
                  {solution.title}
                </h3>

                <p className="text-gray-600 leading-relaxed mb-6">
                  {solution.description}
                </p>

                <div className="mb-6">
                  <h4 className="font-semibold mb-3">
                    Services Included
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {solution.services.map((service, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-sm"
                      >
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3">
                    Business Outcomes
                  </h4>

                  <div className="space-y-2">
                    {solution.outcomes.map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-green-500"></div>
                        <span className="text-gray-700 text-sm">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-indigo-600 font-semibold uppercase tracking-widest mb-4">
              Work Process
            </p>

            <h2 className="text-4xl md:text-5xl font-bold mb-5">
              How We Deliver Solutions
            </h2>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8">
            {process.map((item, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 border border-gray-200 hover:shadow-xl transition-all"
              >
                <div className="text-5xl font-bold text-indigo-100 mb-6">
                  {item.step}
                </div>

                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>

                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}

      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-16">
            Industries We Serve
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              "Healthcare",
              "Finance",
              "Education",
              "E-commerce",
              "Real Estate",
              "Manufacturing",
              "Startups",
              "Marketing Agencies",
              "Technology"
            ].map((industry, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-8 text-center shadow-sm hover:shadow-lg transition"
              >
                <h3 className="text-xl font-semibold">
                  {industry}
                </h3>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* Process Section */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-20">
            Our Process
          </h2>

          <div className="grid lg:grid-cols-4 gap-8">

            {[
              {
                number: "01",
                title: "Discovery",
                desc: "Understand goals, requirements, and business challenges."
              },
              {
                number: "02",
                title: "Planning",
                desc: "Create roadmap, milestones, and project strategy."
              },
              {
                number: "03",
                title: "Execution",
                desc: "Develop, test, and continuously improve."
              },
              {
                number: "04",
                title: "Delivery",
                desc: "Launch solution and provide ongoing support."
              }
            ].map((step, index) => (
              <div
                key={index}
                className="relative p-8 rounded-3xl"
              >
                <span className="text-6xl font-bold text-indigo-100">
                  {step.number}
                </span>

                <h3 className="mt-4 text-2xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-gray-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Technology Stack */}

      <TechnologyStack />

      {/* success stories */}

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-center text-5xl font-bold mb-16">
            Success Stories
          </h2>

          <div className="grid lg:grid-cols-3 gap-8">

            {[
              {
                title: "E-Commerce Analytics Platform",
                result: "Increased sales visibility by 65%"
              },
              {
                title: "Healthcare Dashboard",
                result: "Reduced reporting time by 80%"
              },
              {
                title: "AI Customer Support Tool",
                result: "Improved response time by 70%"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-3xl overflow-hidden bg-gray-50"
              >
                <div className="h-56 bg-gray-200"></div>

                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-4">
                    {item.title}
                  </h3>

                  <p className="text-indigo-600 font-semibold">
                    {item.result}
                  </p>
                </div>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* STATS SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-[40px] p-12 text-white grid md:grid-cols-4 gap-10 text-center shadow-2xl">
            <div>
              <h3 className="text-5xl font-bold mb-3">120+</h3>
              <p className="text-lg opacity-90">Projects Completed</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold mb-3">50+</h3>
              <p className="text-lg opacity-90">Global Clients</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold mb-3">24/7</h3>
              <p className="text-lg opacity-90">Client Support</p>
            </div>

            <div>
              <h3 className="text-5xl font-bold mb-3">99%</h3>
              <p className="text-lg opacity-90">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 px-6 bg-gray-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-72 h-72 bg-indigo-600 rounded-full blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-500 rounded-full blur-3xl opacity-20"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <p className="uppercase tracking-[0.3em] text-indigo-400 font-semibold mb-5">
            Ready To Build?
          </p>

          <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-8">
            Let’s Build Your Next Digital Solution
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
            Partner with dUpwork to create scalable systems, powerful apps,
            intelligent automation, and impactful digital experiences.
          </p>

          <div className="flex flex-wrap justify-center gap-5">
            <button className="px-8 py-4 bg-white text-gray-900 rounded-2xl font-bold hover:scale-105 transition-all">
              Start a Project
            </button>

            <button className="px-8 py-4 border border-gray-600 rounded-2xl font-bold hover:border-white transition-all">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
