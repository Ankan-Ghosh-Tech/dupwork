import { MapPin, Clock3, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";

const JobPosts = ({ job, jobid }) => {

    const navigate = useNavigate();
    return (
        <div
            className="bg-white border border-gray-200 rounded-3xl p-6 hover:shadow-xl hover:border-indigo-500 transition-all duration-300"
        >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">

                <div className="flex gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                        <Briefcase size={28} />
                    </div>

                    <div>
                        <h3 className="text-2xl font-bold">
                            {job.jobtitle}
                        </h3>

                        <p className="text-indigo-600 font-medium mt-1">
                            dUpwork
                        </p>

                        <div className="flex flex-wrap gap-4 mt-3 text-gray-500 text-sm">

                            <span className="flex items-center gap-1">
                                <MapPin size={15} />
                                {job.location}
                            </span>

                            <span className="flex items-center gap-1">
                                <Clock3 size={15} />
                                {job.jobtype}
                            </span>

                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full">
                                {job.hirestate}
                            </span>

                        </div>
                    </div>
                </div>

                <div>
                    <button
                        onClick={() => navigate(`/careers/jobs-post/apply/${jobid}/${job.jobtitle}`)}
                        type="button"
                        className="px-4 py-2 bg-gray-900 text-white rounded-lg">
                        Apply Now
                    </button>
                </div>
            </div>

            <p className="mt-5 text-gray-600 leading-relaxed line-clamp-3">
                {job.jobdescription}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mt-5">
                {job.requiredskills?.map((skill, index) => (
                    <span
                        key={index}
                        className="px-3 py-1 bg-gray-100 rounded-full text-sm"
                    >
                        {skill}
                    </span>
                ))}
            </div>

            {/* Extra Info */}
            <div className="flex flex-wrap gap-3 mt-5 text-sm">

                <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full">
                    {job.workplacetype}
                </span>

                <span className="px-3 py-1 bg-purple-50 text-purple-700 rounded-full">
                    {job.experiencelevel}
                </span>

                <span className="px-3 py-1 bg-orange-50 text-orange-700 rounded-full">
                    {job.stipendsalary}
                </span>

                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full">
                    {job.vacancies} Vacancies
                </span>

            </div>
        </div>
    );
};


export default JobPosts;