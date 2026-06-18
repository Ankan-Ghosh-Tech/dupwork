import Work_hero from '../../assets/images/our-work-hero-img.png'

export default function Our_workHero() {
    return (
        <section className="relative bg-white min-h-screen overflow-hidden">
            {/* Top Navigation */}
            <div className="absolute top-10 left-1/2 -translate-x-1/2 flex gap-8 text-red-400">
                <div className="w-3 h-3 rounded-full border border-red-400"></div>
                <div className="w-3 h-3 rounded-full border border-red-400"></div>
                <div className="w-3 h-3 rounded-full border border-red-400"></div>
            </div>

            <div className="max-w-7xl mx-auto px-8 py-16 relative min-h-screen">

                {/* Large Typography */}
                <h1 className="absolute top-10 left-10 text-[8rem] leading-none font-serif text-black">
                    Regenerative
                </h1>

                <h1 className="absolute bottom-36 right-10 text-[8rem] leading-none font-serif text-black">
                    Medicine
                </h1>

                {/* 3D Artwork */}
                <div className="absolute inset-0 top-0 flex items-center justify-center">
                    <img
                        src={Work_hero}
                        alt="AI Hand"
                        className="w-[900px] object-contain"
                    />
                </div>

                {/* Play Button */}
                <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2">
                    <button className="w-20 h-20 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center">
                        <svg
                            width="28"
                            height="28"
                            fill="white"
                            viewBox="0 0 24 24"
                        >
                            <path d="M8 5v14l11-7z" />
                        </svg>
                    </button>
                </div>

                {/* Left Badge */}
                <div className="absolute left-10 bottom-52">
                    <span className="px-5 py-3 bg-black text-white rounded-full text-sm">
                        Tissue Engineering
                    </span>
                </div>

                {/* Right Menu */}
                <div className="absolute right-10 top-40 text-black font-medium">
                    Main Menu
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-12 left-[45%] grid grid-cols-2 gap-20 max-w-3xl text-gray-600 text-sm">
                    <p>
                        Through cutting-edge research and state-of-the-art
                        treatments, we are paving the way for breakthrough
                        therapies that offer hope to millions around the world.
                    </p>

                    <p>
                        Whether accelerating recovery from injury, rejuvenating
                        tissues and organs, or tackling chronic diseases, we are
                        bringing the power of regeneration to life.
                    </p>
                </div>
            </div>
        </section>
    );
}