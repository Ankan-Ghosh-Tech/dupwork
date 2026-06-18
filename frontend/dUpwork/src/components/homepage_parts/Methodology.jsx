import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Methodology() {
    const sectionRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const cards = gsap.utils.toArray(".method-step");

            cards.forEach((card, index) => {
                gsap.fromTo(
                    card,
                    {
                        opacity: 0,
                        y: 120,
                        scale: 0.9,
                        filter: "blur(10px)",
                    },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        filter: "blur(0px)",
                        duration: 1.2,
                        ease: "power4.out",
                        delay: index * 0.15,

                        scrollTrigger: {
                            trigger: card,
                            start: "top 82%",
                            toggleActions: "play none none reverse",
                        },
                    }
                );
            });

            gsap.fromTo(
                ".timeline-line",
                {
                    height: "0%",
                },
                {
                    height: "100%",
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 70%",
                        end: "bottom 80%",
                        scrub: true,
                    },
                }
            );

            gsap.fromTo(
                ".mobile-methodology",
                {
                    scale: 0,
                    rotate: -180,
                },
                {
                    scale: 1,
                    rotate: 0,
                    duration: 1,
                    stagger: 0.2,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 75%",
                    },
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="py-24 bg-surface-container-lowest relative overflow-hidden"
            id="methodology"
        >
            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="font-headline font-extrabold text-4xl md:text-5xl text-black mb-4">
                        Our Methodology
                    </h2>

                    <p className="text-on-surface-variant max-w-2xl mx-auto text-lg">
                        A systematic approach to turning raw chaos into strategic
                        intelligence.
                    </p>
                </div>

                <div className="relative">
                    {/* Animated Line */}
                    <div className="hidden md:flex absolute left-1/2 top-0 h-full w-[2px] bg-white/10 justify-center">
                        <div className="timeline-line w-full bg-gradient-to-b from-cyan-400 via-violet-400 to-cyan-400 origin-top"></div>
                    </div>

                    <div className="space-y-12 md:space-y-24">
                        {/* STEP 1 */}
                        <div className="method-step flex flex-col md:flex-row items-center gap-8 md:gap-0">
                            <div className="w-full md:w-1/2 md:pr-16 text-center md:text-right">
                                <div className="inline-block px-4 py-1 rounded-full bg-cyan-900/10 border border-cyan-800/20 text-cyan-600 font-bold text-xs uppercase mb-4">
                                    Step 01
                                </div>

                                <h3 className="font-bold text-2xl text-black mb-4">
                                    Submit Your Project Details
                                </h3>

                                <p className="text-gray-400 text-xs leading-relaxed">
                                    We analyze your existing data sources, identify gaps, and
                                    evaluate data quality to build a strong foundation.
                                </p>
                            </div>

                            <div className="relative flex items-center justify-center z-10">
                                <div className="mobile-methodology w-14 h-14 rounded-full bg-[#0c0c0c] border-2 border-cyan-400 flex items-center justify-center text-white font-bold shadow-[0_0_30px_rgba(0,255,255,0.4)]">
                                    1
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 hidden md:block"></div>
                        </div>

                        {/* STEP 2 */}
                        <div className="method-step flex flex-col md:flex-row items-center gap-8 md:gap-0">
                            <div className="w-full md:w-1/2 hidden md:block"></div>

                            <div className="relative flex items-center justify-center z-10">
                                <div className="mobile-methodology w-14 h-14 rounded-full bg-[#0c0c0c] border-2 border-violet-800 flex items-center justify-center text-white font-bold shadow-[0_0_30px_rgba(168,85,247,0.4)]">
                                    2
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 md:pl-16 text-center md:text-left">
                                <div className="inline-block px-4 py-1 rounded-full bg-violet-500/10 border border-violet-400/20 text-violet-300 font-bold text-xs uppercase mb-4">
                                    Step 02
                                </div>

                                <h3 className="font-bold text-2xl text-black mb-4">
                                    We Analyze Requirements & Prepare Data
                                </h3>

                                <p className="text-gray-400 text-xs leading-relaxed">
                                    We build scalable pipelines and transform raw data into
                                    optimized structures for analysis.
                                </p>
                            </div>
                        </div>

                        {/* STEP 3 */}
                        <div className="method-step flex flex-col md:flex-row items-center gap-8 md:gap-0">
                            <div className="w-full md:w-1/2 md:pr-16 text-center md:text-right">
                                <div className="inline-block px-4 py-1 rounded-full bg-pink-500/10 border border-pink-400/20 text-pink-300 font-bold text-xs uppercase mb-4">
                                    Step 03
                                </div>

                                <h3 className="font-bold text-2xl text-black mb-4">
                                   Our Team Starts Working On The Project
                                </h3>

                                <p className="text-gray-400 text-xs leading-relaxed">
                                    Our team applies predictive analytics and machine learning to
                                    generate intelligent business insights.
                                </p>
                            </div>

                            <div className="relative flex items-center justify-center z-10">
                                <div className="mobile-methodology w-14 h-14 rounded-full bg-[#0c0c0c] border-2 border-pink-400 flex items-center justify-center text-white font-bold shadow-[0_0_30px_rgba(244,114,182,0.4)]">
                                    3
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 hidden md:block"></div>
                        </div>

                        {/* STEP 4 */}
                        <div className="method-step flex flex-col md:flex-row items-center gap-8 md:gap-0">
                            <div className="w-full md:w-1/2 hidden md:block"></div>

                            <div className="relative flex items-center justify-center z-10">
                                <div className="mobile-methodology w-14 h-14 rounded-full bg-[#0c0c0c] border-2 border-cyan-800 flex items-center justify-center text-white font-bold shadow-[0_0_30px_rgba(0,255,255,0.4)]">
                                    4
                                </div>
                            </div>

                            <div className="w-full md:w-1/2 md:pl-16 text-center md:text-left">
                                <div className="inline-block px-4 py-1 rounded-full bg-cyan-900/10 border border-cyan-600/20 text-cyan-700 font-bold text-xs uppercase mb-4">
                                    Step 04
                                </div>

                                <h3 className="font-bold text-2xl text-black mb-4">
                                    Delivery & Revisions 
                                </h3>

                                <p className="text-gray-400 text-xs leading-relaxed">
                                    Interactive dashboards and continuous optimization ensure
                                    smarter long-term business decisions.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}