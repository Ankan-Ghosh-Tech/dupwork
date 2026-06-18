// Work.jsx
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Database,
  Smartphone,
  Globe,
  BrainCircuit,
  BarChart3,
  Code2,
} from "lucide-react";
import { useEffect } from "react";
import Our_workHero from "../../components/imageSlider/ourworkHero";


const projects = [
  {
    id: 1,
    slug: "ai-healthcare-dashboard",
    title: "AI Healthcare Dashboard",
    category: "Data Analytics",
    description:
      "Healthcare analytics platform with AI-powered reporting and patient insights.",
    image:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=1400&auto=format&fit=crop",
    tech: ["React", "Node.js", "MongoDB"],
    icon: <BrainCircuit size={22} />,
  },
  {
    id: 2,
    slug: "ecommerce-mobile-app",
    title: "E-Commerce Mobile App",
    category: "Mobile Development",
    description:
      "Cross-platform shopping app with payment integration and real-time tracking.",
    image:
      "https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1400&auto=format&fit=crop",
    tech: ["React Native", "Firebase"],
    icon: <Smartphone size={22} />,
  },
  {
    id: 3,
    slug: "saas-management-system",
    title: "SaaS Management System",
    category: "Full Stack Development",
    description:
      "Enterprise-grade SaaS dashboard with analytics, billing, and team management.",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1400&auto=format&fit=crop",
    tech: ["React", "Express", "PostgreSQL"],
    icon: <Globe size={22} />,
  },
  {
    id: 4,
    slug: "financial-analytics-platform",
    title: "Financial Analytics Platform",
    category: "Data Science",
    description:
      "Real-time financial forecasting and investment analytics platform.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop",
    tech: ["Python", "TensorFlow", "FastAPI"],
    icon: <BarChart3 size={22} />,
  },
  {
    id: 5,
    slug: "cloud-api-system",
    title: "Cloud API Infrastructure",
    category: "API Development",
    description:
      "Scalable cloud API architecture handling millions of requests securely.",
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1400&auto=format&fit=crop",
    tech: ["Node.js", "Redis", "Docker"],
    icon: <Code2 size={22} />,
  },
  {
    id: 6,
    slug: "database-optimization",
    title: "Database Optimization",
    category: "Database Management",
    description:
      "Optimized enterprise database reducing query response times by 70%.",
    image:
      "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=1400&auto=format&fit=crop",
    tech: ["MongoDB", "MySQL", "AWS"],
    icon: <Database size={22} />,
  },
];

export default function Ourwork() {
  useEffect(() => {
    document.title = "Our Work";
  }, []);
  return (
    <div className="min-h-screen bg-white text-black pt-20">
      {/* HERO */}
      <Our_workHero />

      {/* PROJECT GRID */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* TITLE */}
          <div className="flex items-center justify-between mb-14 flex-wrap gap-4">
            <div>
              <h2 className="text-4xl font-black">Featured Projects</h2>
              <p className="text-gray-500 mt-3">
                Click on any project to view the full case study.
              </p>
            </div>

            <button className="border border-gray-300 px-5 py-3 rounded-xl hover:bg-black hover:text-white transition-all duration-300">
              View All Projects
            </button>
          </div>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                to={`/work/${project.slug}`}
                key={project.id}
                className="group bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-blue-500 transition-all duration-500 shadow-sm hover:shadow-2xl"
              >
                {/* IMAGE */}
                <div className="relative overflow-hidden h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all duration-500" />

                  <div className="absolute top-5 left-5">
                    <div className="bg-white/90 backdrop-blur-md p-3 rounded-2xl shadow-lg">
                      {project.icon}
                    </div>
                  </div>
                </div>

                {/* CONTENT */}
                <div className="p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-blue-600">
                      {project.category}
                    </span>

                    <ArrowRight
                      className="group-hover:translate-x-2 transition-all duration-300"
                      size={20}
                    />
                  </div>

                  <h3 className="text-2xl font-bold mt-4 group-hover:text-blue-600 transition-all duration-300">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mt-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* TECH STACK */}
                  <div className="flex flex-wrap gap-3 mt-6">
                    {project.tech.map((tech, index) => (
                      <span
                        key={index}
                        className="px-4 py-2 rounded-full bg-gray-100 text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* BUTTON */}
                  <div className="mt-8">
                    <button className="w-full py-4 rounded-2xl bg-black text-white font-semibold group-hover:bg-blue-600 transition-all duration-300">
                      View Case Study
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="bg-black text-white rounded-[40px] p-10 lg:p-20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500 rounded-full blur-[120px] opacity-30" />

            <div className="relative z-10 max-w-3xl">
              <h2 className="text-4xl lg:text-6xl font-black leading-tight">
                Have a project idea?
              </h2>

              <p className="mt-6 text-gray-300 text-lg leading-relaxed">
                Let dUpwork help you build scalable digital solutions for your
                business.
              </p>

              <div className="mt-10 flex flex-wrap gap-5">
                <button className="bg-white text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300">
                  Start a Project
                </button>

                <button className="border border-white/30 px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-black transition-all duration-300">
                  Contact Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}