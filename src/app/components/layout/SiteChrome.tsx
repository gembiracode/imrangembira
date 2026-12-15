import Header from "@/app/components/Header";
import Footer from "@/app/components/Footer";
import StickyFooterLayout from "@/app/components/layout/StickyFooterLayout";
import { getDictionary, type Lang } from "@/app/i18n";

export default function SiteChrome({ children, lang }: { children: React.ReactNode; lang: Lang }) {
  const t = getDictionary(lang);
  return (
    <>
      <Header lang={lang} nav={t.nav} labels={t.header} />
      <StickyFooterLayout footer={<Footer lang={lang} />}>{children}</StickyFooterLayout>
    </>
  );
}
