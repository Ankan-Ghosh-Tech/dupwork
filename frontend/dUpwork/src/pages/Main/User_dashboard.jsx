import { NavLink, Outlet } from "react-router-dom";
import {
    Briefcase,
    Bell,
    Send
} from "lucide-react";


export default function User_dashboard() {
    const menuItems = [
        {
            path: "/user/dashboard",
            label: "Projects",
            icon: <Briefcase size={20} />,
        },
        {
            path: "/user/dashboard/requests",
            label: "Requests",
            icon: <Send size={20} />,
        },
        {
            path: "/user/dashboard/notifications",
            label: "Notifications",
            icon: <Bell size={20} />,
        },
    ];



    return (
        <div className="flex flex-col md:flex-row min-h-screen pt-20">
            {/* Mobile Top Navigation */}
            <aside className="w-full md:w-72 bg-white/5 backdrop-blur-xl border-b md:border-r border-gray-200 p-3 md:p-6">
                <nav className="flex md:flex-col gap-2 md:gap-3 overflow-x-auto md:overflow-visible md:h-full md:pr-4">
                    {menuItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end={item.path === "/user/dashboard"}
                            className={({ isActive }) =>
                                `
                                flex items-center gap-2 md:gap-4
                                px-4 py-3 md:px-5 md:py-4
                                rounded-2xl
                                transition-all duration-300
                                ${isActive
                                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white"
                                    : "hover:bg-white/10"
                                }
                                `
                            }
                        >
                            {item.icon}
                            <span>{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-3 md:p-5 overflow-y-auto">
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-3xl min-h-[80vh] p-4 md:p-8">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}