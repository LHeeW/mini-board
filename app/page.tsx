import Createpost from "@/components/CreatePost";
import ReadPost from "@/components/ReadPost";

export default function Home() {
  return (
    <main className="flex flex-col gap-20">
      <Createpost />
      <ReadPost />
    </main>
  );
}
