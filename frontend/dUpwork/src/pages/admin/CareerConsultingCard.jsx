import {
    User,
    Mail,
    Phone,
    Clock,
    IndianRupee,
    CalendarDays,
} from "lucide-react";
import axiosInstance from "../../api/axios";

const CareerConsultingCard = ({ data, getBookings }) => {
    const getStatusColor = (status) => {
        switch (status) {
            case "confirmed":
                return "bg-green-500/20 text-green-400 border-green-500/30";

            case "completed":
                return "bg-blue-500/20 text-blue-400 border-blue-500/30";

            case "cancelled":
                return "bg-red-500/20 text-red-400 border-red-500/30";

            default:
                return "bg-yellow-500/20 text-yellow-400 border-yellow-500/30";
        }
    };

    const updateStatus = async (status) => {
        try {
            await axiosInstance.patch(
                `/admin/career-consulting/${data.id}/status`,
                { status }
            );

            getBookings();

        } catch (error) {
            console.error(error);
        }
    };


    return (
        <div className="w-full rounded-3xl border border-zinc-700 bg-zinc-900 p-6 shadow-lg hover:border-zinc-600 transition-all">
            {/* Header */}
            <div className="flex items-start justify-between mb-6">
                <div>
                    <h2 className="text-xl font-bold text-white">
                        {data.title}
                    </h2>

                    <p className="text-zinc-400 text-sm mt-1">
                        Career Consulting Session
                    </p>
                </div>

                <span
                    className={`px-3 py-1 rounded-full text-xs border font-medium capitalize ${getStatusColor(
                        data.booking_status
                    )}`}
                >
                    {data.booking_status}
                </span>
            </div>

            {/* Student Info */}
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <User size={18} className="text-zinc-400" />
                    <span className="text-zinc-200">
                        {data.full_name}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <Mail size={18} className="text-zinc-400" />
                    <span className="text-zinc-200">
                        {data.email}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <Phone size={18} className="text-zinc-400" />
                    <span className="text-zinc-200">
                        {data.phone_number}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <Clock size={18} className="text-zinc-400" />
                    <span className="text-zinc-200">
                        {data.duration_minutes} Minutes
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <IndianRupee size={18} className="text-zinc-400" />
                    <span className="text-zinc-200">
                        {data.price}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <CalendarDays size={18} className="text-zinc-400" />
                    <span className="text-zinc-200">
                        {new Date(data.booked_at).toLocaleDateString()}
                    </span>
                </div>
            </div>

            {/* Action Buttons */}
            {data.booking_status === "pending" && (
                <div className="flex gap-3 mt-6">
                    <button
                        onClick={() => updateStatus("confirmed")}
                        className="flex-1 rounded-xl bg-green-600 px-4 py-3 text-white font-medium hover:bg-green-700 transition"
                    >
                        Approve
                    </button>

                    <button
                        onClick={() => updateStatus("cancelled")}
                        className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-white font-medium hover:bg-red-700 transition"
                    >
                        Reject
                    </button>
                </div>
            )}
        </div>
    );
};

export default CareerConsultingCard;