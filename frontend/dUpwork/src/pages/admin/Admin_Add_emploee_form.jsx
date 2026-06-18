import { useState } from "react";
import axiosInstance from "../../api/axios";

const Admin_Add_emploee_form = ({ onSuccess }) => {
    const [employeeForm, setEmployeeForm] = useState({
        fullName: "",
        email: "",
        jobTitle: "",
        empSalary: "",
        empImg: null,
    });

    const [loading, setLoading] = useState(false);

    const handelChange = (e) => {
        const { name, value, type, files } = e.target;

        setEmployeeForm((prev) => ({
            ...prev,
            [name]: type === "file" ? files[0] : value,
        }));
    };

    const handelSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        setLoading(true);

        try {
            const formData = new FormData();

            formData.append("fullName", employeeForm.fullName);
            formData.append("email", employeeForm.email);
            formData.append("jobTitle", employeeForm.jobTitle);
            formData.append("empSalary", employeeForm.empSalary);
            formData.append("empImg", employeeForm.empImg);

            const result = await axiosInstance.post(
                "/add/new/employee/track",
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            if (result.data.success) {
                onSuccess();
            }
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="w-full">
            <form
                onSubmit={handelSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black"
            >
                {/* Full Name */}
                <div className="flex flex-col">
                    <label className="mb-2 text-sm font-medium text-gray-700">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="fullName"
                        value={employeeForm.fullName}
                        onChange={handelChange}
                        placeholder="Enter employee name"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        required
                    />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                    <label className="mb-2 text-sm font-medium text-gray-700">
                        Email Address
                    </label>

                    <input
                        type="email"
                        name="email"
                        value={employeeForm.email}
                        onChange={handelChange}
                        placeholder="employee@example.com"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        required
                    />
                </div>

                {/* Job Title */}
                <div className="flex flex-col">
                    <label className="mb-2 text-sm font-medium text-gray-700">
                        Job Title
                    </label>

                    <input
                        type="text"
                        name="jobTitle"
                        value={employeeForm.jobTitle}
                        onChange={handelChange}
                        placeholder="Frontend Developer"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        required
                    />
                </div>

                {/* Salary */}
                <div className="flex flex-col">
                    <label className="mb-2 text-sm font-medium text-gray-700">
                        Salary
                    </label>

                    <input
                        type="number"
                        name="empSalary"
                        value={employeeForm.empSalary}
                        onChange={handelChange}
                        placeholder="50000"
                        className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
                        required
                    />
                </div>

                {/* Image Upload */}
                <div className="md:col-span-2">
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                        Employee Image
                    </label>

                    <input
                        type="file"
                        name="empImg"
                        accept="image/*"
                        onChange={handelChange}
                        className="block w-full rounded-xl border border-gray-300 bg-gray-50 p-3 text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-indigo-600 file:px-4 file:py-2 file:text-white hover:file:bg-indigo-500"
                        required
                    />
                </div>

                {/* Preview */}
                {employeeForm.empImg && (
                    <div className="md:col-span-2">
                        <p className="mb-3 text-sm font-medium text-gray-700">
                            Preview
                        </p>

                        <img
                            src={URL.createObjectURL(employeeForm.empImg)}
                            alt="preview"
                            className="h-32 w-32 rounded-2xl object-cover border"
                        />
                    </div>
                )}

                {/* Submit Button */}
                <div className="md:col-span-2 pt-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-indigo-600 px-6 py-4 font-semibold text-white transition hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-gray-400"
                    >
                        {loading ? "Adding Employee..." : "Add Employee"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Admin_Add_emploee_form;