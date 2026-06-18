import React from "react";
import { useNavigate } from "react-router-dom";

const Dashboard_card = React.memo(({ data = [] }) => {
    const navigate = useNavigate();
    if (!Array.isArray(data) || data.length === 0) {
        return (
            <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 text-center">
                <p className="text-slate-500">
                    No service requests found.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full space-y-4">
            {data.map((item) => (
                <div
                    key={item.request_number}
                    className="
                        rounded-2xl
                        border
                        border-slate-200
                        bg-white
                        p-4
                        sm:p-5
                        md:p-6
                        transition-shadow
                        duration-200
                    "
                >
                    <div className="flex items-center justify-between gap-4 w-full">

                        {/* Left Content */}
                        <div className="flex-1 pr-30">
                            <h3
                                className="
                                    text-base
                                    xl:text-3xl
                                    sm:text-lg
                                    md:text-xl
                                    font-bold
                                    text-slate-900
                                    truncate
                                "
                            >
                                {item.service_requests_form?.projectTitle ||
                                    "Untitled Project"}
                            </h3>

                            <p
                                className="
                                    mt-2
                                    text-sm
                                    text-slate-500
                                    leading-6
                                    line-clamp-4
                                "
                            >
                                {item.service_requests_form?.projectDescription ||
                                    "No description available"}
                            </p>

                            <div className="mt-4">
                                <button
                                    onClick={() => navigate(`/user/dashboard/project/${item.request_number}`)}
                                    className="
                                        rounded-lg
                                        bg-slate-900
                                        px-4
                                        py-2
                                        text-sm
                                        font-medium
                                        text-white
                                        transition-colors
                                        duration-200
                                        hover:bg-black
                                    "
                                >
                                    View Request
                                </button>
                            </div>
                        </div>

                        {/* Status */}
                        <div className="flex-shrink-0">
                            <span
                                className={`
                                    inline-flex
                                    items-center
                                    justify-center
                                    rounded-full
                                    border
                                    px-3
                                    py-1.5
                                    text-xs
                                    font-semibold
                                    whitespace-nowrap
                                    ${item.status === "approved"
                                        ? "bg-green-50 text-green-700 border-green-200"
                                        : item.status === "pending"
                                            ? "bg-yellow-50 text-yellow-700 border-yellow-200"
                                            : item.status === "rejected"
                                                ? "bg-red-50 text-red-700 border-red-200"
                                                : "bg-blue-50 text-blue-700 border-blue-200"
                                    }
                                `}
                            >
                                {item.status}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
});

export default Dashboard_card;