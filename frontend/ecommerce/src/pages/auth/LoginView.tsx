import { useForm } from "react-hook-form";
import type { UserLoginForm } from "../../types/index";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../../api/AuthAPI";
import { toast } from "react-toastify";

export default function LoginView() {
  const navigate = useNavigate();
  const initialValues: UserLoginForm = {
    username: "",
    password: "",
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: initialValues });

  const handleLogin = async (formData: UserLoginForm) => {
    try {
      await loginUser(formData);
      navigate("/products");
    } catch (error) {
      toast.error("Algo falló, comprueba tus credenciales");
    }
  };
  return (
    <>
      <h2 className="text-center font-bold uppercase text-4xl text-gray-700">
        Ingresa
      </h2>
      <form
        onSubmit={handleSubmit(handleLogin)}
        className="flex flex-col gap-2 mt-10"
      >
        <input
          className="w-full p-3 border-b border-b-gray-300 "
          placeholder="Usuario"
          {...register("username", {
            required: "El usuario es obligatorio",
          })}
        />
        <input
          className="w-full p-3 border-b border-b-gray-300"
          type="password"
          placeholder="Contraseña"
          {...register("password", {
            required: "El Password es obligatorio",
          })}
        />
        {errors.username && (
          <p className="text-red-600 text-center">Olvidaste tu usario</p>
        )}
        {errors.password && (
          <p className="text-red-600 text-center">Olvidaste la contraseña</p>
        )}
        <input
          className="bg-blue-950 hover:bg-blue-900 w-full p-3 rounded-2xl text-white font-bold mt-10 text-xl cursor-pointer"
          type="submit"
          value={"Ingresar"}
        />
      </form>
      <nav className="mt-5 flex flex-col space-y-4 ">
        <Link
          to={"/auth/register"}
          className="text-center text-gray-800 hover:text-gray-600 font-normal"
        >
          ¿No estás registrado? crea una cuenta aquí
        </Link>
      </nav>
    </>
  );
}
