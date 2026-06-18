import {
    Mail,
    MessageSquare,
    CalendarDays,
} from "lucide-react";

export default function Contact_dashboard_card({ data }) {
    if (!data) {
        return (
            <div className="w-full rounded-3xl border border-gray-200 bg-white p-6 text-center">
                <p className="text-gray-500">
                    No contact request found.
                </p>
            </div>
        );
    }

    const formattedDate = data.created_at
        ? new Date(data.created_at).toLocaleString()
        : "Recently Submitted";

    return (
        <div className="w-full rounded-3xl bg-white border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
            {/* Main Content */}
            <div className="p-4 sm:p-6 lg:p-10">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Side */}
                    <div className="flex-1">
                        {/* User Info */}
                        <div>
                            <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-slate-900 break-words">
                                {data.full_name}
                            </h2>

                            <div className="flex items-start gap-3 mt-3 text-slate-500">
                                <Mail
                                    size={20}
                                    className="shrink-0 mt-0.5"
                                />

                                <span className="text-sm sm:text-base break-all">
                                    {data.contact_email}
                                </span>
                            </div>
                        </div>

                        {/* Contact Reason */}
                        <div className="mt-8 flex gap-3 sm:gap-5">
                            <div className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-blue-50 flex items-center justify-center shrink-0">
                                <MessageSquare
                                    size={22}
                                    className="text-blue-600"
                                />
                            </div>

                            <div className="min-w-0 flex-1">
                                <h4 className="uppercase tracking-wider text-slate-500 font-semibold text-xs sm:text-sm">
                                    Reason
                                </h4>

                                <p className="mt-3 text-gray-700 text-sm leading-7 break-words">
                                    {data.contact_reason}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="w-full lg:w-[300px] xl:w-[340px] lg:border-l border-gray-200 lg:pl-8">
                        {/* Status */}
                        <div className="flex justify-start lg:justify-end mb-6">
                            <div className="px-4 py-2 rounded-full bg-green-50 border border-green-200 flex items-center gap-2">
                                <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />

                                <span className="font-medium text-sm text-green-700">
                                    Pending
                                </span>
                            </div>
                        </div>

                        <InfoCard
                            icon={
                                <CalendarDays
                                    className="text-blue-500"
                                    size={22}
                                />
                            }
                            title="Submitted On"
                            value={formattedDate}
                        />
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="border-t border-gray-200 bg-gradient-to-r from-yellow-50 to-orange-50 px-4 sm:px-6 lg:px-10 py-4">
                <p className="text-yellow-800 text-sm sm:text-base font-medium text-center lg:text-left">
                    Our support team will respond within 45 minutes.
                </p>
            </div>
        </div>
    );
}

function InfoCard({ icon, title, value }) {
    return (
        <div className="flex gap-3 pb-5 border-b border-gray-200">
            <div className="h-12 w-12 rounded-xl bg-gray-50 flex items-center justify-center shrink-0">
                {icon}
            </div>

            <div className="min-w-0">
                <h5 className="uppercase tracking-wider text-slate-500 text-xs font-semibold">
                    {title}
                </h5>

                <p className="mt-2 text-sm sm:text-base text-slate-900 break-words">
                    {value}
                </p>
            </div>
        </div>
    );
}