import { useState } from "react";
import {
    FiPlus,
    FiX,
    FiStar,
    FiUser,
    FiMessageSquare,
} from "react-icons/fi";
import '../../styles/testimonials.css'

const TestimonialsSection = () => {
    const [showForm, setShowForm] = useState(false);

    const [testimonials, setTestimonials] = useState([
        {
            name: "James Walker",
            role: "Startup Founder",
            message:
                "dUpwork delivered our platform faster than expected. Their communication and execution were excellent.",
        },
        {
            name: "Sophia Lee",
            role: "Business Owner",
            message:
                "Professional team with strong development skills. The entire workflow felt smooth and reliable.",
        },
        {
            name: "Michael Brown",
            role: "Agency Client",
            message:
                "They handled our API integration and dashboard development perfectly. Highly recommended.",
        },
        {
            name: "Emma Johnson",
            role: "Product Manager",
            message:
                "Very responsive team. Their UI/UX work completely transformed our application experience.",
        },
        {
            name: "Daniel Smith",
            role: "CEO",
            message:
                "Affordable pricing with premium quality service. Exactly what modern businesses need.",
        },
        {
            name: "Olivia Martin",
            role: "Marketing Head",
            message:
                "The video editing and branding work was exceptional. Our campaign engagement increased massively.",
        },
        {
            name: "Noah Wilson",
            role: "Tech Entrepreneur",
            message:
                "Reliable developers with strong technical knowledge. Delivery was on time and professional.",
        },
        {
            name: "Ava Thompson",
            role: "Company Director",
            message:
                "From planning to deployment, the entire experience was seamless and efficient.",
        },
    ]);

    const [formData, setFormData] = useState({
        name: "",
        role: "",
        message: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (
            !formData.name ||
            !formData.role ||
            !formData.message
        )
            return;

        setTestimonials((prev) => [
            ...prev,
            {
                name: formData.name,
                role: formData.role,
                message: formData.message,
            },
        ]);

        setFormData({
            name: "",
            role: "",
            message: "",
        });

        setShowForm(false);
    };

    return (
        <section className="relative py-28 overflow-hidden bg-white">
            {/* HEADER */}
            <div className="max-w-7xl mx-auto px-6 mb-16">
                <div className="flex items-center justify-between flex-wrap gap-6">
                    <div>
                        <p className="text-blue-600 font-semibold mb-3 uppercase tracking-[4px]">
                            Testimonials
                        </p>

                        <h2 className="text-5xl font-bold text-gray-900 leading-tight">
                            What Our Clients Say
                        </h2>
                    </div>

                    {/* ADD BUTTON */}
                    <button
                        onClick={() => setShowForm(true)}
                        className="group flex items-center gap-3 bg-black text-white px-6 py-4 rounded-2xl hover:scale-105 duration-300"
                    >
                        <FiPlus className="text-xl group-hover:rotate-90 duration-300" />
                        Add Testimonial
                    </button>
                </div>
            </div>

            {/* SCROLLING TESTIMONIALS */}
            <div className="relative overflow-hidden">
                <div className="testimonial-track flex gap-6 w-max px-6">
                    {[...testimonials, ...testimonials].map((item, index) => (
                        <div
                            key={index}
                            className="w-[380px] shrink-0 bg-gray-50 border border-gray-200 rounded-3xl p-8 hover:bg-white hover:shadow-2xl duration-300"
                        >
                            {/* STARS */}
                            <div className="flex gap-1 mb-6 text-yellow-400">
                                {Array(5)
                                    .fill()
                                    .map((_, i) => (
                                        <FiStar key={i} fill="currentColor" />
                                    ))}
                            </div>

                            {/* MESSAGE */}
                            <p className="text-gray-600 leading-relaxed mb-8 text-[15px]">
                                {item.message}
                            </p>

                            {/* USER */}
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-black text-white flex items-center justify-center text-xl">
                                    <FiUser />
                                </div>

                                <div>
                                    <h4 className="font-bold text-gray-900">
                                        {item.name}
                                    </h4>

                                    <p className="text-sm text-gray-500">
                                        {item.role}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* POPUP FORM */}
            {showForm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
                    <div className="relative w-full max-w-2xl bg-white rounded-[32px] p-10 animate-popup">
                        {/* CLOSE BUTTON */}
                        <button
                            onClick={() => setShowForm(false)}
                            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-gray-100 hover:bg-black hover:text-white duration-300 flex items-center justify-center text-xl"
                        >
                            <FiX />
                        </button>

                        <div className="mb-10">
                            <h3 className="text-4xl font-bold text-gray-900 mb-3">
                                Share Your Experience
                            </h3>

                            <p className="text-gray-500">
                                Your feedback helps us improve our services and
                                build stronger trust with future clients.
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >
                            {/* NAME */}
                            <div>
                                <label className="text-sm font-semibold text-gray-700 block mb-3">
                                    Full Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            name: e.target.value,
                                        })
                                    }
                                    className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-black duration-300"
                                />
                            </div>

                            {/* ROLE */}
                            <div>
                                <label className="text-sm font-semibold text-gray-700 block mb-3">
                                    Your Position
                                </label>

                                <input
                                    type="text"
                                    placeholder="CEO, Founder, Manager..."
                                    value={formData.role}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            role: e.target.value,
                                        })
                                    }
                                    className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none focus:border-black duration-300"
                                />
                            </div>

                            {/* MESSAGE */}
                            <div>
                                <label className="text-sm font-semibold text-gray-700 block mb-3">
                                    Testimonial
                                </label>

                                <textarea
                                    rows="5"
                                    placeholder="Write your experience..."
                                    value={formData.message}
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            message: e.target.value,
                                        })
                                    }
                                    className="w-full border border-gray-200 rounded-2xl px-5 py-4 outline-none resize-none focus:border-black duration-300"
                                />
                            </div>

                            {/* BUTTON */}
                            <button
                                type="submit"
                                className="w-full bg-black text-white py-4 rounded-2xl font-semibold hover:scale-[1.02] duration-300 flex items-center justify-center gap-3"
                            >
                                <FiMessageSquare />
                                Submit Testimonial
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </section>
    );
};

export default TestimonialsSection;