"use client";

import { useRouter } from "next/navigation";
// import { signIn } from "@/actions/auth";
import AuthButton from "./AuthButton";
import { LoginInput, loginSchema } from "@/lib/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useLogin } from "@/lib/hooks/useLogin";

const LoginForm = () => {
  const router = useRouter();
  const loginMutation = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginInput) => {
    loginMutation.mutate(data, {
      onSuccess: () => {
        router.push("/");
      },
    });
  };
  // const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
  //   event.preventDefault();
  //   setLoading(true);
  //   setError(null);

  //   const formData = new FormData(event.currentTarget);
  //   // const result = await signIn(formData);

  //   // if (result.status === "success") {
  //   //   router.push("/");
  //   // } else {
  //   //   setError(result.status);
  //   // }

  //   setLoading(false);
  // };
  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-4"
      >
        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-200">
            Email
          </label>
          <input
            {...register("email")}
            type="email"
            className="mt-1 w-full px-4 h-10 rounded-md border bg-white text-sm text-gray-700"
          />
          {errors.email && (
            <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium text-gray-200">
            Password
          </label>
          <input
            {...register("password")}
            type="password"
            className="mt-1 w-full px-4 h-10 rounded-md border bg-white text-sm text-gray-700"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Submit */}
        <AuthButton type="login" loading={loginMutation.isPending} />

        {/* Server Error */}
        {loginMutation.isError && (
          <p className="text-red-500 text-sm">
            {(loginMutation.error as Error).message}
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginForm;
