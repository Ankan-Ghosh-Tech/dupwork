import { useNavigate, useParams } from "react-router-dom";
import companyServicesForm from "../../json/companieServices_from.json";
import Logo from '../../components/common/logo';
import { useState } from "react";
import axiosInstance from "../../api/axios";

const Client_serviceForm = () => {
    const { serviceName } = useParams();
    const [formData, setFormData] = useState({});
    const redirect = useNavigate();
    const [loading, setLoading] = useState(false);


    const service = companyServicesForm.services.find(
        item =>
            item.serviceTitle === decodeURIComponent(serviceName)
    );

    const onChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return;
        setLoading(true);

        try {
            const submit_serviceData = new FormData();
            // service name
            submit_serviceData.append("Service Name", service.serviceTitle);
            // Dynamic Fields
            Object.keys(formData).forEach((key) => {
                submit_serviceData.append(key, formData[key]);
            });
            // send data to backend 
            const response = await axiosInstance.post("/service/client/service-data", submit_serviceData);

            if (response.data.success) {
                localStorage.setItem(
                    "service_Request",
                    JSON.stringify(response.data.data)
                );
                redirect("/user/dashboard");
                return;
            }

        } catch (error) {
            console.log(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (!service) {
        return (
            <div className="p-10 mt-20">
                <h1 className="text-5xl">Service Not Found</h1>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fafafa] py-20 px-4 pt-40">
            <div className="max-w-4xl mx-auto">

                {/* Header */}

                <div className="mb-12">
                    <span className="text-sm font-medium text-sky-500 tracking-widest">
                        <Logo size={50} />
                    </span>

                    <h1 className="text-5xl font-bold text-gray-900 mt-3">
                        {service.serviceTitle}
                    </h1>

                    <p className="text-gray-500 text-lg mt-4 max-w-2xl">
                        Tell us about your project. The more details you provide,
                        the better we can estimate cost, timeline, and team requirements.
                    </p>
                </div>

                {/* Form */}

                <form
                    onSubmit={handleSubmit}
                    className="bg-white rounded-[32px] border border-gray-100 shadow-sm p-8 md:p-12 space-y-8">

                    {service.fields.map((field) => (
                        <div
                            key={field.name}
                            className="space-y-3"
                        >
                            <label htmlFor={field.name} className="block text-sm font-semibold text-gray-700">
                                {field.label}
                            </label>

                            {/* Text Input */}

                            {field.type === "text" && (
                                <input
                                    onChange={onChange}
                                    value={formData[field.name] || ""}
                                    type="text"
                                    id={field.name}
                                    name={field.name}
                                    required={field.required}
                                    placeholder={`Enter ${field.label}`}
                                    className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        px-5
                                        py-4
                                        text-gray-900
                                        outline-none
                                        transition-all
                                        duration-200
                                        focus:border-black
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-gray-100
                                    "/>
                            )}

                            {/* Number Input */}

                            {field.type === "number" && (
                                <div className="relative">
                                    <span className="absolute left-10 top-1/2 -translate-y-1/2 text-gray-500 font-medium">
                                        ₹
                                    </span>

                                    <input
                                        onChange={onChange}
                                        value={formData[field.name] || ""}
                                        id={field.name}
                                        type="number"
                                        name={field.name}
                                        min="0"
                                        required={field.required}
                                        className="
                                        ml-4
                                        w-full
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        pl-10
                                        pr-5
                                        py-4
                                        text-gray-900
                                        outline-none
                                        transition-all
                                        duration-200
                                        focus:border-black
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-gray-100
                                        "
                                        placeholder="0"
                                    />
                                </div>
                            )}

                            {/* Textarea */}

                            {field.type === "textarea" && (
                                <textarea
                                    onChange={onChange}
                                    value={formData[field.name] || ""}
                                    id={field.name}
                                    name={field.name}
                                    required={field.required}
                                    rows={6}
                                    placeholder={`Enter ${field.label}`}
                                    className="
                                    w-full
                                    rounded-2xl
                                    border
                                    border-gray-200
                                    bg-gray-50
                                    px-5
                                    py-4
                                    text-gray-900
                                    resize-none
                                    outline-none
                                    transition-all
                                    duration-200
                                    focus:border-black
                                    focus:bg-white
                                    focus:ring-4
                                    focus:ring-gray-100
                                "/>
                            )}


                            {/* date */}
                            {field.type === "date" && (
                                <input
                                    onChange={onChange}
                                    value={formData[field.name] || ""}
                                    type="date"
                                    id={field.name}
                                    name={field.name}
                                    required={field.required}
                                    placeholder={`Enter ${field.label}`}
                                    className="
                                        w-full
                                        rounded-2xl
                                        border
                                        border-gray-200
                                        bg-gray-50
                                        px-5
                                        py-4
                                        text-gray-900
                                        outline-none
                                        transition-all
                                        duration-200
                                        focus:border-black
                                        focus:bg-white
                                        focus:ring-4
                                        focus:ring-gray-100
                                    "/>
                            )}


                            {/* Select */}

                            {field.type === "select" && (
                                <select
                                    onChange={onChange}
                                    value={formData[field.name] || ""}
                                    id={field.name}
                                    name={field.name}
                                    required={field.required}
                                    className="
                                    w-full
                                    rounded-2xl
                                    border
                                    border-gray-200
                                    bg-gray-50
                                    px-5
                                    py-4
                                    text-gray-900
                                    outline-none
                                    transition-all
                                    duration-200
                                    focus:border-black
                                    focus:bg-white
                                    focus:ring-4
                                    focus:ring-gray-100
                                ">
                                    <option value="">
                                        Select {field.label}
                                    </option>

                                    {field.options?.map((option) => (
                                        <option
                                            key={option}
                                            value={option}
                                        >
                                            {option}
                                        </option>
                                    ))}
                                </select>
                            )}
                        </div>
                    ))}

                    {/* Submit */}

                    <div className="pt-6">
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
                            active:scale-[0.99]
                        ">
                            {loading ? "Submitting..." : "Submit Project Request"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Client_serviceForm;