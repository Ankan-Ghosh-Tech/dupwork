import { useEffect, useState } from "react";
import { Jobpost_card_admin } from "../../components/admin/Cards_admin";
import axiosInstance from "../../api/axios";
import Add_newJob_post from "./Add_newJob_post";

const Admin_jobpost = () => {
    const [jobposts, setJobposts] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);
    const deleteJob = async (jobid) => {
        try {
            const result = await axiosInstance.delete(
                `/job-post/delete/${jobid}`
            );

            if (result.data.success) {
                setJobposts((prev) =>
                    prev.filter((job) => job.jobid !== jobid)
                );
            }
        } catch (error) {
            console.log(error);
        }
    };

    const getJobsPost = async () => {
        try {
            const result = await axiosInstance.get(
                "/admin/job-post/contain"
            );

            if (result.data.success) {
                setJobposts(result.data.data);
            }
        } catch (error) {
            console.log(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        document.title = "dUpwork | Post Jobs";
        /* eslint-disable react-hooks/set-state-in-effect */
        getJobsPost();
    }, []);

    return (
        <div className="pt-24 px-6 xl:px-20">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-4xl font-bold text-gray-300">
                            Posted Jobs
                        </h3>

                        <p className="text-lg text-gray-400 mt-2">
                            Find talent from these job posts
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowForm(true)}
                        className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                    >
                        + Add Job
                    </button>
                </div>

                {/* Content */}
                <div className="mt-6">
                    {loading ? (
                        <div className="flex justify-center py-10">
                            <p className="text-gray-400">
                                Loading jobs...
                            </p>
                        </div>
                    ) : (
                        <div className="h-screen overflow-y-auto">
                            {
                                jobposts.map((item) => {
                                    return (
                                        <Jobpost_card_admin
                                            key={item.jobid}
                                            data={item}
                                            onDelete={deleteJob}
                                        />
                                    );
                                })
                            }
                        </div>
                    )}
                </div>

                {/* Modal */}
                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
                        <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white p-6">

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="absolute top-4 right-4 text-xl font-bold text-gray-500 hover:text-red-500"
                            >
                                ✕
                            </button>

                            <h2 className="mb-6 text-4xl text-center pb-7 font-semibold text-gray-800">
                                Add New Job Post
                            </h2>

                            <Add_newJob_post
                                onSuccess={() => {
                                    setShowForm(false);
                                    getJobsPost();
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Admin_jobpost;