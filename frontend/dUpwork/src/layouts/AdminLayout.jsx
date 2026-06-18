import { Outlet } from "react-router-dom";
import Admin_navbar from "../pages/admin/Admin_navbar";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <Admin_navbar />
      <Outlet />
    </div>
  );
};

export default AdminLayout;