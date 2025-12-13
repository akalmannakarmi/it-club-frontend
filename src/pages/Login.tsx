import { useForm } from "react-hook-form";
import { useMutation } from "@tanstack/react-query";
import { login } from "../api/auth";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { register, handleSubmit } = useForm();
  const { loginUser } = useAuth();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      loginUser(data.access, data.refresh);
      navigate("/");
    },
  });

  return (
    <form
      onSubmit={handleSubmit((data) => mutation.mutate(data))}
      className="max-w-sm mx-auto mt-20 space-y-4"
    >
      <input
        {...register("username")}
        placeholder="Username"
        className="border p-2 w-full"
      />
      <input
        {...register("password")}
        type="password"
        placeholder="Password"
        className="border p-2 w-full"
      />
      <button className="bg-blue-500 text-white w-full p-2">
        Login
      </button>
    </form>
  );
}
