import { Link } from 'react-router-dom';

export default function ProjectsShowcase() {
    const projects = [
        {
            title: 'AI Data Analytics Dashboard',
            category: 'Data Science',
            description:
                'Advanced analytics dashboard with predictive insights, KPI tracking, and real-time business intelligence.',
            image:
                'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
            tags: ['Python', 'Machine Learning', 'Analytics'],
        },
        {
            title: 'Modern E-Commerce Platform',
            category: 'Web Development',
            description:
                'Scalable full-stack e-commerce application with payment integration and admin management.',
            image:
                'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop',
            tags: ['React', 'Node.js', 'MongoDB'],
        },
        {
            title: 'Mobile Fitness Application',
            category: 'App Development',
            description:
                'Cross-platform fitness tracking application with social engagement and AI recommendations.',
            image:
                'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200&auto=format&fit=crop',
            tags: ['Flutter', 'Firebase', 'UI/UX'],
        },
        {
            title: 'Professional Video Production',
            category: 'Video Editing',
            description:
                'High-end commercial editing project with cinematic transitions, color grading, and motion graphics.',
            image:
                'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop',
            tags: ['Premiere Pro', 'After Effects', 'Motion'],
        },
    ];

    return (
        <section className="relative overflow-hidden bg-white py-24">
            {/* Background Blur */}
            <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-blue-100 blur-3xl opacity-60" />
            <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-100 blur-3xl opacity-60" />

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
                {/* Header */}
                <div className="mb-16 text-center">
                    <span className="inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-5 py-2 text-sm font-semibold text-blue-600 shadow-sm">
                        Featured Projects
                    </span>

                    <h2 className="mt-6 text-4xl font-black leading-tight text-slate-900 md:text-6xl">
                        Work That Builds
                        <span className="block bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                            Business Growth
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
                        Explore some of the innovative digital solutions delivered by dUpwork across development, analytics, design, and creative services.
                    </p>
                </div>

                {/* Project Grid */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
                        >
                            {/* Image */}
                            <div className="relative h-72 overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                                <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-slate-800 backdrop-blur-md">
                                    {project.category}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="p-7">
                                <h3 className="text-2xl font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-600">
                                    {project.title}
                                </h3>

                                <p className="mt-4 leading-7 text-slate-600">
                                    {project.description}
                                </p>

                                {/* Tags */}
                                <div className="mt-6 flex flex-wrap gap-3">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={i}
                                            className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-blue-100 hover:text-blue-700"
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                {/* Button */}
                                <button className="mt-8 inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-blue-600 hover:shadow-lg">
                                    View Project

                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        strokeWidth={2}
                                        stroke="currentColor"
                                        className="h-5 w-5"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            d="M17.25 8.75L21 12m0 0l-3.75 3.25M21 12H3"
                                        />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <Link to="/our-work" className="mt-20 inline-block text-center">
                    <div className="mt-20 text-center">
                        <button className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-10 py-4 text-lg font-bold text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl">
                            Explore More Projects
                        </button>
                    </div>
                </Link>
            </div>
        </section>
    );
}
