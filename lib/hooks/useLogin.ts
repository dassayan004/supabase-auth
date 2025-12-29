import { useMutation, useQuery } from "@tanstack/react-query";
import {
  loginSchema,
  LoginInput,
  signUpSchema,
  SignUpInput,
} from "@/lib/validations/auth";
import { getProfile, signIn, signOut, signUp } from "@/functions/auth";

export function useLogin() {
  return useMutation({
    mutationFn: async (input: LoginInput) => {
      const parsed = loginSchema.safeParse(input);
      if (!parsed.success) {
        throw parsed.error;
      }

      const formData = new FormData();
      formData.append("email", input.email);
      formData.append("password", input.password);

      const result = await signIn(formData);

      if ("error" in result) {
        throw new Error(result.error);
      }

      return result;
    },
    onError(error) {
      alert(error.message);
    },
  });
}

export function useSignUp() {
  return useMutation({
    mutationFn: async (input: SignUpInput) => {
      const parsed = signUpSchema.safeParse(input);
      if (!parsed.success) {
        throw parsed.error;
      }
      const formData = new FormData();
      formData.append("username", input.username);
      formData.append("email", input.email);
      formData.append("password", input.password);

      const result = await signUp(formData);

      if ("error" in result) {
        throw new Error(result.error);
      }

      return result;
    },
    onError(error) {
      alert(error.message);
    },
  });
}

export function useSignOut() {
  return useMutation({
    mutationFn: () => signOut(),
  });
}

export function useUser() {
  return useQuery({
    queryKey: ["user"],
    queryFn: getProfile,
  });
}
