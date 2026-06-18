import '../../styles/home.css'
import { Link } from 'react-router-dom';
import heroVideo from '../../assets/videos/hero-Section.mp4'
import {
  FiShield,
  FiTrendingUp,
  FiCpu,
  FiLayers,
  FiZap,
  FiUsers,
  FiDollarSign,
  FiMessageCircle,
} from "react-icons/fi";
import { useEffect } from 'react';
// import Service_cad from '../../components/common/Service_cad';
import Methodology from '../../components/homepage_parts/Methodology';
import CompanyOverviewSection from '../../components/homepage_parts/CompanyOverviewSection';
import TrustedCompaniesSection from '../../components/homepage_parts/TrustedCompaniesSection';
import ProjectsShowcase from '../../components/homepage_parts/ProjectsShowcase';
import TestimonialsSection from '../../components/homepage_parts/TestimonialsSection';
import CTASection from '../../components/homepage_parts/CTASection';
import FAQSection from '../../components/homepage_parts/FAQSection';
import { Service_cad } from '../../components/common/Service_cad';
// IMPORT ICONS


const appServices = [
   {
      "title": "Data Analysis",
      "icon" : "analytics",
      "serviceTypes": [
        "Business Intelligence",
        "Data Visualization",
        "Dashboard Development",
        "Predictive Analytics",
        "Data Cleaning",
        "Reporting & Insights"
      ]
    },
    {
      "title": "Development",
      "icon": "code",
      "serviceTypes": [
        "Web Development",
        "Mobile App Development",
        "API Development",
        "Frontend Development",
        "Backend Development",
        "Full Stack Development"
      ]
    },
    {
      "title": "Online Software Fix",
      "icon": "build",
      "serviceTypes": [
        "Bug Fixing",
        "Software Troubleshooting",
        "OS Setup",
        "Performance Optimization",
        "Remote Technical Support",
        "System Configuration"
      ]
    },
]


