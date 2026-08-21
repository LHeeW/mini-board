"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function loginAuth(formData: FormData) {
  const supabase = await createClient();

  const credentials = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
  };

  const { error } = await supabase.auth.signInWithPassword(credentials);

  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }

  revalidatePath("/");
  redirect("/");
}

export async function signupAuth(formData: FormData) {
  const supabase = await createClient();

  const credentials = {
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    options: {
      data: {
        bio: formData.get("bio") as string,
      },
    },
  };

  const { error } = await supabase.auth.signUp(credentials);

  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }

  revalidatePath("/");
  redirect("/");
}
