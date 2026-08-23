import Image from "next/image";
import Link from "next/link";
import { getAllPosts, getPostsCount } from "@/app/lib/posts";
import { getWorksCount, getClientsCount } from "@/app/lib/works";
import { getAllBooksWithNotes, getBooksCount, getBookStatus } from "@/app/lib/reading";
import { getGreeting, formatIndonesianDate } from "@/app/lib/content-utils";
import DashboardStatCard from "@/app/admin/components/DashboardStatCard";
import DashboardBookCard from "@/app/admin/components/DashboardBookCard";
import DashboardPostRow from "@/app/admin/components/DashboardPostRow";

export default async function AdminDashboard() {
  const [postsCount, clientsCount, worksCount, booksCount, allPosts, allBooks] = await Promise.all([
    getPostsCount(),
    getClientsCount(),
    getWorksCount(),
    getBooksCount(),
    getAllPosts(),
    getAllBooksWithNotes(),
  ]);

  const recentPosts = allPosts.slice(0, 3);
  const recentBooks = allBooks.filter((b) => b.reading_notes.length > 0).slice(0, 3);
  const today = formatIndonesianDate(new Date().toISOString());

  return (
    <div className="relative">
      <Image
        src="/images/supergraphic-2.png"
        alt=""
        aria-hidden
        width={632}
        height={948}
        className="pointer-events-none absolute left-[566px] top-[-255px] z-0 hidden -rotate-[20.66deg] select-none lg:block"
      />

      <div className="relative z-10">
        <h1 className="text-2xl font-medium text-black">
          👋 {getGreeting()} Imran, Semangat terus ya!
        </h1>
        <p className="mt-2 text-neutral-500">{today}</p>

        <div className="mt-8 grid grid-cols-2 gap-4 lg:w-[600px]">
          <DashboardStatCard label="Total Tulisan" value={postsCount} />
          <DashboardStatCard label="Total Bacaan" value={booksCount} />
          <DashboardStatCard label="Client" value={clientsCount} />
          <DashboardStatCard label="Projek" value={worksCount} />
        </div>

        <div className="mt-8 rounded-2xl bg-white p-8">
          <h2 className="text-xl font-medium text-black">Buku terakhir yang saya baca</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-3">
            {recentBooks.length === 0 && (
              <p className="text-sm text-neutral-500">Belum ada buku dengan catatan baca.</p>
            )}
            {recentBooks.map((book) => (
              <Link key={book.id} href={`/admin/books/${book.id}/edit`}>
                <DashboardBookCard
                  title={book.title}
                  author={book.author?.name ?? "Tanpa penulis"}
                  status={getBookStatus(book)}
                  cover={book.cover_image_url ?? "/images/image-blog/blog-thumb-1.png"}
                />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-8">
          <h2 className="text-xl font-medium text-black">Tulisan terakhir saya</h2>
          <div className="mt-2 flex flex-col">
            {recentPosts.length === 0 && (
              <p className="py-6 text-sm text-neutral-500">Belum ada tulisan.</p>
            )}
            {recentPosts.map((post) => (
              <DashboardPostRow key={post.id} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}