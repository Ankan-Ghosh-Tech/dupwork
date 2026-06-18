import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaXmark } from "react-icons/fa6";

import { Login_btn, Signup_btn } from "./common/buttons";
import Logo from "./common/logo";
import { Menu } from "./common/menu";
import { UseAuth } from "../context/AuthContext";
import UserAvatar from "./user/UserAvatar";

const Navbar = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  // LOCK BODY SCROLL
  useEffect(() => {
    document.body.style.overflow = mobileMenu ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [mobileMenu]);

  // USER login or signup yet
  const {user} = UseAuth();
  return (
    <>
      {/* NAVBAR */}
      <nav className="absolute top-0 left-0 w-full z-50 px-8 py-3">
        <div className="flex items-center justify-between">
          {/* LEFT SIDE */}
          <div className="flex items-center gap-4">
            {/* MOBILE MENU BUTTON */}
            <button onClick={() => setMobileMenu(true)} className="min-[1110px]:hidden text-2xl text-black z-[70]" >
              <FaBars />
            </button>

            {/* LOGO */}
            <div className="z-[70]">
              <Logo size={100} />
            </div>
          </div>

          {/* DESKTOP MENU */}
          <div
            className="
              hidden
              min-[1110px]:flex
              items-center
              bg-white
              rounded-full
              shadow-lg
              border
              border-gray-100
            ">
            <Menu />
          </div>

          {/* DESKTOP BUTTONS */}
          <div className="hidden min-[1110px]:flex gap-7">
            {
              user ?
              <UserAvatar user={user} />
              :
              <>
                <Login_btn />
                <Signup_btn />
              </>
            }
          </div>

          {/* MOBILE LOGIN */}
          {
            user ?
              <div className="min-[1110px]:hidden z-[70] mobile-login-btn px-4 py-1 rounded-md">
                <UserAvatar user={user} />
              </div>
              :
              <div className="min-[1110px]:hidden z-[70] bg-black mobile-login-btn px-4 py-1 rounded-md">
                <Login_btn />
              </div>
          }
        </div>
      </nav>

      {/* OVERLAY */}
      <div onClick={() => setMobileMenu(false)} className={`fixed inset-0 bg-black/50 z-[55] min-[1110px]:hidden transition-opacity duration-200 ${mobileMenu
        ? "opacity-100 pointer-events-auto"
        : "opacity-0 pointer-events-none"
        }`}
      />

      {/* SIDEBAR */}
      <div className={`fixed top-0 left-0 h-screen w-[70%] max-w-[320px] bg-white z-[60] shadow-2xl min-[1110px]:hidden transition-transform duration-200 ${mobileMenu
        ? "translate-x-0"
        : "-translate-x-full"
        }`}
        style={{
          willChange: "transform",
        }}>

        {/* TOP */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <Logo size={110} />
          <button onClick={() => setMobileMenu(false)} className="text-3xl text-black" >
            <FaXmark />
          </button>
        </div>

        {/* LINKS */}
        <div className="flex flex-col gap-6 px-6 pt-10 text-lg">

          <Link to="/services" className="menu-links" onClick={() => setMobileMenu(false)}
          >
            Services
          </Link>

          <Link to="/solutions" className="menu-links" onClick={() => setMobileMenu(false)} >
            Solutions
          </Link>

          <Link to="/our-work" className="menu-links" onClick={() => setMobileMenu(false)} >
            Our Work
          </Link>

          <Link to="/pricing" className="menu-links" onClick={() => setMobileMenu(false)} >
            Pricing
          </Link>

          <Link to="/careers" className="menu-links" onClick={() => setMobileMenu(false)} >
            Careers
          </Link>

          <Link to="/blogs" className="menu-links" onClick={() => setMobileMenu(false)} >
            Work Story
          </Link>
          {
            user ?
              <Link to="/contact" className="menu-links" onClick={() => setMobileMenu(false)} >
                Contact
              </Link>
              :
              <Link to="/signup" className="menu-links" onClick={() => setMobileMenu(false)} >
                Signup
              </Link>
          }
        </div>
      </div>
    </>
  );
};

export default Navbar;