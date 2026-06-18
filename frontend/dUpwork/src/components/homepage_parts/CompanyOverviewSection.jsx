import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function CompanyOverviewSection() {
    const sectionRef = useRef(null)

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo(
                '.fade-up',
                {
                    opacity: 0,
                    y: 80,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    stagger: 0.12,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 75%',
                    },
                }
            )

            gsap.to('.float-card', {
                y: -18,
                duration: 2,
                repeat: -1,
                yoyo: true,
                stagger: 0.2,
                ease: 'sine.inOut',
            })

            gsap.to('.rotate-circle', {
                rotate: 360,
                duration: 30,
                repeat: -1,
                ease: 'none',
            })
        }, sectionRef)

        return () => ctx.revert()
    }, [])

    return (
        <section
            ref={sectionRef}
            className="relative overflow-hidden bg-[#f7f9fc] py-24 sm:py-28 lg:py-36"
        >
            {/* background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 left-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-cyan-200/40 blur-3xl rounded-full"></div>

                <div className="absolute bottom-0 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-violet-200/40 blur-3xl rounded-full"></div>

                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:60px_60px]"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                {/* left side */}
                <div className="w-full">
                    <div className="fade-up inline-flex items-center gap-3 bg-white border border-slate-200 rounded-full px-5 py-3 shadow-sm">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>

                        <span className="text-xs sm:text-sm tracking-[0.25em] uppercase font-semibold text-slate-600">
                            Overview dUpwork
                        </span>
                    </div>

                    <div className="mt-8 sm:mt-10 overflow-hidden">
                        <h1 className="fade-up text-[2.8rem] leading-[0.95] sm:text-[4rem] lg:text-[5.5rem] font-black tracking-[-0.05em] text-slate-900">
                            Building
                            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500">
                            Businesses
                            </span>
                            of the Future
                        </h1>
                    </div>

                    <p className="fade-up mt-6 sm:mt-8 text-base sm:text-lg lg:text-xl leading-relaxed text-slate-500 max-w-2xl">
                        Development, AI systems, branding, automation, analytics,
                        operations, media production, cloud infrastructure and scalable
                        remote execution for modern businesses.
                    </p>

                    {/* services */}
                    <div className="mt-10 flex flex-wrap gap-3 sm:gap-4 max-w-3xl">
                        {[
                            'AI Systems',
                            'Full Stack Development',
                            'Automation',
                            'Cloud',
                            'Data Analytics',
                            'Branding',
                            'Analytics',
                            'Mobile Apps',
                            'Healthcare Analytics',
                            'Tech Support',
                            'Teaching & Mentorship',
                            'Career Coaching',
                            'API Development',
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="fade-up bg-white border border-slate-200 rounded-2xl px-4 sm:px-5 py-3 text-sm sm:text-base font-semibold text-slate-700 shadow-sm hover:shadow-lg transition-all duration-300"
                            >
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* right side */}
                <div className="relative h-[500px] sm:h-[650px] lg:h-[750px] w-full flex items-center justify-center">
                    {/* orbit */}
                    <div className="rotate-circle absolute w-[260px] sm:w-[450px] lg:w-[650px] h-[260px] sm:h-[450px] lg:h-[650px] border border-slate-300 rounded-full"></div>

                    <div className="rotate-circle absolute w-[180px] sm:w-[320px] lg:w-[500px] h-[180px] sm:h-[320px] lg:h-[500px] border border-dashed border-violet-300 rounded-full"></div>

                    {/* center */}
                    <div className="fade-up relative z-10 w-[180px] sm:w-[260px] lg:w-[340px] h-[180px] sm:h-[260px] lg:h-[340px] rounded-full bg-white border border-slate-200 shadow-[0_30px_80px_rgba(0,0,0,0.08)] flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-100 via-transparent to-cyan-100 opacity-70"></div>

                        <div className="relative z-10 w-[90px] sm:w-[130px] lg:w-[170px] h-[90px] sm:h-[130px] lg:h-[170px] rounded-[25px] lg:rounded-[40px] bg-gradient-to-br from-indigo-600 via-violet-500 to-cyan-400 shadow-[0_20px_60px_rgba(99,102,241,0.4)] rotate-12 flex items-center justify-center">
                            <div className="grid grid-cols-3 gap-2 sm:gap-3 rotate-[-12deg]">
                                {Array.from({ length: 9 }).map((_, i) => (
                                    <div
                                        key={i}
                                        className="w-2.5 sm:w-3 lg:w-4 h-2.5 sm:h-3 lg:h-4 rounded-sm bg-white"
                                    ></div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* floating cards */}
                    <div className="float-card fade-up absolute top-[8%] left-0 sm:left-[2%] lg:left-0 w-[150px] sm:w-[210px] lg:w-[240px] bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 lg:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                        <div className="w-10 sm:w-12 lg:w-14 h-10 sm:h-12 lg:h-14 rounded-2xl bg-gradient-to-br from-cyan-400 to-indigo-600">

                        </div>

                        <h3 className="mt-4 text-sm sm:text-lg lg:text-2xl font-black text-slate-900">
                            Digital Services
                        </h3>

                        <div className="mt-4 space-y-2">
                            <div className="h-2 rounded-full bg-indigo-100 w-full"></div>
                            <div className="h-2 rounded-full bg-violet-100 w-[70%]"></div>
                        </div>
                    </div>

                    <div className="float-card fade-up absolute top-[10%] right-0 sm:right-[2%] lg:right-0 w-[150px] sm:w-[210px] lg:w-[240px] bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 lg:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                        <p className="text-xs sm:text-sm text-slate-400 mb-4">
                            Live Systems
                        </p>

                        <div className="flex items-end gap-1 sm:gap-2 h-16 sm:h-20 lg:h-24">
                            {[35, 70, 95, 60, 100].map((h, i) => (
                                <div
                                    key={i}
                                    className="flex-1 rounded-t-xl bg-gradient-to-t from-indigo-600 to-cyan-400"
                                    style={{ height: `${h}%` }}
                                ></div>
                            ))}
                        </div>
                    </div>

                    <div className="float-card fade-up absolute bottom-[12%] left-[5%] sm:left-[10%] lg:left-[5%] w-[160px] sm:w-[220px] lg:w-[250px] bg-white border border-slate-200 rounded-3xl p-4 sm:p-5 lg:p-6 shadow-[0_20px_50px_rgba(0,0,0,0.08)]">
                        <h3 className="text-base sm:text-xl lg:text-2xl font-black text-slate-900">
                            Global Teams
                        </h3>

                        <p className="mt-2 text-sm sm:text-base text-slate-500">
                            Working hard for your business.
                        </p>
                    </div>

                    <div className="float-card fade-up absolute bottom-[2%] right-[2%] sm:right-[8%] lg:right-[2%] w-[170px] sm:w-[240px] lg:w-[270px] bg-slate-900 rounded-3xl p-5 sm:p-6 lg:p-7 shadow-[0_20px_70px_rgba(0,0,0,0.25)] text-white">
                        <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-slate-400">
                            dUpwork
                        </p>

                        <h2 className="mt-3 text-3xl sm:text-5xl font-black">
                            24/7
                        </h2>

                        <p className="mt-3 text-xs sm:text-sm lg:text-base text-slate-300 leading-relaxed">
                            We are are available all the to support your business needs, across all timezones.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    )
}
