import { createPost } from "@/actions/post";
import { createClient } from "@/lib/supabase/server";

export default async function Createpost() {
  const supabase = await createClient();
  const { data: user, error: userError } = await supabase.auth.getClaims();
  const { data: tags, error: tagsError } = await supabase
    .from("tags")
    .select("*");

  if (userError || !user?.claims.sub || tagsError) {
    throw new Error("로그인이 필요합니다.");
  }

  const createPostWithId = createPost.bind(null, user.claims.sub);

  return (
    <div>
      <h1>현재 로그인한 사용자 : {user && user.claims.user_metadata!.bio}</h1>
      <form action={createPostWithId}>
        <input type="text" name="title" placeholder="Input Title..." />
        <input type="text" name="content" placeholder="Input Content..." />
        {tags.map((tag) => (
          <div key={tag.id}>
            <input id={tag.id} type="checkbox" name="tagIds" value={tag.id} />
            <label htmlFor={tag.id}>{tag.name}</label>
          </div>
        ))}
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
