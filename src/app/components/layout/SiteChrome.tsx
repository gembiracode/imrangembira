import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import StickyFooterLayout from "@/app/components/layout/StickyFooterLayout";

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <StickyFooterLayout footer={<Footer />}>{children}</StickyFooterLayout>
    </>
  );
}
