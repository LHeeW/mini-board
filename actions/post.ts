"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function createPost(id: string, formData: FormData) {
  const supabase = await createClient();

  const tagIds = formData.getAll("tagIds");

  const data = {
    user_id: id,
    title: formData.get("title") as string,
    content: formData.get("content") as string,
  };

  const { data: post, error } = await supabase
    .from("posts")
    .insert(data)
    .select("id")
    .single();

  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }

  if (tagIds.length > 0) {
    const postTags = tagIds.map((tagId) => ({
      post_id: post.id,
      tag_id: tagId,
    }));

    const { error: postTagsError } = await supabase
      .from("post_tags")
      .insert(postTags);

    if (postTagsError) {
      console.error(postTagsError.message);
      throw new Error(postTagsError.message);
    }
  }

  revalidatePath("/");
}

export async function deletePost(id: string) {
  const supabase = await createClient();

  const { error } = await supabase.from("posts").delete().eq("id", id);

  if (error) {
    console.error(error.message);
    throw new Error(error.message);
  }

  revalidatePath("/");
}
