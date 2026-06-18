import { useState } from "react";
import Skills_input from "../../components/forms/Skills_input";
import axiosInstance from "../../api/axios";

const Add_newJob_post = ({ onSuccess }) => {
    const [skills, setSkills] = useState([]);

    const [jobData, setJobData] = useState({
        jobTitle: "",
        jobDescription: "",
        hireState: "Actively Hiring",
        jobType: "Full Time",
        workplaceType: "Remote",
        experienceLevel: "Fresher",
        stipendSalary: "",
        location: "",
        vacancies: 1,
        applicationDeadline: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setJobData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...jobData,
            requiredSkills: skills,
        };

        try {
            const result = await axiosInstance.post(
                "/admin/job-post/create",
                payload
            );

            if (result.data.success) {
                console.log("Job Created Successfully");

                // Reset form
                setJobData({
                    jobTitle: "",
                    jobDescription: "",
                    hireState: "Actively Hiring",
                    jobType: "Full Time",
                    workplaceType: "Remote",
                    experienceLevel: "Fresher",
                    stipendSalary: "",
                    location: "",
                    vacancies: 1,
                    applicationDeadline: "",
                });

                setSkills([]);

                // Refresh jobs and close modal
                if (onSuccess) {
                    onSuccess();
                }
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="w-full mx-auto text-black">
            <form onSubmit={handleSubmit} className="space-y-6">

                <div>
                    <label className="block font-medium mb-2">
                        Job Title
                    </label>

                    <input
                        type="text"
                        name="jobTitle"
                        value={jobData.jobTitle}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                        placeholder="Frontend Developer"
                    />
                </div>

                <div>
                    <label className="block font-medium mb-2">
                        Job Description
                    </label>

                    <textarea
                        name="jobDescription"
                        value={jobData.jobDescription}
                        onChange={handleChange}
                        rows={6}
                        required
                        className="w-full border rounded-lg p-3"
                        placeholder="Describe the role..."
                    />
                </div>

                <Skills_input
                    skills={skills}
                    setSkills={setSkills}
                />

                <div className="grid md:grid-cols-2 gap-5">

                    <div>
                        <label className="block font-medium mb-2">
                            Hiring Status
                        </label>

                        <select
                            name="hireState"
                            value={jobData.hireState}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        >
                            <option value="Actively Hiring">
                                Actively Hiring
                            </option>
                            <option value="Less Hiring">
                                Less Hiring
                            </option>
                            <option value="Only Skills Hiring">
                                Only Skills Hiring
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Job Type
                        </label>

                        <select
                            name="jobType"
                            value={jobData.jobType}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        >
                            <option value="Internship">
                                Internship
                            </option>
                            <option value="Full Time">
                                Full Time
                            </option>
                            <option value="Part Time">
                                Part Time
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Workplace Type
                        </label>

                        <select
                            name="workplaceType"
                            value={jobData.workplaceType}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        >
                            <option value="Remote">
                                Remote
                            </option>
                            <option value="Hybrid">
                                Hybrid
                            </option>
                            <option value="On Site">
                                On Site
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Experience Level
                        </label>

                        <select
                            name="experienceLevel"
                            value={jobData.experienceLevel}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        >
                            <option value="Fresher">
                                Fresher
                            </option>
                            <option value="Junior">
                                Junior
                            </option>
                            <option value="Mid-Level">
                                Mid-Level
                            </option>
                            <option value="Senior">
                                Senior
                            </option>
                        </select>
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Salary / Stipend
                        </label>

                        <input
                            type="text"
                            name="stipendSalary"
                            value={jobData.stipendSalary}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="₹25,000/month"
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Location
                        </label>

                        <input
                            type="text"
                            name="location"
                            value={jobData.location}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                            placeholder="Kolkata, India"
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Vacancies
                        </label>

                        <input
                            type="number"
                            min="1"
                            name="vacancies"
                            value={jobData.vacancies}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />
                    </div>

                    <div>
                        <label className="block font-medium mb-2">
                            Application Deadline
                        </label>

                        <input
                            type="date"
                            name="applicationDeadline"
                            value={jobData.applicationDeadline}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-3"
                        />
                    </div>
                </div>

                <button
                    type="submit"
                    className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 transition"
                >
                    Create Job Post
                </button>
            </form>
        </div>
    );
};

export default Add_newJob_post;