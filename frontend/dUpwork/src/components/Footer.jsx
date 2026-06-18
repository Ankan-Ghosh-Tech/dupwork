import { Link } from "react-router-dom";
import {
    FaFacebookF,
    FaInstagram,
    FaLinkedinIn,
    FaXTwitter,
} from "react-icons/fa6";
import Logo from "./common/logo";

const Footer = () => {
    return (
        <footer className="bg-zinc-950 border-t border-zinc-800">
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-14">

                {/* Top Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

                    {/* Brand Info */}
                    <div>
                        <div>
                            <Logo size={120} />
                        </div>

                        <p className="mt-4 text-sm leading-7 text-zinc-300">
                            Delivering high-quality digital solutions including web
                            development, mobile apps, software engineering, data solutions,
                            and scalable business technology services.
                        </p>

                        {/* Social Icons */}
                        <div className="flex items-center gap-4 mt-6">
                            <a
                                href="/"
                                className="w-10 h-10 rounded-full bg-white border border-zinc-800 flex items-center justify-center hover:bg-gray-300 hover:text-black transition-all duration-300"
                            >
                                <FaFacebookF />
                            </a>

                            <a
                                href="/"
                                className="w-10 h-10 rounded-full bg-white border border-zinc-800 flex items-center justify-center hover:bg-gray-300 hover:text-black transition-all duration-300"
                            >
                                <FaInstagram />
                            </a>

                            <a
                                href="/"
                                className="w-10 h-10 rounded-full bg-white border border-zinc-800 flex items-center justify-center hover:bg-gray-300 hover:text-black transition-all duration-300"
                            >
                                <FaLinkedinIn />
                            </a>

                            <a
                                href="/"
                                className="w-10 h-10 rounded-full bg-white border border-zinc-800 flex items-center justify-center hover:bg-gray-300 hover:text-black transition-all duration-300"
                            >
                                <FaXTwitter />
                            </a>
                        </div>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-5">
                            Company
                        </h3>

                        <div className="flex text-zinc-300 flex-col gap-3 text-sm">
                            <Link
                                to="/about"
                                className="hover:text-white transition-colors duration-300"
                            >
                                About Us
                            </Link>

                            <Link
                                to="/blogs"
                                className="hover:text-white transition-colors duration-300"
                            >
                                Blogs
                            </Link>

                            <Link
                                to="/contact"
                                className="hover:text-white transition-colors duration-300"
                            >
                                Contact
                            </Link>

                            <Link
                                to="/help-center"
                                className="hover:text-white transition-colors duration-300"
                            >
                                Help Center
                            </Link>
                        </div>
                    </div>

                    {/* Legal Links */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-5">
                            Legal
                        </h3>

                        <div className="flex text-zinc-300 flex-col gap-3 text-sm">
                            <Link
                                to="/privacy-policy"
                                className="hover:text-white transition-colors duration-300"
                            >
                                Privacy Policy
                            </Link>

                            <Link
                                to="/disclaimer"
                                className="hover:text-white transition-colors duration-300"
                            >
                                Disclaimer
                            </Link>

                            <Link
                                to="/cancellation-policy"
                                className="hover:text-white transition-colors duration-300"
                            >
                                Cancellation Policy
                            </Link>

                            <Link
                                to="/data-protection-policy"
                                className="hover:text-white transition-colors duration-300"
                            >
                                Data Protection Policy
                            </Link>
                        </div>
                    </div>

                    {/* Contact / CTA */}
                    <div>
                        <h3 className="text-white text-lg font-semibold mb-5">
                            Let’s Work Together
                        </h3>

                        <p className="text-sm text-zinc-400 leading-7">
                            Looking for a reliable technology partner for your next project?
                            Contact us today and let’s build something impactful.
                        </p>

                        <Link
                            to="/contact"
                            className="inline-block mt-6 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition-all duration-300"
                            style={{color: "black"}}
                        >
                            Get In Touch
                        </Link>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="mt-14 pt-6 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">

                    <p className="text-sm text-zinc-500 text-center md:text-left">
                        © {new Date().getFullYear()} YourBusiness. All rights reserved.
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-zinc-500">
                        <Link
                            to="/privacy-policy"
                            className="hover:text-white transition-colors duration-300"
                        >
                            Privacy
                        </Link>

                        <Link
                            to="/disclaimer"
                            className="hover:text-white transition-colors duration-300"
                        >
                            Disclaimer
                        </Link>

                        <Link
                            to="/contact"
                            className="hover:text-white transition-colors duration-300"
                        >
                            Contact
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;