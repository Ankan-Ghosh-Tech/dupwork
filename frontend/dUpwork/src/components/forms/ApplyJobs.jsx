import { useState } from "react"
import Skills_input from "./Skills_input"
import { useNavigate, useParams } from "react-router-dom";
import axiosInstance from "../../api/axios";

const ApplyJobs = () => {
    const [jobformData, setJobformData] = useState({});
    const [loading, setLoading] = useState(false);
    const { jobid, jobtitle } = useParams();
    const navigate = useNavigate();

    const onchange = (e) => {
        const { name, value } = e.target;
        setJobformData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handelSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setLoading(true);
        try {
            const submitJob_fromData = new FormData();
            // job post title
            submitJob_fromData.append("JobPost_title", jobtitle);
            submitJob_fromData.append("JobPost_id", jobid);

            // Dynamic fields
            Object.keys(jobformData).forEach((key) => {
                if (Array.isArray(jobformData[key])) {
                    submitJob_fromData.append(
                        key,
                        JSON.stringify(jobformData[key])
                    );
                } else {
                    submitJob_fromData.append(key, jobformData[key]);
                }
            });

            // send to the Backend 
            const response = await axiosInstance.post("/job/application-form", submitJob_fromData);
            if (response.data.success) {
                localStorage.setItem(
                    "Job_Applications_data_my",
                    JSON.stringify(response.data.data)
                );
                navigate("/user/dashboard/notifications");
            }
        } catch (error) {
            console.log(error.response?.data || error.message);
        } finally {
            setLoading(false);
        }

    }

    return (
        <>
            <div className="min-h-screen bg-gray-50 py-25 px-4">
                <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-sm p-8 md:p-12">

                    {/* Header */}
                    <div className="mb-12 text-center">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                            Easy Apply To Join Our Team
                        </h1>

                        <p className="my-5 text-gray-500 max-w-2xl mx-auto text-justify">
                            Fill out the application form below. Our recruitment team
                            will review your profile and contact you if your skills
                            match our requirements.
                        </p>
                        <a className="px-5 py-2 border border-gray-300 rounded-full">
                            {jobtitle}
                        </a>
                    </div>

                    <form className="space-y-12" onSubmit={handelSubmit}>
                        {/* General Information */}
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                General Information
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        First Name
                                    </label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        onChange={onchange}
                                        value={jobformData.firstName || ""}
                                        required
                                        placeholder="Bell"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Last Name
                                    </label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        onChange={onchange}
                                        value={jobformData.lastName || ""}
                                        required
                                        placeholder="Cranul"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Email Address
                                    </label>
                                    <input
                                        type="email"
                                        name="email"
                                        onChange={onchange}
                                        value={jobformData.email || ""}
                                        required
                                        placeholder="john@example.com"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        name="phoneNO"
                                        onChange={onchange}
                                        value={jobformData.phoneNO || ""}
                                        required
                                        placeholder="+1 9876543210"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Country
                                    </label>
                                    <input
                                        type="text"
                                        name="country"
                                        onChange={onchange}
                                        value={jobformData.country || ""}
                                        required
                                        placeholder="India"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        City
                                    </label>
                                    <input
                                        type="text"
                                        name="city"
                                        onChange={onchange}
                                        value={jobformData.city || ""}
                                        required
                                        placeholder="Kolkata"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Education */}
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                Education
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        College / University
                                    </label>
                                    <input
                                        type="text"
                                        name="collage"
                                        onChange={onchange}
                                        value={jobformData.collage || ""}
                                        required
                                        placeholder="University Name"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Degree
                                    </label>
                                    <input
                                        type="text"
                                        name="degree"
                                        onChange={onchange}
                                        value={jobformData.degree || ""}
                                        required
                                        placeholder="B.Tech"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Field of Study
                                    </label>
                                    <input
                                        type="text"
                                        name="StudyField"
                                        onChange={onchange}
                                        value={jobformData.StudyField || ""}
                                        required
                                        placeholder="Computer Science"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Graduation Year
                                    </label>
                                    <input
                                        type="number"
                                        name="GraduationYear"
                                        onChange={onchange}
                                        value={jobformData.GraduationYear || ""}
                                        required
                                        placeholder="2026"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Skills & Projects */}
                        <div>
                            <h2 className="text-2xl font-semibold text-gray-900 mb-6">
                                Skills & Experience
                            </h2>

                            <div className="space-y-6">

                                <div>
                                    <Skills_input
                                        skills={jobformData.skills || []}
                                        setSkills={(skills) =>
                                            setJobformData((prev) => ({
                                                ...prev,
                                                skills,
                                            }))
                                        }
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Portfolio / Website
                                    </label>
                                    <input
                                        type="url"
                                        name="portfolioWebsite"
                                        onChange={onchange}
                                        value={jobformData.portfolioWebsite || ""}
                                        required
                                        placeholder="https://yourportfolio.com"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        LinkedIn Profile
                                    </label>
                                    <input
                                        type="url"
                                        name="linkedURL"
                                        onChange={onchange}
                                        value={jobformData.linkedURL || ""}
                                        required
                                        placeholder="https://linkedin.com/in/username"
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Project Experience
                                    </label>
                                    <textarea
                                        rows={5}
                                        name="projectExp"
                                        onChange={onchange}
                                        value={jobformData.projectExp || ""}
                                        required
                                        placeholder="Describe your projects, achievements, and experience..."
                                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 resize-none focus:outline-none focus:ring-2 focus:ring-black"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-2">
                                        Upload Resume Google Drive Link
                                    </label>

                                    <input type="url" name="resume" onChange={onchange} value={jobformData.resume || ""} required id="resume" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-black" placeholder="https//:google.drive/resume" />
                                </div>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="pt-4">
                            <button
                                disabled={loading}
                                type="submit"
                                className="
                            w-full
                            bg-black
                            text-white
                            py-5
                            rounded-2xl
                            font-semibold
                            text-lg
                            transition-all
                            duration-300
                            hover:bg-gray-900
                            hover:scale-[1.01]
                            active:scale-[0.95]
                        ">
                                {loading ? "Submitting..." : "Submit Application"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}

export default ApplyJobs
