"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, PlusCircle, Users, Briefcase, BookOpen, LogOut, Users2 } from "lucide-react";
import { logout } from "@/app/admin/login/actions";

type Props = {
  userEmail: string;
};



const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/clients", label: "Client", icon: Users },
  { href: "/admin/works", label: "Works", icon: Briefcase },
  { href: "/admin/books", label: "Reading", icon: BookOpen },
  { href: "/admin/posts", label: "Semua Post", icon: FileText },
  { href: "/admin/posts/new", label: "Post Baru", icon: PlusCircle },
  { href: "/admin/authors", label: "Penulis", icon: Users2 },
];

export default function Sidebar({ userEmail }: Props) {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-neutral-200 bg-white">
      <div className="flex h-16 items-center border-b border-neutral-200 px-6">
        <Link href="/admin" className="text-sm font-semibold tracking-tight text-black">
          imran.gembira
          <span className="ml-1 font-normal text-neutral-400">/ admin</span>
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-6">
        <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-neutral-400">
          Menu
        </p>

        {navItems.map(({ href, label, icon: Icon }) => {
  const isActive =
    href === "/admin"
      ? pathname === "/admin"
      : href === "/admin/posts/new"
      ? pathname === "/admin/posts/new"
      : href === "/admin/posts"
      ? pathname.startsWith("/admin/posts") && pathname !== "/admin/posts/new"
      : pathname.startsWith(href);

  return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                isActive
                  ? "bg-black font-medium text-white"
                  : "text-neutral-600 hover:bg-neutral-100 hover:text-black"
              }`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-neutral-200 p-4">
        <p className="truncate px-2 text-xs text-neutral-400">Masuk sebagai</p>
        <p className="truncate px-2 text-sm font-medium text-black">{userEmail}</p>
        <form action={logout} className="mt-3">
          <button
            type="submit"
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-neutral-500 transition-colors hover:bg-neutral-100 hover:text-black"
          >
            <LogOut size={16} />
            Keluar
          </button>
        </form>
      </div>
    </aside>
  );
}