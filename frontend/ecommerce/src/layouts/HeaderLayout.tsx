import { Link, NavLink, Outlet } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function HeaderLayout() {
  return (
    <>
      <header className="bg-header bg-center bg-cover bg-blue-950 p-2">
        <div className="mx-auto max-w-6xl container py-6">
          <div className="flex justify-around items-center">
            <div>
              <p className="text-4xl font-extrabold text-gray-300 hover:text-gray-400">
                <Link to="/products">Ecommerce Mi Libro</Link>
              </p>
            </div>
            <nav className="flex gap-4">
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-white uppercase font-bold hover:text-gray-400"
                    : "text-gray-300 uppercase hover:text-gray-400"
                }
                to="/products"
              >
                Productos
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-white uppercase font-bold hover:text-gray-400"
                    : "text-gray-300 uppercase hover:text-gray-400"
                }
                to="/orders"
              >
                Ordenes
              </NavLink>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? "text-white uppercase font-bold hover:text-gray-400"
                    : "text-gray-300 uppercase hover:text-gray-400"
                }
                to="/cart"
              >
                Carrito
              </NavLink>
            </nav>
          </div>
        </div>
      </header>
      <main className="mt-2 mx-auto max-w-6xl p-5">
        <ToastContainer />
        <Outlet />
      </main>
    </>
  );
}