const Home = () => {
  useEffect(() => {
    document.title = "dUpwork | Home";
  }, []);

  const metrics = [
    {
      number: "250+",
      title: "Projects Delivered",
      description:
        "Successfully completed projects across development, analytics, and digital services.",
    },
    {
      number: "98%",
      title: "Client Satisfaction",
      description:
        "Maintaining long-term relationships through quality delivery and support.",
    },
    {
      number: "40+",
      title: "Expert Team Members",
      description:
        "Dedicated professionals in web, mobile, AI, editing, and data solutions.",
    },
    {
      number: "24/7",
      title: "Client Communication",
      description:
        "Fast responses and transparent updates throughout every project stage.",
    },
  ];

  return (
    <>
      <div className="w-full min-h-[120vh] pt-33 sm:pt-32 lg:pt-40 md:pt-40 overflow-hidden hero-section">
        {/* background videos */}
        <video autoPlay loop muted playsInline className="bg-video">
          <source src={heroVideo} type="video/mp4" />
        </video>


        {/* HERO CONTENT */}
        <div className="max-w-5xl mx-auto text-center xl:pt-10">

          <h1 className="
            text-4xl
            sm:text-4xl
            sm:px-10
            md:text-5xl
            md:px-10
            lg:text-6xl
            lg:px-10
            xl:text-6xl
            font-extrabold
            leading-tight
            tracking-tight
            text-shadow-2xs
          ">
            We Make
            <span className='text-blue-700'> Your </span>
            Business <br />
            <span className="bg-red-500 text-white px-4 rounded-sm">Impossible</span>
            to Ignore.
          </h1>

          <p className="
            mt-5
            px-10
            sm:mt-6
            sm:px-20
            text-xs
            sm:text-sm
            md:text-sm
            lg:text-sm
            text-gray-700
            leading-relaxed
            max-w-3xl
            mx-auto
          ">
            We build powerful digital solutions — from
            software and websites to AI and analytics — <span className='bg-green-600 px-2 text-white rounded-sm'>helping </span>
            businesses scale faster, operate smarter,
            and stand out in the digital world.
          </p>

          {/* BUTTONS */}
          <div className="
            flex
            sm:flex-row
            items-center
            justify-center
            gap-4
            mt-8
          ">
            <Link to="/services">
              <button
                type="button"
                className="
                px-6
                sm:px-7
                py-3
                rounded-2xl
                bg-green-500
                hover:bg-green-700
                text-black
                hover:text-white
                font-semibold
                text-sm
                sm:text-base
                hover:scale-105
                transition-all
                duration-300
              ">
                Get Started
              </button>
            </Link>

            <Link to="/careers">
              <button
                type="button"
                className="
                px-6
                sm:px-7
                py-3
                rounded-2xl
                bg-blue-500
                hover:bg-blue-700
                text-white
                font-semibold
                text-sm
                sm:text-base
                hover:scale-105
                transition-all
                duration-300
              ">
                Easy Apply
              </button>
            </Link>
          </div>
        </div>

        {/* CARDS */}
        <div
          className="
            max-w-7xl
            mx-auto
            mt-16
            sm:mt-20
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-6
            pt-32
          ">

          {/* CARD 1 */}
          <div
            className="
            bg-blue-100
            border
            border-blue-100
            rounded-3xl
            px-10
            lg:p-7
            shadow-sm
            hover:shadow-xl
            duration-300
          ">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-blue-100
                flex
                items-center
                justify-center
              ">
              <FiLayers className="text-2xl text-blue-600" />
            </div>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-bold
                mt-6
                text-gray-900
              ">
              Scalable Solutions
            </h3>

            <p
              className="
                mt-3
                text-sm
                sm:text-base
                text-gray-600
                leading-relaxed
              ">
              Custom-built digital solutions designed to scale with your business and
              optimize long-term growth.
            </p>
          </div>

          {/* CARD 2 */}
          <div
            className="
              bg-green-50
              border
              border-green-100
              rounded-3xl
              p-6
              lg:p-7
              shadow-sm
              hover:shadow-xl
              duration-300
            
            ">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-green-100
                flex
                items-center
                justify-center
              ">
              <FiTrendingUp className="text-2xl text-green-600" />
            </div>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-bold
                mt-6
                text-gray-900
              ">
              Faster Growth
            </h3>

            <p
              className="
                mt-3
                text-sm
                sm:text-base
                text-gray-600
                leading-relaxed
              ">
              High-performance platforms and modern user experiences built to increase
              engagement and conversions.
            </p>
          </div>

          {/* CARD 3 */}
          <div
            className="
              bg-purple-50
              border
              border-purple-100
              rounded-3xl
              p-6
              lg:p-7
              shadow-sm
              hover:shadow-xl
              duration-300
            ">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-purple-100
                flex
                items-center
                justify-center
              ">
              <FiShield className="text-2xl text-purple-600" />
            </div>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-bold
                mt-6
                text-gray-900
              ">
              Enterprise Security
            </h3>

            <p
              className="
                mt-3
                text-sm
                sm:text-base
                text-gray-600
                leading-relaxed
              ">
              Secure infrastructure and reliable systems that protect business data and
              ensure operational stability.
            </p>
          </div>

          {/* CARD 4 */}
          <div
            className="
              bg-orange-50
              border
              border-orange-100
              rounded-3xl
              p-6
              lg:p-7
              shadow-sm
              hover:shadow-xl
              duration-300
            ">
            <div
              className="
                w-14
                h-14
                rounded-2xl
                bg-orange-100
                flex
                items-center
                justify-center
              ">
              <FiCpu className="text-2xl text-orange-600" />
            </div>

            <h3
              className="
                text-xl
                sm:text-2xl
                font-bold
                mt-6
                text-gray-900
              ">
              Smart Automation
            </h3>

            <p
              className="
                mt-3
                text-sm
                sm:text-base
                text-gray-600
                leading-relaxed
              ">
              Intelligent automation workflows that reduce manual effort and improve
              overall productivity.
            </p>
          </div>
        </div>
      </div>



      {/* Trust section for the website. ..... */}

      <section className="trusted-companies pb-20">
        <TrustedCompaniesSection />
      </section>

      {/* our companies */}
      <section className="services-sections pt-20 pb-20">
        <div className="service-title-para text-center max-w-xl mx-auto mb-10 sm:px-10 px-10">
          <h2 className="services-title xl:text-5xl lg:text-5xl md:text-4xl sm:text-3xl text-3xl font-extrabold">
            Provide Services
          </h2>
          <p className="services-para-dis text-xs pt-3 text-sky-500">
            We deliver high-quality digital solutions for startups, businesses, and individuals.
          </p>
        </div>
          <Link to="/services" className='absolute right-15'>
            <button className='px-5 py-2 bg-blue-800 text-white rounded'>
              View All
            </button>
          </Link>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-14 pt-20">
          {appServices.map((service, index) => (
            <Service_cad
              key={index}
              service={service}
            />
          ))}
        </div>
      </section>

      {/* Who we do work our Methodology */}
      <section className="how-we-work pt-20 pb-20">
        <Methodology />
      </section>
      {/* Company overview */}
      <section className="company-overview">
        <CompanyOverviewSection />
      </section>



      {/* Why Choose Us Section */}
      <section
        id="why-choose-us"
        className="relative py-28 bg-[#0a0a0a] overflow-hidden"
      >
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/10 blur-3xl rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">

          {/* Heading */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <p className="inline-block px-4 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-5">
              WHY CHOOSE dUpwork
            </p>

            <h2 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              Built For Businesses <br />
              That Need Results
            </h2>

            <p className="mt-6 text-gray-400 text-lg leading-relaxed">
              We combine technical expertise, fast execution, and transparent
              communication to deliver high-quality digital solutions for startups,
              agencies, and enterprises.
            </p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">

            {/* Card 1 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-green-500/40 hover:bg-white/10 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 text-3xl mb-6 group-hover:scale-110 transition">
                <FiZap />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Fast Delivery
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Rapid development workflows and streamlined execution ensure your
                project launches on time without compromising quality.
              </p>
            </div>

            {/* Card 2 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-green-500/40 hover:bg-white/10 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 text-3xl mb-6 group-hover:scale-110 transition">
                <FiUsers />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Dedicated Teams
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Work with focused specialists including developers, analysts,
                designers, and editors tailored to your project needs.
              </p>
            </div>

            {/* Card 3 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-green-500/40 hover:bg-white/10 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 text-3xl mb-6 group-hover:scale-110 transition">
                <FiShield />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                NDA & Contracts
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Your business data and project details remain protected through secure
                agreements and professional confidentiality standards.
              </p>
            </div>

            {/* Card 4 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-green-500/40 hover:bg-white/10 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 text-3xl mb-6 group-hover:scale-110 transition">
                <FiDollarSign />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Affordable Pricing
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Flexible pricing models designed for startups, growing businesses,
                and enterprise-level projects without hidden costs.
              </p>
            </div>

            {/* Card 5 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-green-500/40 hover:bg-white/10 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 text-3xl mb-6 group-hover:scale-110 transition">
                <FiTrendingUp />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                Scalable Solutions
              </h3>

              <p className="text-gray-400 leading-relaxed">
                From MVPs to enterprise systems, our architecture and workflows scale
                alongside your business growth.
              </p>
            </div>

            {/* Card 6 */}
            <div className="group bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-green-500/40 hover:bg-white/10 transition-all duration-500">
              <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-400 text-3xl mb-6 group-hover:scale-110 transition">
                <FiMessageCircle />
              </div>

              <h3 className="text-2xl font-bold text-white mb-4">
                24/7 Communication
              </h3>

              <p className="text-gray-400 leading-relaxed">
                Stay updated anytime with transparent communication, progress reports,
                and continuous support throughout the project lifecycle.
              </p>
            </div>

          </div>
        </div>
      </section>



      {/* Metrics Section */}
      <section className="relative overflow-hidden bg-black py-24 text-white">
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-cyan-500/20 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-4 inline-block rounded-full border border-cyan-400/30 bg-cyan-500/10 px-4 py-1 text-sm font-medium text-cyan-300">
              Business Metrics
            </p>

            <h2 className="text-4xl font-bold leading-tight md:text-6xl">
              Trusted By Businesses
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Around The World
              </span>
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-400 md:text-lg">
              Delivering scalable digital solutions with measurable impact,
              transparent collaboration, and high-performance teams.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {metrics.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-cyan-500/10"
              >
                {/* Hover Glow */}
                <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl" />
                </div>

                <div className="relative z-10">
                  <h3 className="text-5xl font-extrabold text-cyan-400">
                    {item.number}
                  </h3>

                  <h4 className="mt-5 text-2xl font-semibold text-white">
                    {item.title}
                  </h4>

                  <p className="mt-4 leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* projects showcase */}
      <div className="projects-showcase">
        <ProjectsShowcase />
      </div>
      {/* testimonials */}
      <div className="testimonials-section">
        <TestimonialsSection />
      </div>

      <div className="cta-section">
        <CTASection />
      </div>

      <FAQSection />
    </>
  )
}

export default Home;