import type { Metadata } from "next";
import { createClient } from "@/app/lib/supabase/server";
import Sidebar from "@/app/admin/components/Sidebar";
import Topbar from "@/app/admin/components/Topbar";

export const metadata: Metadata = {
  title: "Admin — Ali Imran",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return <div className="min-h-screen bg-neutral-50">{children}</div>;
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <Sidebar userEmail={user.email ?? ""} />
      <div className="pl-64">
        <Topbar />
        <main className="mx-auto max-w-5xl px-8 py-10">{children}</main>
      </div>
    </div>
  );
}