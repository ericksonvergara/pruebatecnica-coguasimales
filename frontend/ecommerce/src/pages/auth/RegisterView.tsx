import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { createUserAccount } from "../../api/AuthAPI";
import type { UserRegisterForm } from "../../types";

export default function RegisterView() {
  const navigate = useNavigate();

  const initialValues: UserRegisterForm = {
    username: "",
    email: "",
    password: "",
  };

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<UserRegisterForm>({ defaultValues: initialValues });

  const password = watch("password");

  const handleRegister = async (formData: UserRegisterForm) => {
    try {
      await createUserAccount(formData);
      navigate("/");
    } catch (error) {
      toast.error("Error al crear la cuenta. Inténtalo de nuevo.");
    }
  };

  return (
    <>
      <h2 className=" text-center font-bold uppercase text-4xl text-gray-700">
        Registrate
      </h2>
      <form
        onSubmit={handleSubmit(handleRegister)}
        className="flex flex-col gap-2 mt-10"
      >
        <input
          className="w-full p-3 border-b border-b-gray-300 "
          placeholder="Usuario"
          {...register("username", {
            required: "El Nombre de usuario es obligatorio",
          })}
        />
        <input
          className="w-full p-3 border-b border-b-gray-300"
          placeholder="Email"
          {...register("email", {
            required: "El Email de registro es obligatorio",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "E-mail no válido",
            },
          })}
        />
        <input
          className="w-full p-3 border-b border-b-gray-300"
          type="password"
          placeholder="Contraseña"
          {...register("password", {
            required: "El Password es obligatorio",
            minLength: {
              value: 8,
              message: "El Password debe ser mínimo de 8 caracteres",
            },
          })}
        />
        {errors.username && (
          <p className="text-red-600 text-center">{errors.username.message}</p>
        )}
        {errors.email && (
          <p className="text-red-600 text-center">{errors.email.message}</p>
        )}
        {errors.password && (
          <p className="text-red-600 text-center">{errors.password.message}</p>
        )}
        <input
          className="bg-blue-950 hover:bg-blue-900 w-full p-3 rounded-2xl text-white font-bold mt-10 text-xl cursor-pointer"
          type="submit"
          value={"Registrarse"}
        />
      </form>
      <nav className="mt-5 flex flex-col space-y-4">
        <Link
          to={"/"}
          className="text-center text-gray-800 hover:text-gray-600 font-normal"
        >
          ¿Ya tienes una cuenta? Inicia sesión aquí
        </Link>
      </nav>
    </>
  );
}
