"use client";
import React, { useState } from "react";

import { useRouter } from "next/navigation";
// import { signUp } from "@/actions/auth";
import AuthButton from "./AuthButton";
import { useSignUp } from "@/lib/hooks/useLogin";
import { SignUpInput, signUpSchema } from "@/lib/validations/auth";
import { zodResolver } from "@hookform/resolvers/zod";
import { error } from "console";
import { useForm } from "react-hook-form";

const SignUpForm = () => {
  const router = useRouter();
  const signUpMutation = useSignUp();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
  });

  const onSubmit = (data: SignUpInput) => {
    signUpMutation.mutate(data, {
      onSuccess: () => router.push("/login"),
    });
  };
  return (
    <div>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full flex flex-col gap-4"
      >
        {/* Username */}
        <div>
          <label className="block text-sm font-medium text-gray-200">
            Username
          </label>
          <input
            {...register("username")}
            className="mt-1 w-full px-4 h-10 rounded-md border bg-white text-sm text-gray-700"
          />
          {errors.username && (
            <p className="text-red-500 text-sm mt-1">
              {errors.username.message}
            </p>
          )}
        </div>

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
        <AuthButton type="Sign up" loading={signUpMutation.isPending} />

        {/* Server Error */}
        {signUpMutation.isError && (
          <p className="text-red-500 text-sm">
            {(signUpMutation.error as Error).message}
          </p>
        )}
      </form>
    </div>
  );
};

export default SignUpForm;
