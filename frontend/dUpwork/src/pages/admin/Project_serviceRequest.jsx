import {
    Calendar,
    CircleDollarSign,
    User,
    Mail,
    Briefcase,
    AlertTriangle,
    CheckCircle2,
} from "lucide-react";
import axiosInstance from "../../api/axios";

const statusColor = {
    pending: "bg-yellow-900/40 text-yellow-300 border border-yellow-700",
    reviewing: "bg-blue-900/40 text-blue-300 border border-blue-700",
    approved: "bg-green-900/40 text-green-300 border border-green-700",
    rejected: "bg-red-900/40 text-red-300 border border-red-700",
    assigned: "bg-purple-900/40 text-purple-300 border border-purple-700",
    in_progress: "bg-orange-900/40 text-orange-300 border border-orange-700",
    completed: "bg-green-900/40 text-green-300 border border-green-700",
    cancelled: "bg-gray-800 text-gray-300 border border-gray-700",
};

const priorityColor = {
    low: "bg-gray-800 text-gray-300 border border-gray-700",
    medium: "bg-blue-900/40 text-blue-300 border border-blue-700",
    high: "bg-orange-900/40 text-orange-300 border border-orange-700",
    urgent: "bg-red-900/40 text-red-300 border border-red-700",
};

export default function Project_serviceRequest({ data, setJobRequest }) {
    const handleApprove = async () => {
        try {
            const result = await axiosInstance.put(
                `/project-request/approve/${data.id}`
            );

            if (result.data.success) {
                setJobRequest((prev) =>
                    prev.map((item) =>
                        item.id === data.id
                            ? { ...item, status: "approved" }
                            : item
                    )
                );
            }
        } catch (error) {
            console.error(error);
        }
    };
    const handleReject = async () => {
        try {
            const result = await axiosInstance.delete(
                `/project-request/reject/${data.id}`
            );

            if (result.data.success) {
                setJobRequest((prev) =>
                    prev.filter((item) => item.id !== data.id)
                );
            }
        } catch (error) {
            console.error(error);
        }
    };
    return (
        <div className="w-full rounded-3xl border border-gray-800 bg-[#111827] text-white p-6 shadow-lg hover:shadow-2xl transition-all duration-300">

            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white capitalize">
                        {data.service_requests_form?.projectTitle || data.title}
                    </h2>

                    <p className="mt-2 text-gray-400">
                        {data.service_requests_form?.projectDescription ||
                            data.description}
                    </p>
                </div>

                <div className="flex flex-wrap gap-2">
                    <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor[data.status]
                            }`}
                    >
                        {data.status.replace("_", " ")}
                    </span>

                    <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${priorityColor[data.priority]
                            }`}
                    >
                        {data.priority}
                    </span>
                </div>
            </div>

            {/* Information Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
                <div className="flex items-center gap-3 bg-[#1F2937] p-4 rounded-2xl">
                    <User size={20} />
                    <div>
                        <p className="text-xs text-gray-400">Client</p>
                        <p className="font-semibold">{data.full_name}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-[#1F2937] p-4 rounded-2xl">
                    <Mail size={20} />
                    <div>
                        <p className="text-xs text-gray-400">Email</p>
                        <p className="font-semibold break-all">{data.email}</p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-[#1F2937] p-4 rounded-2xl">
                    <CircleDollarSign size={20} />
                    <div>
                        <p className="text-xs text-gray-400">Budget</p>
                        <p className="font-semibold">
                            ₹
                            {Number(
                                data.service_requests_form?.projectBudget || data.budget
                            ).toLocaleString()}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3 bg-[#1F2937] p-4 rounded-2xl">
                    <Calendar size={20} />
                    <div>
                        <p className="text-xs text-gray-400">Deadline</p>
                        <p className="font-semibold">
                            {new Date(data.deadline).toLocaleDateString("en-IN")}
                        </p>
                    </div>
                </div>
            </div>

            {/* Service Details */}
            <div className="grid lg:grid-cols-2 gap-6 mt-8">
                <div className="bg-[#1F2937] rounded-2xl p-5">
                    <div className="flex items-center gap-2 mb-4">
                        <Briefcase size={18} />
                        <h3 className="font-semibold text-white">
                            Service Information
                        </h3>
                    </div>

                    <div className="space-y-3">
                        <div>
                            <p className="text-xs text-gray-400">Service Type</p>
                            <p className="text-gray-200">
                                {data.service_requests_form?.Service?.Name ||
                                    "Not Specified"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400">Project Type</p>
                            <p className="text-gray-200">
                                {data.service_requests_form?.projectType || "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400">Client Type</p>
                            <p className="text-gray-200">
                                {data.service_requests_form?.clientType || "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400">Company Name</p>
                            <p className="text-gray-200">
                                {data.service_requests_form?.companyName || "N/A"}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-[#1F2937] rounded-2xl p-5">
                    <h3 className="font-semibold text-white mb-4">
                        Project Details
                    </h3>

                    <div className="space-y-3">
                        <div>
                            <p className="text-xs text-gray-400">Project Manager</p>
                            <p className="text-gray-200">
                                {data.service_requests_form?.projectManagerName || "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400">Project Duration</p>
                            <p className="text-gray-200">
                                {data.service_requests_form?.projectDuration || "N/A"}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-gray-400">Skills Required</p>

                            <div className="mt-2 flex flex-wrap gap-2">
                                <span className="px-3 py-1 rounded-full bg-indigo-900/40 text-indigo-300 border border-indigo-700 text-sm">
                                    {data.service_requests_form?.skillsRequired ||
                                        "No Skills"}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="mt-8 pt-5 border-t border-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <p className="text-sm text-gray-400">
                    Created:{" "}
                    {new Date(data.created_at).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </p>

                <div className="flex gap-4">
                    <button
                        onClick={handleApprove}
                        className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white flex items-center gap-2 transition">
                        <CheckCircle2 size={18} />
                        Approve
                    </button>

                    <button
                        onClick={handleReject}
                        className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white flex items-center gap-2 transition">
                        <AlertTriangle size={18} />
                        Reject
                    </button>
                </div>
            </div>
        </div>
    );
}