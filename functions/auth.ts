"use server";

import { signUpSchema } from "@/lib/validations/auth";
import { getSupabaseServerClient } from "@/utils/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function getUserSession() {
  const supabase = await getSupabaseServerClient();
  const { data, error } = await supabase.auth.getUser();
  if (error) {
    return null;
  }
  return { status: "success", user: data?.user };
}

export async function signUp(formData: FormData) {
  const supabase = await getSupabaseServerClient();

  const credentials = {
    username: formData.get("username") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { error, data: userData } = await supabase.auth.signUp({
    email: credentials.email,
    password: credentials.password,
    options: {
      data: {
        username: credentials.username,
      },
    },
  });
  if (error) return { error: error.message };

  revalidatePath("/");

  return { status: "success", user: userData.user };
}
export async function signIn(formData: FormData) {
  const supabase = await getSupabaseServerClient();

  const credentials = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { error, data } = await supabase.auth.signInWithPassword({
    email: credentials.email,
    password: credentials.password,
  });

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/", "layout");
  return { status: "success", user: data.user };
}
export async function signOut() {
  const supabase = await getSupabaseServerClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    return { error: error.message };
  }
  revalidatePath("/", "layout");
  redirect("/login");
}
export async function useHasPermission(permission: []) {
  const data = await getUserSession();
  return data?.user?.app_metadata?.perms?.includes(permission);
}
export async function getProfile() {
  const supabase = await getSupabaseServerClient();
  const {
    data: { session },
  } = await supabase.auth.getSession();

  const res = await fetch(`${process.env.NEST_API_URL}/auth/me`, {
    headers: {
      Authorization: `Bearer ${session?.access_token}`,
    },
    cache: "no-store",
  });

  return res.json();
}
