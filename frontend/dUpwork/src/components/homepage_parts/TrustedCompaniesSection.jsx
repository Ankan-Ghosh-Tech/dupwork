import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import amricaHelthImg from '../../assets/images/americaHealth.jpeg';
import accentureImg from '../../assets/images/accenture-brand.png';
import bostonConsulting from '../../assets/images/Boston-Consulting-Group.png';
import britishairways from '../../assets/images/britishairways.jpg';
import DeloitteNewLogo from '../../assets/images/DeloitteNewLogo.png';
import unnamed_brand from '../../assets/images/unnamed-brand.jpg';
import zepCompani from '../../assets/images/zepCompani.jpeg';

gsap.registerPlugin(ScrollTrigger);

export default function TrustedCompaniesSection() {

    const sectionRef = useRef(null);
    const orbitRef = useRef(null);

    const logos = [
        accentureImg,
        amricaHelthImg,
        bostonConsulting,
        britishairways,
        DeloitteNewLogo,
        unnamed_brand,
        zepCompani,
    ];

    useEffect(() => {

        const ctx = gsap.context(() => {

            const items = gsap.utils.toArray(".orbit-logo");

            const radius =
                window.innerWidth < 640
                    ? 90
                    : window.innerWidth < 1024
                        ? 150
                        : 220;

            items.forEach((item, index) => {

                const angle = (index / items.length) * Math.PI * 2;

                gsap.set(item, {
                    x: Math.cos(angle) * radius,
                    y: Math.sin(angle) * radius,
                });

            });

            // ROTATE WHOLE ORBIT
            gsap.to(orbitRef.current, {
                rotation: 360,
                duration: 40,
                repeat: -1,
                ease: "none",
                transformOrigin: "center center",
            });

            // SECTION REVEAL
            gsap.from(".title-reveal", {
                y: 120,
                opacity: 0,
                duration: 1.2,
                stagger: 0.08,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 75%",
                }
            });

            gsap.from(".orbit-container", {
                scale: 0.7,
                opacity: 0,
                duration: 1.4,
                ease: "power4.out",
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%",
                }
            });

        }, sectionRef);

        return () => ctx.revert();

    }, []);

    return (

        <section
            ref={sectionRef}
            className="
                relative
                overflow-hidden
                w-full

                py-24
                sm:py-32
                lg:py-40

                bg-[#f7f8fc]
            "
        >

            {/* GRID */}
            <div
                className="
                    absolute inset-0
                    bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)]
                    bg-[size:70px_70px]
                "
            />

            {/* MAIN BLUR */}
            <div
                className="
                    absolute
                    left-1/2
                    top-1/2
                    -translate-x-1/2
                    -translate-y-1/2

                    w-[350px]
                    sm:w-[550px]
                    lg:w-[850px]

                    h-[350px]
                    sm:h-[550px]
                    lg:h-[850px]

                    rounded-full
                    bg-yellow-500/40
                    blur-[140px]
                    pointer-events-none
                "
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6">

                {/* TITLE */}
                <div className="text-center overflow-hidden">

                    <h2
                        className="
                            text-4xl
                            sm:text-6xl
                            lg:text-7xl

                            leading-[0.95]
                            tracking-[-0.05em]

                            font-black
                            text-black
                        "
                    >

                        <span className="title-reveal inline-block">
                            TRUSTED
                        </span>

                        <span className="title-reveal inline-block ml-4">
                            BY
                        </span>

                        <br />

                        <span className="title-reveal inline-block">
                            GLOBAL
                        </span>

                        <span
                            className="
                                title-reveal
                                inline-block
                                ml-4

                                text-transparent
                                bg-clip-text
                                bg-gradient-to-r
                                from-blue-600
                                via-violet-500
                                to-cyan-400
                            "
                        >
                            COMPANIES
                        </span>

                    </h2>

                    <p
                        className="
                            mt-8
                            max-w-2xl
                            mx-auto

                            text-gray-500
                            text-base
                            sm:text-lg
                            leading-relaxed
                        "
                    >
                        Enterprise-grade digital execution for development,
                        AI systems, analytics, automation, cloud operations,
                        branding and scalable modern infrastructure.
                    </p>

                </div>

                {/* ORBIT SECTION */}
                <div
                    className="
                        orbit-container
                        relative
                        w-full
                        min-h-[700px]
                        flex
                        items-center
                        justify-center
                    ">

                    {/* CENTER GLOW */}
                    <div
                        className="
                            absolute
                            w-[260px]
                            h-[260px]
                            rounded-full
                            bg-gradient-to-r
                            from-cyan-400/20
                            via-blue-500/20
                            to-violet-500/20
                            blur-[80px]
                        "/>

                    {/* ORBIT */}
                    <div
                        ref={orbitRef}
                        className="
                            relative
                            w-[220px]
                            h-[220px]
                            sm:w-[400px]
                            sm:h-[400px]
                            lg:w-[550px]
                            lg:h-[550px]
                        ">

                        {/* ORBIT RINGS */}
                        <div className="absolute inset-0 rounded-full border border-black/10" />

                        <div className="absolute inset-[15%] rounded-full border border-black/5" />

                        <div className="absolute inset-[30%] rounded-full border border-black/5" />

                        {/* LOGOS */}
                        {logos.map((logo, index) => (

                            <div
                                key={index}
                                className="
                                    orbit-logo
                                    group
                                    absolute
                                    left-1/2
                                    top-1/2
                                    w-[58px]
                                    h-[58px]
                                    sm:w-[72px]
                                    sm:h-[72px]
                                    lg:w-[86px]
                                    lg:h-[86px]
                                    -ml-[29px]
                                    -mt-[29px]
                                    sm:-ml-[36px]
                                    sm:-mt-[36px]
                                    lg:-ml-[43px]
                                    lg:-mt-[43px]
                                    rounded-[24px]
                                    bg-white/70
                                    backdrop-blur-2xl
                                    border border-white/60
                                    shadow-[0_15px_40px_rgba(0,0,0,0.08)]
                                    flex
                                    items-center
                                    justify-center
                                    transition-all
                                    duration-500
                                    hover:scale-110
                                    hover:-translate-y-1
                                    hover:bg-white
                                ">

                                {/* GLOW */}
                                <div
                                    className="
                                        absolute
                                        inset-0
                                        rounded-[24px]
                                        bg-gradient-to-br
                                        from-cyan-400/20
                                        via-blue-500/10
                                        to-violet-500/20
                                        opacity-0
                                        group-hover:opacity-100
                                        blur-xl
                                        transition-all
                                        duration-500
                                    "
                                />

                                {/* IMAGE */}
                                <img
                                    src={logo}
                                    alt="company logo"

                                    className="
                                        relative
                                        z-10
                                        object-cover
                                        opacity-70
                                        transition-all
                                        duration-500
                                        group-hover:grayscale-0
                                        group-hover:opacity-100
                                        rounded-[24px]
                                        group-hover:scale-105
                                    "
                                />

                            </div>

                        ))}

                    </div>

                </div>

            </div>

        </section>
    );
}