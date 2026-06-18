import { useEffect, useState } from "react";


import {
    Users,
    Briefcase,
    FileText,
    GraduationCap,
    IndianRupee
} from "lucide-react";
import axiosInstance from "../../api/axios";

const Admin_controllCenter = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);

    const getDashboard = async () => {
        try {
            const response = await axiosInstance.get(
                "/admin/dashboard"
            );

            setDashboard(response.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        document.title = "dUpwork | Admin Dashboard";
        /* eslint-disable react-hooks/set-state-in-effect */
        getDashboard();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center text-white text-2xl">
                Loading Dashboard...
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#020817] text-white p-8 pt-24">
            {/* Header */}
            <div className="flex justify-between items-start mb-10">
                <div>
                    <h1 className="text-5xl font-bold">
                        Dashboard
                    </h1>

                    <p className="text-gray-400 mt-2 text-xl">
                        Welcome back to dUpwork Admin Panel
                    </p>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-6 mb-8">

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                    <Users className="text-cyan-400 mb-4" size={32} />
                    <p className="text-gray-400">Total Users</p>
                    <h2 className="text-4xl font-bold mt-2">
                        {dashboard?.stats?.totalUsers || 0}
                    </h2>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                    <FileText className="text-yellow-400 mb-4" size={32} />
                    <p className="text-gray-400">Service Requests</p>
                    <h2 className="text-4xl font-bold mt-2">
                        {dashboard?.stats?.totalServiceRequests || 0}
                    </h2>

                    <p className="text-yellow-400 mt-3">
                        {dashboard?.stats?.pendingRequests || 0} Pending
                    </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                    <Briefcase className="text-purple-400 mb-4" size={32} />
                    <p className="text-gray-400">Job Posts</p>

                    <h2 className="text-4xl font-bold mt-2">
                        {dashboard?.stats?.totalJobs || 0}
                    </h2>

                    <p className="text-green-400 mt-3">
                        {dashboard?.stats?.pendingApplications || 0} Applications
                    </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                    <GraduationCap
                        className="text-blue-400 mb-4"
                        size={32}
                    />

                    <p className="text-gray-400">
                        Career Consulting
                    </p>

                    <h2 className="text-4xl font-bold mt-2">
                        {dashboard?.stats?.totalConsultations || 0}
                    </h2>

                    <p className="text-yellow-400 mt-3">
                        {dashboard?.stats?.pendingConsultations || 0} Pending
                    </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
                    <IndianRupee
                        className="text-green-400 mb-4"
                        size={32}
                    />

                    <p className="text-gray-400">
                        Revenue
                    </p>

                    <h2 className="text-4xl font-bold mt-2">
                        ₹{dashboard?.stats?.revenue || 0}
                    </h2>
                </div>

            </div>

            {/* Main Section */}
            <div className="grid xl:grid-cols-3 gap-8">

                {/* Recent Activity */}
                <div className="xl:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-8">

                    <div className="flex justify-between mb-8">
                        <h2 className="text-3xl font-bold">
                            Recent Service Requests
                        </h2>

                        <span className="text-blue-400">
                            Latest
                        </span>
                    </div>

                    <div className="space-y-6">

                        {dashboard?.recentActivities?.length > 0 ? (
                            dashboard.recentActivities.map((activity, index) => (
                                <div
                                    key={index}
                                    className="flex justify-between border-b border-slate-800 pb-4"
                                >
                                    <div>
                                        <h3 className="font-semibold text-lg">
                                            {activity.title}
                                        </h3>

                                        <p className="text-gray-400 capitalize">
                                            Status: {activity.status}
                                        </p>
                                    </div>

                                    <span className="text-gray-500 text-sm">
                                        {new Date(
                                            activity.created_at
                                        ).toLocaleDateString()}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">
                                No recent activity found.
                            </p>
                        )}

                    </div>
                </div>

                {/* Right Side */}
                <div className="space-y-6">

                    {/* Quick Stats */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

                        <h2 className="text-3xl font-bold mb-8">
                            Quick Stats
                        </h2>

                        <div className="space-y-6">

                            <div className="flex justify-between">
                                <span>Pending Requests</span>

                                <span>
                                    {dashboard?.stats?.pendingRequests || 0}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Pending Applications</span>

                                <span>
                                    {dashboard?.stats?.pendingApplications || 0}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Pending Consultations</span>

                                <span>
                                    {dashboard?.stats?.pendingConsultations || 0}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span>Employees</span>

                                <span>
                                    {dashboard?.stats?.totalEmployees || 0}
                                </span>
                            </div>

                        </div>

                    </div>

                    {/* Latest Consultations */}
                    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

                        <h2 className="text-2xl font-bold mb-6">
                            Latest Consultations
                        </h2>

                        <div className="space-y-4">

                            {dashboard?.latestConsultations?.length > 0 ? (
                                dashboard.latestConsultations.map(
                                    (item, index) => (
                                        <div
                                            key={index}
                                            className="flex justify-between"
                                        >
                                            <span>
                                                {item.title}
                                            </span>

                                            <span className="capitalize text-yellow-400">
                                                {item.booking_status}
                                            </span>
                                        </div>
                                    )
                                )
                            ) : (
                                <p className="text-gray-500">
                                    No consultations found.
                                </p>
                            )}

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin_controllCenter;