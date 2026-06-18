import { useEffect, useState } from "react";
import axiosInstance from "../../api/axios";
import Project_serviceRequest from "./Project_serviceRequest";

const Admin_projectDashboard = () => {
  const [jobRequest, setJobRequest] = useState([]);

  useEffect(() => {
    document.title = "dUpwork | Project Request";
  }, []);

  useEffect(() => {
    const getProjectRequest = async () => {
      try {
        const result = await axiosInstance.get(
          "/get-all/project-request"
        );

        if (result.data.success) {
          setJobRequest(result.data.data);
        }
      } catch (error) {
        console.error(error);
      }
    };

    getProjectRequest();
  }, []);

  return (
    <div className="pt-24 px-6 xl:px-20">
      <h1 className="text-4xl font-bold">
        View Project Requests
      </h1>

      <div className="mt-10 space-y-6">
        {jobRequest.map((item) => (
          <Project_serviceRequest
            key={item.id}
            data={item}
            setJobRequest={setJobRequest}
          />
        ))}
      </div>
    </div>
  );
};

export default Admin_projectDashboard;