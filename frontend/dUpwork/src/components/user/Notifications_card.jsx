import { useState } from "react";
import {
  Bell,
  Briefcase,
  Calendar,
  CheckCircle,
  Clock,
  XCircle,
} from "lucide-react";

const Notifications_card = () => {
  const [notifications] = useState(() => {
    try {
      const storedData = JSON.parse(
        localStorage.getItem("Job_Applications_data_my") || "null"
      );

      if (!storedData) return [];

      return Array.isArray(storedData)
        ? storedData
        : [storedData];
    } catch (error) {
      console.error("Error loading notifications:", error);
      return [];
    }
  });

  const getStatusIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "approved":
      case "accepted":
        return <CheckCircle className="w-5 h-5 text-green-500" />;

      case "rejected":
        return <XCircle className="w-5 h-5 text-red-500" />;

      default:
        return <Clock className="w-5 h-5 text-yellow-500" />;
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Bell className="w-8 h-8 text-blue-500" />
        <h1 className="text-3xl font-bold">
          Notifications
        </h1>
      </div>

      {/* Empty State */}
      {notifications.length === 0 ? (
        <div className="bg-white rounded-3xl border p-10 text-center">
          <Bell className="w-16 h-16 mx-auto text-gray-400 mb-4" />

          <h2 className="text-2xl font-semibold text-gray-700">
            No Notifications Found
          </h2>

          <p className="text-gray-500 mt-2">
            You haven't received any notifications yet.
          </p>
        </div>
      ) : (
        <div className="space-y-5">
          {notifications.map((item, index) => (
            <div
              key={item.applicationid || item.id || index}
              className="bg-white border rounded-3xl p-6 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-2xl">
                  <Briefcase className="w-6 h-6 text-blue-600" />
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-xl font-bold">
                      Application Submitted
                    </h2>

                    <div className="flex items-center gap-2">
                      {getStatusIcon(item.application_status)}

                      <span className="font-medium">
                        {item.application_status || "Pending"}
                      </span>
                    </div>
                  </div>

                  <div className="mt-4 space-y-2 text-gray-700">
                    <p>
                      <strong>Job Title:</strong>{" "}
                      {item.applicant_data?.JobPost_title ||
                        item.project_title ||
                        "N/A"}
                    </p>

                    <p>
                      <strong>Applicant:</strong>{" "}
                      {item.applicant_data?.firstName ||
                        item.applicant_firstname ||
                        "N/A"}{" "}
                      {item.applicant_data?.lastName ||
                        item.applicant_lastname ||
                        ""}
                    </p>

                    <p>
                      <strong>Email:</strong>{" "}
                      {item.applicant_data?.email ||
                        item.applicant_email ||
                        "N/A"}
                    </p>

                    <p>
                      <strong>Degree:</strong>{" "}
                      {item.applicant_data?.degree || "N/A"}
                    </p>

                    <p>
                      <strong>College:</strong>{" "}
                      {item.applicant_data?.collage || "N/A"}
                    </p>

                    <p>
                      <strong>Country:</strong>{" "}
                      {item.applicant_data?.country || "N/A"}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 mt-5 text-sm text-gray-500">
                    <Calendar className="w-4 h-4" />

                    <span>
                      {item.created_at
                        ? new Date(
                          item.created_at
                        ).toLocaleString()
                        : "Recently"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Notifications_card;