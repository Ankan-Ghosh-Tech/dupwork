import servicesHero from '../../assets/videos/service-hero-section.mp4'
import { Service_cad, WhyChooseUs } from '../../components/common/Service_cad';
import { allServices_data } from '../../json/Services.json'
import Methodology from '../../components/homepage_parts/Methodology'
import '../../styles/services.css'
import TestimonialsSection from '../../components/homepage_parts/TestimonialsSection';
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  useEffect(() => {
    document.title = "Services";
  }, []);
  const servicesTitleRef = useRef(null);
  const servicesGridRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {

      // Services Title
      gsap.from(servicesTitleRef.current, {
        scrollTrigger: {
          trigger: servicesTitleRef.current,
          start: "top 85%",
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out",
      });

      // Service Cards
      gsap.fromTo(
        ".service-card",
        {
          opacity: 0,
          y: 100,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: servicesGridRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      // Why Choose Us
      gsap.from(".why-card", {
        scrollTrigger: {
          trigger: ".why-section",
          start: "top 75%",
        },
        opacity: 0,
        y: 80,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });

      // CTA
      gsap.from(ctaRef.current, {
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 80%",
        },
        opacity: 0,
        y: 100,
        duration: 1,
        ease: "power4.out",
      });

    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section>
        <main className="flex-grow">
          {/* <!-- Hero Section --> */}
          <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0">
              <video
                className="w-full h-full object-cover -scale-x-100"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src={servicesHero} type="video/mp4" />
              </video>

              {/* Shadow only on video */}
              <div className="absolute inset-0 bg-black/70"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
              <h1 className="text-4xl xl:text-8xl lg:text-6xl md:text-5xl sm:text-5xl font-bold uppercase tracking-normal text-white text-shadow-2xs space-y-2">
                Digital
                <span className="text-yellow-400 bg-red-600 px-5 rounded-xl">
                  Solutions
                </span>
                <br />
                <span className='text-white'>For Your </span>
                Business
              </h1>

              <p className="max-w-2xl mx-auto mt-6 text-sm md:text-xl text-white">
                Elevating global brands through strategic engineering and cinematic digital experiences.
              </p>
            </div>
          </section>
          {/* -- Services Section -- */}
          <section className="py-24 px-gutter bg-background m-8">
            <div
              ref={servicesTitleRef}
              className="max-w-container-max mx-auto">
              <div className="mb-16">
                <h2 className="xl:text-5xl xl:font-bold">
                  Precision Services
                </h2>
                <div className="w-12 h-1 bg-primary mt-4"></div>
              </div>
              {/* <!-- Detailed Grid Area --> */}
              <div
                ref={servicesGridRef}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                  allServices_data.map((services) => (
                    <Service_cad
                      key={services.title}
                      service={services}
                    />
                  ))
                }
              </div>
            </div>
          </section>

          {/* <!-- Why Choose Us Section --> */}

          <WhyChooseUs />

          {/* <!-- Our Process Section --> */}
          <section className="py-24 px-gutter bg-background overflow-hidden">
            <Methodology />
          </section>
          {/* <!-- Final CTA Section --> */}
          <section
            ref={ctaRef}
            className="py-24 px-gutter bg-blue-950 relative overflow-hidden">
            <div className="max-w-4xl mx-auto text-center relative z-10">
              <h2 className="font-headline-xl text-[48px] md:text-[56px] text-white font-bold mb-8 leading-tight">
                Ready to Start?
              </h2>
              <p className="text-xl text-white mb-12">
                Join hundreds of industry leaders who have trusted ProServe for their digital transformation. Let's build something exceptional together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-amber-50 hover:bg-amber-200 text-black font-label-bold text-label-bold px-10 py-4 rounded-full hover:bg-primary-fixed transition-colors shadow-lg">
                  Contact Our Experts
                </button>
                <button className="px-10 py-4 rounded-full text-white hover:shadow-md hover:bg-black hover:text-white transition-all text-c">
                  View Case Studies
                </button>
              </div>
            </div>
          </section>

          {/* <!-- Testimonials Section --> */}
          <section className="py-24 px-gutter bg-surface-container-low">
            <TestimonialsSection />
          </section>
        </main>
        {/* <!-- Footer --> */}

      </section>
    </>
  );
};

export default Services;