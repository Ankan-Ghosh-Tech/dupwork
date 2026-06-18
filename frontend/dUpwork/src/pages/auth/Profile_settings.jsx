import { Link, useNavigate } from "react-router-dom";
import { UseAuth } from "../../context/AuthContext";
import { RxCross2 } from "react-icons/rx";
import { useEffect } from "react";


const ProfileSettings = () => {

    const {user} = UseAuth();
    const redirect = useNavigate();
    const crossBtn = () => {
        redirect(-1);
    }
    useEffect(() => {
        document.title = "Profile Settings";
    }, []);
    const Join_realDate = new Date(user.joinDate).toLocaleDateString();
    

    return (
        <div className="max-w-3xl mx-auto px-6 py-10 pt-20">
            <button className="cross-button text-2xl absolute right-6 top-5 hover:bg-gray-200 p-1 rounded hover:text-red-600"
            onClick={crossBtn}
            >
                <RxCross2 />
            </button>
            {/* Header */}
            <div className="mb-10">
                <h1 className="text-3xl font-semibold text-gray-900">
                    Profile Settings
                </h1>
            </div>

            {/* Profile Photo */}
            <div className="flex items-center gap-5 mb-10">
                <img
                    src={user.picture}
                    alt="Profile"
                    className="w-20 h-20 rounded-full object-cover"
                />
            </div>

            {/* Personal Information */}
            <section>
                <h2 className="text-lg font-bold text-gray-900 mb-5">
                    Personal Information
                </h2>

                <div className="space-y-5">
                    <div>
                        <p className="text-sm text-gray-500">Full Name</p>
                        <p className="mt-1 text-gray-900">{user.name}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Email Address</p>
                        <p className="mt-1 text-gray-900">{user.email}</p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Account Type</p>
                        <p className="mt-1 text-gray-900">
                            Individual
                        </p>
                    </div>

                    <div>
                        <p className="text-sm text-gray-500">Joined Date</p>
                        <p className="mt-1 text-gray-900">{Join_realDate}</p>
                    </div>
                </div>
            </section>

            <hr className="my-10 border-gray-200" />

            {/* Security */}
            <section>
                <h2 className="text-lg font-bold text-gray-900 mb-5">
                    More Menu
                </h2>

                <div className="space-y-6">
                    <Link to="/user/dashboard">
                        <button className="text-blue-600 hover:text-blue-700 font-medium">
                            Your Request
                        </button>
                    </Link>
                </div>
            </section>

            <hr className="my-10 border-gray-200" />

            {/* Verification */}
            <section>
                <h2 className="text-lg font-bold text-gray-900 mb-5">
                    Verification
                </h2>

                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-gray-900">Email Verification</p>
                        <p className="text-sm text-gray-500">
                            Verify your email address.
                        </p>
                    </div>

                    {user.verified ? (
                        <span className="text-green-600 bg-green-100 px-5 py-2 font-medium rounded-full">
                            Verified
                        </span>
                    ) : (
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
                            Verify
                        </button>
                    )}
                </div>
            </section>

            <hr className="my-10 border-gray-200" />

            {/* Logout */}
            <a href="/logout">
                <button className="text-red-600 hover:text-red-700 font-medium hover:bg-red-100 px-4 py-2 rounded">
                    Logout
                </button>
            </a>
        </div>
    );
};

export default ProfileSettings;