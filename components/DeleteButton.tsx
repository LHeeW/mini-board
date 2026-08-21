import { deletePost } from "@/actions/post";

export function DeletePost({ id }: { id: string }) {
  const deletePostWithId = deletePost.bind(null, id);

  return (
    <form action={deletePostWithId}>
      <button type="submit" className="text-red-300 cursor-pointer">
        삭제
      </button>
    </form>
  );
}
