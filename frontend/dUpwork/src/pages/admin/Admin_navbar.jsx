import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import axiosInstance from '../../api/axios';
import { Link, useNavigate } from 'react-router-dom';
import iconLogo from '../../assets/icons/icon.png'
import { NavLink } from "react-router-dom";
import admin from '../../assets/images/admin.jpeg'

const navClass = ({ isActive }) =>
    `text-white/30 px-3 py-2 rounded-2xl
    ${isActive
        ? "bg-gray-800 text-white shadow-inner"
        : "text-gray-700 hover:bg-gray-950/50"
    }
`;

const today = new Date();
const formatted = new Intl.DateTimeFormat('en-US', {
  dateStyle: 'full'
}).format(today);

const navigation = [
    { name: 'Dashboard', href: '/admin-user/dashboard/82an2531fuc8k-an/admin-user/dashboard', current: false },
    { name: 'Team', href: '/admin-user/dashboard/82an2531fuc8k-an/admin-user/team-members', current: false },
    { name: 'Projects', href: '/admin-user/dashboard/82an2531fuc8k-an/admin-user/project-request', current: false },
    { name: 'Posted Jobs', href: '/admin-user/dashboard/82an2531fuc8k-an/admin-user/posted-jobs', current: false },
    { name: 'Carrier Consulting', href: '/admin-user/dashboard/82an2531fuc8k-an/admin-user/carrier-consulting', current: false },
]

export default function Admin_navbar() {
    const navigate = useNavigate();
    const logout = async () => {
        await axiosInstance.post(
            "/admin-logout"
        );

        navigate("/databydupwork/admin/login");
    };

    return (
        <Disclosure
            as="nav"
            className="absolute top-0 left-0 w-full bg-black/30 after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-white/10"
        >
            <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                <div className="relative flex h-16 items-center justify-between">
                    <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                        {/* Mobile menu button*/}
                        <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 
                        text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
                            <span className="absolute -inset-0.5" />
                            <span className="sr-only">Open main menu</span>
                            <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
                            <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
                        </DisclosureButton>
                    </div>
                    <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                        <div className="flex shrink-0 items-center">
                            <Link to="/">
                                <img
                                    alt="Your Company"
                                    src={iconLogo}
                                    className="h-8 w-auto"
                                />
                            </Link>
                        </div>
                        <div className="hidden sm:ml-6 sm:block">
                            <div className="flex space-x-4">
                                {navigation.map((item) => (
                                    <NavLink
                                        key={item.name}
                                        to={item.href}
                                        aria-current={item.current ? 'page' : undefined}
                                        className={navClass}
                                    >
                                        {item.name}
                                    </NavLink>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">

                        {/* Profile dropdown */}
                        <Menu as="div" className="relative ml-3">
                            <MenuButton className="relative flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">
                                <span className="absolute -inset-1.5" />
                                <span className="sr-only">Open user menu</span>
                                <img
                                    alt=""
                                    src={admin}
                                    className="size-8 rounded-full bg-gray-800 outline -outline-offset-1 outline-white/10"
                                />
                            </MenuButton>

                            <MenuItems
                                transition
                                className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-gray-800 py-1 outline -outline-offset-1 outline-white/10 transition data-closed:scale-95 data-closed:transform data-closed:opacity-0 data-enter:duration-100 data-enter:ease-out data-leave:duration-75 data-leave:ease-in"
                            >
                                <MenuItem>
                                    <a
                                        className="block px-4 py-2 text-sm text-green-300 data-focus:bg-white/5 data-focus:outline-hidden"
                                    >
                                        {
                                            formatted
                                        }
                                    </a>
                                </MenuItem>
                                <MenuItem>
                                    <a
                                        onClick={logout}
                                        className="block px-4 py-2 text-sm text-red-400 data-focus:bg-white/5 data-focus:outline-hidden"
                                    >
                                        Log out
                                    </a>
                                </MenuItem>
                            </MenuItems>
                        </Menu>
                    </div>
                </div>
            </div>

            <DisclosurePanel className="sm:hidden">
                <div className="space-y-1 px-2 pt-2 pb-3">
                    {navigation.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.href}
                            className={({ isActive }) =>
                                isActive
                                    ? "block rounded-md px-3 py-2 bg-gray-950/50 text-white"
                                    : "block rounded-md px-3 py-2 text-gray-300 hover:bg-white/5 hover:text-white"
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </div>
            </DisclosurePanel>
        </Disclosure>
    )
}
