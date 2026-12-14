import WritingHero from "@/app/components/sections/WritingHero";
import WritingContent from "@/app/components/sections/WritingContent";
import { getAllPosts } from "@/app/lib/posts";

// Re-read content from the Google Sheet at most every 5 minutes.
export const revalidate = 300;

export const metadata = {
  title: "Writing — Ali Imran",
};

export default async function WritingPage() {
  const posts = await getAllPosts();

  return (
    <>
      <WritingHero posts={posts.slice(0, 3)} />

      <main className="mx-auto max-w-[1116px] overflow-hidden rounded-b-frame bg-white pb-16">
        <div className="mt-12">
          <WritingContent posts={posts} />
        </div>
      </main>
    </>
  );
}