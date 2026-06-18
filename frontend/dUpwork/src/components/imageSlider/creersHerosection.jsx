

const CareersHero = () => {
    return (
        <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-white via-slate-50 to-indigo-50 flex items-center justify-center px-6 pb-15 pt-35">

            {/* Decorative Blurs */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl"></div>

            {/* Floating Shapes */}
            <div className="absolute left-[12%] top-[28%] text-slate-300 text-6xl">
                ✦
            </div>

            <div className="absolute right-[12%] bottom-[28%] text-slate-300 text-5xl">
                ✦
            </div>

            {/* Floating Profile Images */}
            <div className="absolute top-40 left-20">
                <div className="w-14 h-14 rounded-full p-1 bg-gradient-to-r from-indigo-500 to-emerald-400">
                    <img
                        src="https://randomuser.me/api/portraits/women/44.jpg"
                        alt=""
                        className="w-full h-full rounded-full object-cover border-4 border-white"
                    />
                </div>
            </div>

            <div className="absolute bottom-22 left-17">
                <div className="w-25 h-35 rounded-[40px] overflow-hidden rotate-[-15deg] shadow-xl">
                    <img
                        src="https://randomuser.me/api/portraits/women/68.jpg"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            <div className="absolute top-30 right-24">
                <div className="w-28 h-35 rounded-[40px] overflow-hidden rotate-[15deg] shadow-xl">
                    <img
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt=""
                        className="w-full h-full object-cover"
                    />
                </div>
            </div>

            <div className="absolute bottom-28 right-24">
                <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-r from-indigo-500 to-purple-500">
                    <img
                        src="https://randomuser.me/api/portraits/women/25.jpg"
                        alt=""
                        className="w-full h-full rounded-full object-cover border-4 border-white"
                    />
                </div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-5xl text-center">

                <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-indigo-100 text-indigo-600 font-semibold mb-8">
                    Join The dUpwork Team
                </span>

                <h1 className="text-5xl md:text-7xl lg:text-7xl font-black leading-tight text-slate-900">
                    Find Your Next
                    <span className="block text-indigo-600">
                        Career Opportunity
                    </span>
                    Or Become One Of Our
                    <span className="inline-block ml-3 mt-3 px-6 py-1 bg-orange-300 rounded-2xl rotate-[-4deg]">
                        Top Employee
                    </span>
                </h1>

                <p className="mt-10 max-w-3xl mx-auto text-sm md:text-xl text-slate-600 leading-relaxed">
                    Work with startups, businesses, and global clients on impactful
                    projects. Build your skills, grow your career, and collaborate with a
                    team that values innovation, learning, and excellence.
                </p>

                <div className="flex flex-wrap justify-center gap-5 mt-12">
                    <a href="#job-openings">
                        <button className="px-8 py-4 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition">
                            Explore Careers
                        </button>
                    </a>
                </div>

                <div className="flex flex-wrap justify-center gap-10 mt-16">
                    <div>
                        <h3 className="text-3xl font-bold text-slate-900">20+</h3>
                        <p className="text-slate-500">Open Positions</p>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold text-slate-900">100%</h3>
                        <p className="text-slate-500">Remote Friendly</p>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold text-slate-900">10+</h3>
                        <p className="text-slate-500">Service Domains</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CareersHero;