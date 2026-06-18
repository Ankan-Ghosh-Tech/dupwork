import { FiArrowRight, FiCheckCircle } from "react-icons/fi";

const CTASection = () => {
    return (
        <section className="relative overflow-hidden py-24 bg-white">

            {/* Background Glow */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
            <div className="absolute bottom-0 right-0 w-72 h-72 bg-cyan-100 rounded-full blur-3xl opacity-40"></div>

            <div className="relative max-w-7xl mx-auto px-6 lg:px-12">

                <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-[40px] p-10 md:p-16 shadow-2xl border border-slate-700 overflow-hidden relative">

                    {/* Decorative Gradient */}
                    <div className="absolute -top-20 -right-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

                    <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">

                        {/* Left Content */}
                        <div>
                            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-cyan-300 text-sm font-medium border border-white/10 mb-6">
                                <FiCheckCircle />
                                Trusted Digital Solutions Partner
                            </span>

                            <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                                Ready to Build Your Next
                                <span className="text-cyan-400"> Digital Project?</span>
                            </h2>

                            <p className="mt-6 text-slate-300 text-lg leading-relaxed max-w-2xl">
                                From web development and mobile apps to AI solutions,
                                analytics, video editing, and scalable business systems —
                                dUpwork helps businesses launch faster with expert teams.
                            </p>

                            {/* Features */}
                            <div className="mt-8 grid sm:grid-cols-2 gap-4">
                                {[
                                    "Fast Delivery",
                                    "Dedicated Experts",
                                    "Affordable Pricing",
                                    "24/7 Communication",
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 text-slate-200"
                                    >
                                        <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                                            <FiCheckCircle size={14} />
                                        </div>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right Side CTA Card */}
                        <div className="relative">
                            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-200">

                                <h3 className="text-2xl font-bold text-slate-900">
                                    Start Your Project Today
                                </h3>

                                <p className="mt-3 text-slate-600 leading-relaxed">
                                    Tell us what you need. Our team will analyze your
                                    requirements and connect you with the right experts.
                                </p>

                                {/* Buttons */}
                                <div className="mt-8 flex flex-col sm:flex-row gap-4">

                                    <button className="group flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-900 text-white font-semibold hover:bg-slate-800 transition-all duration-300">
                                        Get Started
                                        <FiArrowRight className="group-hover:translate-x-1 transition-transform duration-300" />
                                    </button>

                                    <button className="px-6 py-4 rounded-2xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-100 transition-all duration-300">
                                        Book Consultation
                                    </button>
                                </div>

                                {/* Small Note */}
                                <p className="mt-6 text-sm text-slate-500">
                                    No hidden charges. NDA & secure contracts available.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTASection;