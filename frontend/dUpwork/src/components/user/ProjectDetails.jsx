import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../api/axios";
import {
    Clock3,
    BriefcaseBusiness,
    IndianRupee,
    User,
    Mail,
    Calendar,
    ArrowLeft,
} from "lucide-react";

const ProjectDetails = () => {
    const { requestNumber } = useParams();
    const navigate = useNavigate();

    const [project, setProject] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProject = async () => {
            try {
                const result = await axiosInstance.get(
                    `/user/dashboard/project/${requestNumber}`
                );

                setProject(result.data.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchProject();
    }, [requestNumber]);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-40">
                Loading...
            </div>
        );
    }

    if (!project) {
        return (
            <div className="text-center">
                Project not found
            </div>
        );
    }

    console.log(project);

    const statusStyles = {
        pending: "text-yellow-600",
        reviewing: "text-blue-500",
        approved: "text-green-600",
        rejected: "text-red-600",
        assigned: "text-purple-600",
        in_progress: "text-cyan-600",
        completed: "text-emerald-600",
        cancelled: "text-gray-500",
    };

    return (
        <div className="max-w-6xl mx-auto pb-10">

            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="
                    fixed
                    right-1
                    bottom-2
                    flex items-center gap-2
                    px-4 py-2 mb-8
                    rounded-xl border
                    hover:bg-gray-100
                    transition
                ">
                <ArrowLeft size={18} />
                Go Back
            </button>

            {/* Header */}
            <div className="pb-8">

                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

                    <div>

                        <h1 className="text-5xl font-bold capitalize text-gray-900">
                            {project.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-5 mt-5 text-gray-500">

                            <div className="flex items-center gap-2">
                                <BriefcaseBusiness size={18} />
                                <span>
                                    {project.service_requests_form?.projectType}
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <User size={18} />
                                <span>
                                    {project.service_requests_form?.clientType}
                                </span>
                            </div>

                            <div className="flex items-center gap-2">
                                <Clock3 size={18} />
                                <span>
                                    {project.service_requests_form?.projectDuration}
                                </span>
                            </div>

                        </div>

                    </div>

                    <div>

                        <span
                            className={`
                                px-4 py-2
                                rounded-full
                                font-semibold
                                border
                                capitalize
                                ${statusStyles[project.status]}
                            `}>
                            {project.status.replaceAll("_", " ")}
                        </span>

                    </div>

                </div>

            </div>

            {/* Description */}
            <section className="mt-10">

                <h2 className="text-3xl font-bold mb-6">
                    Summary
                </h2>

                <p className="text-lg leading-9 text-gray-700 whitespace-pre-wrap">
                    {project.description}
                </p>

            </section>

            {/* Information Grid */}
            <section className="grid md:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">

                <div className="shadow-sm rounded-2xl p-6">
                    <IndianRupee size={26} />

                    <h3 className="font-bold text-xl mt-4">
                        ₹ {project.budget}
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Project Budget
                    </p>
                </div>

                <div className="shadow-sm rounded-2xl p-6">
                    <Clock3 size={26} />

                    <h3 className="font-bold text-xl mt-4">
                        {project.service_requests_form?.projectDuration}
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Duration
                    </p>
                </div>

                <div className="shadow-sm rounded-2xl p-6">
                    <BriefcaseBusiness size={26} />

                    <h3 className="font-bold text-xl mt-4">
                        {project.service_requests_form?.Service?.Name}
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Service Type
                    </p>
                </div>

                <div className="shadow-sm rounded-2xl p-6">
                    <Calendar size={26} />

                    <h3 className="font-bold text-xl mt-4">
                        Request #{project.request_number}
                    </h3>

                    <p className="text-gray-500 mt-2">
                        Request Number
                    </p>
                </div>

            </section>

            {/* Skills */}
            <section className="mt-14">

                <h2 className="text-3xl font-bold mb-6">
                    Skills & Requirements
                </h2>

                <div className="flex flex-wrap gap-3">

                    {project.service_requests_form?.skillsRequired
                        ?.split(",")
                        ?.map((skill, index) => (
                            <span
                                key={index}
                                className="
                                    px-4 py-2
                                    rounded-full
                                    bg-gray-100
                                    text-gray-700
                                ">
                                {skill.trim()}
                            </span>
                        ))}

                </div>

            </section>

            {/* Client Information */}
            <section className="mt-14">

                <h2 className="text-3xl font-bold mb-6">
                    About The Client
                </h2>

                <div className="">

                    <div className="">

                        <div>

                            <p className="text-gray-500 mb-2">
                                Client Name
                            </p>

                            <h3 className="font-semibold text-lg">
                                {project.full_name}
                            </h3>

                        </div>

                        <div className="py-5">

                            <p className="text-gray-500 mb-2">
                                Email Address
                            </p>

                            <div className="flex items-center gap-2">

                                <Mail size={18} />

                                <h3 className="font-semibold text-lg break-all">
                                    {project.email}
                                </h3>

                            </div>

                        </div>

                        <div className="">

                            <p className="text-gray-500 mb-2">
                                Project Manager 
                            </p>

                            <div className="flex items-center gap-2">

                                <Mail size={18} />

                                <h3 className="font-semibold text-lg break-all">
                                    {project.service_requests_form.projectManagerName}
                                </h3>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default ProjectDetails;