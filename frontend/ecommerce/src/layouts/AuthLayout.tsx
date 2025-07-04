import { Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export default function AuthLayout() {
  return (
    <>
      <div className="bg-gray-100 flex min-h-screen ">
        <div className="p-10 lg:p-15 sm:m-auto mx-auto w-md rounded-2xl lg:shadow-lg sm:bg-white">
          <Outlet />
        </div>
        <ToastContainer />
      </div>
    </>
  );
}
