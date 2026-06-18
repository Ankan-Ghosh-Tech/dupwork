import { useEffect } from "react";
import axiosInstance from "../../api/axios";
import CareerConsultingCard from "./CareerConsultingCard";
import { useState } from "react";

const Admin_carrier_consulting = () => {
    const [bookings, setBookings] = useState([]);
    useEffect(() => {
        document.title = "dUpwork | Career Consulting";
    }, []);

    const getBookings = async () => {
        console.log("Fetching bookings...");
        try {
            const response = await axiosInstance.get(
                "/admin/career-consulting"
            );

            setBookings(response.data.data);

        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        /* eslint-disable react-hooks/set-state-in-effect */
        getBookings();
    }, []);

    return (
        <div className="pt-24 px-6 xl:px-20">
            <h1 className="text-4xl font-bold capitalize py-8">
                Career Consulting Requests
            </h1>


            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {bookings.map((booking) => (
                    <CareerConsultingCard
                        key={booking.id}
                        data={booking}
                        getBookings={getBookings}
                    />
                ))}
            </div>
        </div>
    );
};

export default Admin_carrier_consulting;