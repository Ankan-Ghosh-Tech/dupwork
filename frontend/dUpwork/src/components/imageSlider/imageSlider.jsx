import { useEffect, useState } from "react";
import { Link } from 'react-router-dom';

const slides = [
    {
        type: "image",
        src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2370&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Transforming Ideas Into Digital Success",
        description:
            "Custom technology solutions designed to accelerate innovation, efficiency, and business growth.",
    },
    {
        type: "image",
        src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2370&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        title: "Elite Talent, On Demand",
        description:
            "Work with specialized teams in development, analytics, design, and digital production.",
    },
    {
        type: "image",
        src: "https://media.gettyimages.com/id/2167387228/photo/a-team-of-multiethnic-developers-is-meeting-to-discuss-the-data-analytics-of-marketing.jpg?s=612x612&w=0&k=20&c=_Mkno5w2YbOtBakjjinbeJuduAfMZP_AaH7MuKtGYJM=",
        title: "Powered By Data & Innovation",
        description:
            "Leverage modern tools and data intelligence to gain a competitive advantage in your market.",
    },
    {
        type: "image",
        src: "https://media.gettyimages.com/id/2166193832/photo/a-man-reviews-the-data-analysis-of-marketing-from-social-media-platforms.jpg?s=612x612&w=0&k=20&c=NjL1NEimAidJ_xcW5x8z6jq1qiHsIPXMNO20b5jJpRc=",
        title: "Your Vision, Our Execution",
        description:
            "Reliable project delivery backed by technical expertise, transparency, and measurable results.",
    },
];

const extendedSlides = [...slides, slides[0]];

export default function HeroSlider_solutionsPage() {
    const [current, setCurrent] = useState(0);
    const [transitionEnabled, setTransitionEnabled] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => prev + 1);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (current === slides.length) {
            const timeout = setTimeout(() => {
                setTransitionEnabled(false);
                setCurrent(0);

                setTimeout(() => {
                    setTransitionEnabled(true);
                }, 50);
            }, 700);

            return () => clearTimeout(timeout);
        }
    }, [current]);

    const nextSlide = () => {
        setCurrent((prev) => prev + 1);
    };

    const prevSlide = () => {
        if (current === 0) {
            setTransitionEnabled(false);
            setCurrent(slides.length - 1);

            setTimeout(() => {
                setTransitionEnabled(true);
            }, 50);
        } else {
            setCurrent((prev) => prev - 1);
        }
    };

    return (
        <section className="relative h-screen overflow-hidden bg-black">
            {/* Slider */}
            <div
                className={`flex h-full ${transitionEnabled
                    ? "transition-transform duration-700 ease-in-out"
                    : ""
                    }`}
                style={{
                    transform: `translateX(-${current * 100}%)`,
                }}
            >
                {extendedSlides.map((slide, index) => (
                    <div
                        key={index}
                        className="relative min-w-full h-full"
                    >
                        {slide.type === "image" ? (
                            <img
                                src={slide.src}
                                alt={slide.title}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <video
                                src={slide.src}
                                autoPlay
                                muted
                                loop
                                playsInline
                                className="w-full h-full object-cover"
                            />
                        )}

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                            <div className="max-w-4xl text-center px-6">
                                <h1 className="text-white text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                                    {slide.title}
                                </h1>

                                <p className="text-gray-200 text-lg md:text-xl max-w-2xl mx-auto">
                                    {slide.description}
                                </p>

                                <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                                    <Link to="/services">
                                        <button className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-semibold transition">
                                            Get Started
                                        </button>
                                    </Link>
                                    <Link to="/services">
                                        <button className="px-8 py-4 border border-white/30 bg-white/10 backdrop-blur text-white rounded-xl hover:bg-white/20 transition">
                                            Explore Services
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Previous */}
            <button
                onClick={prevSlide}
                className="absolute left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-2xl hover:bg-white/20 transition"
            >
                ❮
            </button>

            {/* Next */}
            <button
                onClick={nextSlide}
                className="absolute right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/10 backdrop-blur border border-white/20 text-white text-2xl hover:bg-white/20 transition"
            >
                ❯
            </button>

            {/* Dots */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-3 z-20">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`transition-all duration-300 rounded-full ${current % slides.length === index
                            ? "w-10 h-3 bg-white"
                            : "w-3 h-3 bg-white/40 hover:bg-white/70"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}