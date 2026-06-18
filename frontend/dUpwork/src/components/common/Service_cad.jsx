import { Link } from 'react-router-dom';
import {
    MdAnalytics,
    MdCode,
    MdPhotoCamera,
    MdSecurity,
    MdBuild,
    MdStorage,
    MdBusinessCenter,
    MdDesignServices,
    MdBugReport,
    MdSettingsSuggest,
} from "react-icons/md";
import { FaLightbulb } from "react-icons/fa";
import { MdVerified } from "react-icons/md";
import { RiCustomerService2Fill } from "react-icons/ri";
import { FaArrowRightLong } from "react-icons/fa6";

const icons = {
    analytics: MdAnalytics,
    code: MdCode,
    photo_camera: MdPhotoCamera,
    security: MdSecurity,
    build: MdBuild,
    database: MdStorage,
    business_center: MdBusinessCenter,
    design_services: MdDesignServices,
    bug_report: MdBugReport,
    settings_suggest: MdSettingsSuggest,
};

export const Service_cad = ({ service }) => {
    const Icon = icons[service.icon];
    return (
        <>
            <Link to={`/services/client/request-from/${encodeURIComponent(service.title)}`}>
                <div className="border border-gray-200 rounded-xl p-8 hover:shadow-md transition-shadow service-card hover:bg-black hover:text-white">
                    <div className="flex items-center gap-3 px-7 mb-4">
                        <Icon size={36} />

                        <h3 className="font-bold text-xl">
                            {service.title}
                        </h3>
                    </div>

                    <h3 className="my-4 px-7 font-bold">
                        Types
                    </h3>

                    <ul className="space-y-2 px-10 list-disc">
                        {service.serviceTypes.map((item, index) => (
                            <li key={index}>{item}</li>
                        ))}
                    </ul>
                    <button type="button" className='px-3 py-2 flex items-center gap-3 bg-black text-white ml-5 mt-8 rounded-xl hover:text-black hover:bg-white'>
                        Get Started <FaArrowRightLong />
                    </button>
                </div>
            </Link>
        </>
    )
}






// why choose us 


export const WhyChooseUs = () => {
    return (
        <section className="py-24 px-gutter bg-surface-container-low why-section">
            <div className="max-w-container-max mx-auto">
                <div className="text-center mb-16 why-card">
                    <h2 className="text-4xl font-bold text-blue-400">
                        Why Choose Us
                    </h2>

                    <p className="mt-4 text-on-surface-variant font-body-md text-body-md">
                        Setting the benchmark for digital excellence and reliable
                        engineering.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 why-card">
                    {/* Innovation */}
                    <div className="text-center flex flex-col items-center xl:px-15 lg:px-12 md:px-1 sm:px-30 px-22">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                            <FaLightbulb className="text-primary text-3xl" />
                        </div>

                        <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                            Innovation First
                        </h3>

                        <p className="text-on-surface-variant font-body-sm text-body-sm">
                            We leverage cutting-edge technologies and creative strategies to
                            solve complex business challenges with forward-thinking solutions.
                        </p>
                    </div>

                    {/* Results */}
                    <div className="text-center flex flex-col items-center why-card xl:px-15 lg:px-12 md:px-1 sm:px-30 px-22">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                            <MdVerified className="text-primary text-4xl" />
                        </div>

                        <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                            Proven Results
                        </h3>

                        <p className="text-on-surface-variant font-body-sm text-body-sm">
                            A track record of success across diverse industries, helping
                            global brands achieve measurable growth and operational
                            efficiency.
                        </p>
                    </div>

                    {/* Support */}
                    <div className="text-center flex flex-col items-center why-card xl:px-15 lg:px-12 md:px-1 sm:px-30 px-22">
                        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                            <RiCustomerService2Fill className="text-primary text-4xl" />
                        </div>

                        <h3 className="font-headline-md text-headline-md text-on-surface mb-4">
                            24/7 Expert Support
                        </h3>

                        <p className="text-on-surface-variant font-body-sm text-body-sm">
                            Our dedicated team of professionals is available around the clock
                            to ensure your digital infrastructure remains seamless and secure.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}