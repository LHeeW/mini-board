import { createClient } from "@/lib/supabase/server";
import { DeletePost } from "./DeleteButton";

export default async function ReadPost() {
  const supabase = await createClient();
  const { data: user, error: userError } = await supabase.auth.getClaims();
  const { data: posts, error: postsError } = await supabase
    .from("posts")
    .select(
      `id,title,content,user_id,profiles(id,bio),post_tags(tags(id,name))`,
    );
  const currentUser = user?.claims.sub;

  if (postsError || userError) {
    throw new Error("에러뜸");
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <div key={post.id} className="flex gap-4 items-start">
          <div className="flex flex-col">
            <div>user : {post.profiles?.bio}</div>
            <div>title : {post.title}</div>
            <div>content : {post.content}</div>
            {post.post_tags.length > 0 && (
              <div>
                tags:{" "}
                {post.post_tags
                  .map((tag) => tag.tags.name)
                  .filter(Boolean)
                  .join(", ")}
              </div>
            )}
          </div>

          {currentUser === post.user_id && (
            <div className="flex gap-2">
              <form action="">
                <button type="submit" className="text-blue-300 cursor-pointer">
                  수정
                </button>
              </form>
              <DeletePost id={post.id} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
