type BookCoverProps = {
  title: string;
  cover: string;
};

// Cuma gambar buku dengan efek hover 3D — TANPA judul/author di bawahnya
export function BookCoverOnly({ title, cover }: BookCoverProps) {
  return (
    <div className="group relative" style={{ width: "150px", height: "200px" }}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-1 left-4 right-0 z-0 rounded-r-lg border border-neutral-400/50 bg-white shadow-[10px_24px_24px_-14px_rgba(0,0,0,0.22),inset_-2px_0_0_rgba(128,128,128,0.8),inset_-3px_0_0_#dbdbdb,inset_-4px_0_0_white,inset_-5px_0_0_#dbdbdb,inset_-6px_0_0_white,inset_-7px_0_0_#dbdbdb,inset_-8px_0_0_white]"
      />

      <div className="absolute inset-0 z-[2] overflow-hidden rounded-r-lg transition-[transform,box-shadow] duration-300 ease-out transform-gpu [transform:perspective(900px)_rotateY(0deg)] group-hover:[transform:perspective(900px)_rotateY(-18deg)_translateX(-4px)] group-hover:shadow-[16px_24px_26px_-18px_rgba(0,0,0,0.35)]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt={title} className="h-full w-full rounded-r-lg object-cover" />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-1.5 z-[5] w-5 border-l-2 border-black/10"
          style={{
            backgroundImage: "linear-gradient(90deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 100%)",
          }}
        />
      </div>
    </div>
  );
}

type BookCardProps = BookCoverProps & {
  author: string;
  status: string;
};

// Versi lengkap: gambar buku + judul + author di bawahnya (dipakai di dashboard admin)
export default function BookCard({ title, author, status, cover }: BookCardProps) {
  return (
    <div>
      <BookCoverOnly title={title} cover={cover} />
      <p className="mt-4 text-lg font-medium text-black">{title}</p>
      <p className="mt-1 text-sm text-neutral-500">
        {author} <span className="mx-1">|</span> {status}
      </p>
    </div>
  );
}