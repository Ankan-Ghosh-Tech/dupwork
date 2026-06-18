import { useEffect, useState, useCallback } from "react";
import axiosInstance from "../../api/axios";
import { Team_card } from "../../components/admin/Cards_admin";
import Admin_Add_emploee_form from "./Admin_Add_emploee_form";

const All_team_members = () => {
    const [allTeamMembers, setAllTeamMembers] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [loading, setLoading] = useState(true);

    const getMembers = useCallback(async () => {
        try {
            setLoading(true);

            const result = await axiosInstance.get(
                "/all-employee/tem-member"
            );

            setAllTeamMembers(result.data.data || []);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        document.title = "dUpwork | Team Members";
        /* eslint-disable react-hooks/set-state-in-effect */
        getMembers();
    }, [getMembers]);

    return (
        <div className="pt-24 px-6 xl:px-20">
            <div className="max-w-5xl mx-auto">

                <div className="flex flex-col gap-4 mb-8 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-2xl font-bold text-white">
                            Team Members
                        </h1>

                        <p className="mt-2 text-gray-400">
                            Assign work and manage your team members.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowForm(true)}
                        className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
                    >
                        New Member
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center py-10">
                        <p className="text-gray-400">
                            Loading team members...
                        </p>
                    </div>
                ) : (
                    <Team_card teamMember={allTeamMembers} setAllTeamMembers={setAllTeamMembers} />
                )}

                {showForm && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
                        <div className="relative w-full max-w-3xl rounded-2xl bg-white p-6">

                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="absolute right-4 top-4 hover:text-red-500 text-gray-500"
                            >
                                ✕
                            </button>

                            <h2 className="mb-6 text-xl font-semibold text-gray-800">
                                Add New Employee
                            </h2>

                            <Admin_Add_emploee_form
                                onSuccess={() => {
                                    setShowForm(false);
                                    getMembers();
                                }}
                            />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default All_team_members;