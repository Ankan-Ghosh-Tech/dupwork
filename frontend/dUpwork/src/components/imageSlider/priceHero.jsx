// import React from "react";
import { ArrowRight } from "lucide-react";

const priceHero = () => {
    return (
        <section className="relative overflow-hidden bg-[#fafafa] min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto w-full px-6 lg:px-12 py-20">
                <div className="grid lg:grid-cols-2 gap-16 items-center">

                    {/* Left Content */}
                    <div>
                        <h1 className="text-6xl lg:text-7xl font-black leading-[1.05] text-black">
                            Unlock D
                            <span className="text-[#E9C44C]">oo</span>
                            rs to New
                            <br />
                            Opportunities
                        </h1>

                        <p className="mt-8 text-gray-500 text-lg max-w-lg leading-relaxed">
                            Discover countless opportunities and connect with top
                            employers. Start your journey toward a fulfilling career
                            today. Connect with employers who value your unique
                            talents and aspirations.
                        </p>

                        <button className="group mt-8 flex items-center gap-3 bg-[#E9C44C] hover:bg-[#ddb62e] transition-all px-7 py-4 rounded-full font-semibold">
                            Explore all Jobs

                            <div className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center">
                                <ArrowRight size={16} />
                            </div>
                        </button>

                        <div className="mt-24">
                            <p className="font-semibold text-gray-800">
                                # Trusted by over 50K+ users
                            </p>

                            <div className="flex gap-16 mt-8">
                                <div>
                                    <h3 className="text-5xl font-black">
                                        100<span className="text-[#E9C44C]">+</span>
                                    </h3>

                                    <p className="text-gray-500 mt-2">
                                        Wide range of industries
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-5xl font-black">
                                        25K<span className="text-[#E9C44C]">+</span>
                                    </h3>

                                    <p className="text-gray-500 mt-2">
                                        Found their dream jobs
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Content */}
                    <div className="relative h-[700px]">

                        {/* Top Center Person */}
                        <div className="absolute top-20 left-16 w-56 h-72 rounded-[80px] overflow-hidden bg-slate-200 shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e"
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Right Person */}
                        <div className="absolute top-24 right-0 w-52 h-80 rounded-[80px] overflow-hidden bg-green-300 shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d"
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Bottom Person */}
                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-56 h-80 rounded-[90px] overflow-hidden bg-[#F0BD56] shadow-xl">
                            <img
                                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d"
                                alt=""
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* Hiring Badge */}
                        <div className="absolute top-52 left-[55%] w-40 h-40 bg-black text-white rounded-[40px] rotate-[30deg] flex items-center justify-center shadow-xl">
                            <div className="-rotate-[30deg] text-center">
                                <div className="w-3 h-3 bg-white rounded-full mx-auto mb-3"></div>
                                <p className="font-bold">
                                    We are
                                    <br />
                                    hiring!
                                </p>
                            </div>
                        </div>

                        {/* Top Badge */}
                        <div className="absolute top-0 right-10 w-32 h-32 bg-white rounded-[35px] shadow-lg flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-xl">👋</div>
                                <p className="text-sm font-medium mt-2">
                                    I am looking
                                    <br />
                                    for a job
                                </p>
                            </div>
                        </div>

                        {/* Bottom Badge */}
                        <div className="absolute bottom-28 left-20 w-36 h-36 bg-white rounded-[35px] shadow-lg flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-xl">🔔</div>
                                <p className="font-medium mt-2">
                                    Personalized
                                    <br />
                                    jobs alert
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Decorative Curve */}
            <div className="absolute bottom-0 left-0 right-0 flex">
                <div className="h-20 bg-black w-1/2 rounded-tr-[80px]" />
                <div className="h-20 bg-black w-1/2 rounded-tl-[80px]" />
            </div>
        </section>
    );
}

export default priceHero;