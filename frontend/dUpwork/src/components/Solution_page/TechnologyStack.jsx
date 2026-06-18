import {
    FaChartLine,
    FaBrain,
    FaCode,
    FaMobileAlt,
    FaLaptopCode,
    FaPlug,
    FaRobot,
    FaVideo,
    FaCamera,
    FaPalette,
    FaAws,
    FaMicrosoft,
} from "react-icons/fa";

import {
    SiPython,
    SiJavascript,
    SiTypescript,
    SiReact,
    SiNextdotjs,
    SiNodedotjs,
    SiExpress,
    SiTailwindcss,
    SiMongodb,
    SiPostgresql,
    SiMysql,
    SiFirebase,
    SiGooglecloud,
    SiTensorflow,
    SiPytorch,
    SiScikitlearn,
    SiJupyter,
    SiFigma,
    SiFlutter,
    SiKotlin,
    SiSwift,
    SiRedis,
} from "react-icons/si";


import { serviceTechnologies } from "./servicesTechnology";

const serviceIcons = {
    "Data Analytics": FaChartLine,
    "Data Science": FaBrain,
    "Web Development": FaLaptopCode,
    "Mobile App Development": FaMobileAlt,
    "Software Development": FaCode,
    "API Development": FaPlug,
    "AI & Machine Learning": FaRobot,
    "Video Editing": FaVideo,
    Photography: FaCamera,
    "UI/UX Design": FaPalette,
};

const techIcons = {
    Python: SiPython,
    JavaScript: SiJavascript,
    TypeScript: SiTypescript,

    React: SiReact,
    "Next.js": SiNextdotjs,
    "Node.js": SiNodedotjs,
    "Express.js": SiExpress,
    "Tailwind CSS": SiTailwindcss,

    MongoDB: SiMongodb,
    PostgreSQL: SiPostgresql,
    MySQL: SiMysql,
    Firebase: SiFirebase,
    Redis: SiRedis,

    AWS: FaAws,
    Azure: FaMicrosoft,
    "Google Cloud": SiGooglecloud,

    TensorFlow: SiTensorflow,
    PyTorch: SiPytorch,
    "Scikit-Learn": SiScikitlearn,

    Tableau: FaChartLine,
    "Power BI": FaChartLine,

    "Jupyter Notebook": SiJupyter,

    Figma: SiFigma,

    Flutter: SiFlutter,
    Kotlin: SiKotlin,
    Swift: SiSwift,
};

export default function TechnologyStack() {
    return (
        <section className="py-24 bg-gradient-to-b from-white via-slate-50 to-white">
            <div className="max-w-7xl mx-auto px-6">
                {/* Header */}
                <div className="text-center mb-20">
                    <span className="px-4 py-2 rounded-full bg-indigo-100 text-indigo-600 text-sm font-semibold">
                        Technology Stack
                    </span>

                    <h2 className="mt-6 text-5xl md:text-6xl font-bold text-slate-900">
                        Technologies We Use
                    </h2>

                    <p className="mt-6 text-lg text-slate-600 max-w-3xl mx-auto">
                        Modern tools, frameworks, software, databases and cloud
                        platforms powering every solution delivered by dUpwork.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid lg:grid-cols-2 gap-8">
                    {serviceTechnologies.map((service, index) => {
                        const Icon =
                            serviceIcons[service.title] || FaCode;

                        const categories = [
                            {
                                title: "Applications",
                                items: service.applications,
                            },
                            {
                                title: "Languages",
                                items: service.languages,
                            },
                            {
                                title: "Frameworks",
                                items: service.frameworks,
                            },
                            {
                                title: "Databases",
                                items: service.databases,
                            },
                            {
                                title: "Cloud & DevOps",
                                items: service.cloud,
                            },
                        ];

                        return (
                            <div
                                key={index}
                                className="
                                    relative
                                    overflow-hidden
                                    rounded-3xl
                                    border
                                    border-slate-200
                                    bg-white
                                    p-8
                                    hover:shadow-2xl
                                    hover:-translate-y-2
                                    transition-all
                                    duration-500
                                "
                            >
                                <div className="absolute top-0 left-0 h-1 w-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />

                                {/* Card Header */}
                                <div className="flex items-center gap-5 mb-8">
                                    <div className="h-16 w-16 rounded-2xl bg-indigo-50 flex items-center justify-center">
                                        <Icon className="text-3xl text-indigo-600" />
                                    </div>

                                    <h3 className="text-3xl font-bold text-slate-900">
                                        {service.title}
                                    </h3>
                                </div>

                                {/* Categories */}
                                <div className="space-y-8">
                                    {categories.map(
                                        (category) =>
                                            category.items?.length > 0 && (
                                                <div key={category.title}>
                                                    <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-slate-500">
                                                        {category.title}
                                                    </h4>

                                                    <div className="flex flex-wrap gap-3">
                                                        {category.items.map(
                                                            (item, idx) => {
                                                                const TechIcon =
                                                                    techIcons[
                                                                    item
                                                                    ] ||
                                                                    FaCode;

                                                                return (
                                                                    <div
                                                                        key={
                                                                            idx
                                                                        }
                                                                        className="
                                                                            flex
                                                                            items-center
                                                                            gap-2
                                                                            rounded-xl
                                                                            bg-slate-100
                                                                            px-4
                                                                            py-2
                                                                            hover:bg-indigo-100
                                                                            transition
                                                                        "
                                                                    >
                                                                        <TechIcon className="text-indigo-600 text-lg" />

                                                                        <span className="text-sm font-medium text-slate-700">
                                                                            {
                                                                                item
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                );
                                                            }
                                                        )}
                                                    </div>
                                                </div>
                                            )
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}