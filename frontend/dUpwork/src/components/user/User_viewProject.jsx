import { useEffect, useState } from "react";
import axiosInstance from "../../api/axios";
import Dashboard_card from "./Dashboard_card";


const User_viewProject = () => {
    const [serviceData, setServiceData] = useState([]);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const fetchApplications = async () => {
            try {
                const result = await axiosInstance.get(
                    "/user/dashboard/your-application"
                );

                setServiceData(result.data.data);
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        };

        fetchApplications();
    }, []);


    if (loading) {
        return (
            <div className="flex justify-center items-center h-40">
                <p>Loading...</p>
            </div>
        );
    }
    return (
        <>
            <Dashboard_card data={serviceData} />
        </>
    )
}

export default User_viewProject



