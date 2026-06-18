import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar";


const User_dashbordLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  )
}

export default User_dashbordLayout;