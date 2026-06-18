import {
    Users,
    Building2,
    GraduationCap,
    Clock3,
    BadgeCheck,
    Briefcase,
    MapPin,
    CalendarDays,
    CircleDollarSign,
} from "lucide-react";

import axiosInstance from "../../api/axios";


export const Team_card = ({ teamMember, setAllTeamMembers, }) => {

    const deleteEmployee = async (id) => {
        try {
            await axiosInstance.delete(
                `/employee/delete/${id}`
            );

            setAllTeamMembers((prev) =>
                prev.filter((emp) => emp.id !== id)
            );
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div>
            <ul className="mt-12 divide-y">
                {teamMember.map((item, idx) => (
                    <li
                        key={idx}
                        className="py-5 flex items-start justify-between">
                        <div
                            className="flex gap-3">
                            <img
                                src={`${import.meta.env.VITE_BACKEND_URL_API}${item.image}`}
                                className="flex-none w-12 h-12 rounded-full"
                            />
                            <div>
                                <span className="block text-sm text-gray-100 font-semibold">
                                    {item.full_name}
                                </span>
                                <span className="block text-sm text-gray-400">
                                    {item.email}
                                </span>
                            </div>
                        </div>
                        <button
                            type="button"
                            className="text-gray-700 text-sm border rounded-lg px-3 py-2 duration-150 bg-white hover:bg-red-500 hover:text-white"
                            onClick={() =>
                                deleteEmployee(item.id)
                            }>
                            Fired
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    )
}



export const Jobpost_card_admin = ({ data, onDelete }) => {
    const formatDate = (date) => {
        if (!date) return "No Deadline";

        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    return (
        <div className="w-full flex justify-center py-5">
            <div className="w-full rounded-3xl bg-slate-800 border border-slate-700 p-8 transition-all hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/5">

                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">

                    <div>
                        <h2 className="text-3xl font-bold text-cyan-400">
                            {data.jobtitle || data.jobTitle}
                        </h2>

                        <p className="mt-4 text-slate-300 leading-relaxed">
                            {data.jobdescription || data.jobDescription}
                        </p>
                    </div>

                    <div>
                        <span
                            className={`px-4 py-2 rounded-full text-sm font-medium
                            ${data.hirestate === "Actively Hiring" ||
                                    data.hireState === "Actively Hiring"
                                    ? "bg-green-500/20 text-green-400"
                                    : data.hirestate === "Less Hiring" ||
                                        data.hireState === "Less Hiring"
                                        ? "bg-yellow-500/20 text-yellow-400"
                                        : "bg-blue-500/20 text-blue-400"
                                }`}
                        >
                            {data.hirestate || data.hireState}
                        </span>
                    </div>
                </div>

                {/* Main Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-8">

                    <div className="flex items-center gap-3 bg-slate-700/40 p-4 rounded-xl">
                        <Briefcase size={20} />
                        <div>
                            <p className="text-xs text-slate-400">
                                Job Type
                            </p>
                            <p className="text-white">
                                {data.jobtype || data.jobType}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-700/40 p-4 rounded-xl">
                        <Building2 size={20} />
                        <div>
                            <p className="text-xs text-slate-400">
                                Workplace
                            </p>
                            <p className="text-white">
                                {data.workplacetype || data.workplaceType}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-700/40 p-4 rounded-xl">
                        <MapPin size={20} />
                        <div>
                            <p className="text-xs text-slate-400">
                                Location
                            </p>
                            <p className="text-white">
                                {data.location || "Not Specified"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-700/40 p-4 rounded-xl">
                        <CircleDollarSign size={20} />
                        <div>
                            <p className="text-xs text-slate-400">
                                Salary / Stipend
                            </p>
                            <p className="text-green-400">
                                {data.stipendsalary ||
                                    data.stipendSalary ||
                                    "Negotiable"}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Secondary Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mt-5">

                    <div className="flex items-center gap-3 bg-slate-700/40 p-4 rounded-xl">
                        <GraduationCap size={20} />
                        <div>
                            <p className="text-xs text-slate-400">
                                Experience
                            </p>
                            <p className="text-white">
                                {data.experiencelevel ||
                                    data.experienceLevel ||
                                    "Not Specified"}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-700/40 p-4 rounded-xl">
                        <Users size={20} />
                        <div>
                            <p className="text-xs text-slate-400">
                                Vacancies
                            </p>
                            <p className="text-white">
                                {data.vacancies}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-700/40 p-4 rounded-xl">
                        <CalendarDays size={20} />
                        <div>
                            <p className="text-xs text-slate-400">
                                Deadline
                            </p>
                            <p className="text-white">
                                {formatDate(
                                    data.applicationdeadline ||
                                    data.applicationDeadline
                                )}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 bg-slate-700/40 p-4 rounded-xl">
                        <Clock3 size={20} />
                        <div>
                            <p className="text-xs text-slate-400">
                                Posted
                            </p>
                            <p className="text-white">
                                {formatDate(data.created_at)}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Skills */}
                <div className="mt-8">
                    <div className="flex items-center gap-2 mb-3">
                        <BadgeCheck
                            size={18}
                            className="text-cyan-400"
                        />
                        <h4 className="font-semibold text-white">
                            Required Skills
                        </h4>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {(
                            data.requiredskills ||
                            data.requiredSkills ||
                            []
                        ).map((skill, index) => (
                            <span
                                key={index}
                                className="px-4 py-2 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/20"
                            >
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="mt-8 flex flex-wrap gap-4">
                    <button
                        type="button"
                        onClick={() => onDelete(data.jobid)}
                        className="px-5 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600"
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
};