import { Link } from 'react-router-dom';
import { NavLink } from "react-router-dom";

const navClass = ({ isActive }) =>
    `
    px-5
    py-3
    rounded-full
    font-medium
    transition-all
    duration-300
    whitespace-nowrap
    ${isActive
        ? "bg-blue-500 text-white shadow-md"
        : "text-gray-700 hover:bg-gray-100"
    }
`;

export const Menu = () => {
    return (
        <div className="desktop-menu flex items-center text-sm">
            <NavLink to="/services" className={navClass}>
                Services
            </NavLink>

            <NavLink to="/solutions" className={navClass}>
                Solutions
            </NavLink>

            <NavLink to="/our-work" className={navClass}>
                Our Work
            </NavLink>

            <NavLink to="/pricing" className={navClass}>
                Pricing
            </NavLink>

            <NavLink to="/careers" className={navClass}>
                Careers
            </NavLink>

            <NavLink to="/blogs" className={navClass}>
                Challenge
            </NavLink>
        </div>
    );
};



export const Mobile_menu = () => {

    return (
        <>
            <div className="mobile-menu">
                <Link to="/services" className="menu-links">
                    Services
                </Link>
                <Link to="/solutions" className="menu-links">
                    Solutions
                </Link>
                <Link to="/our-work" className="menu-links">
                    Our Work
                </Link>
                <Link to="/pricing" className="menu-links">
                    Pricing
                </Link>
                <Link to="/careers" className="menu-links">
                    Careers
                </Link>
                <Link to="/blogs" className="menu-links">
                    Work Story
                </Link>
                <Link to="/login" className="menu-links">
                    Login
                </Link>
                <Link to="/signup" className="menu-links">
                    Signup
                </Link>
            </div>
        </>
    )
}



