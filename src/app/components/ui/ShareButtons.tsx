"use client";

import { useSyncExternalStore } from "react";

function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function WhatsAppIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
      <path d="M12.017 2.003c-5.531 0-10.017 4.486-10.017 10.017 0 1.767.464 3.492 1.346 5.008L2 22l5.117-1.334a9.972 9.972 0 004.9 1.284h.004c5.531 0 10.017-4.486 10.017-10.017 0-2.675-1.041-5.19-2.933-7.083A9.937 9.937 0 0012.017 2.003zm0 18.335h-.003a8.315 8.315 0 01-4.24-1.162l-.304-.181-3.037.792.81-2.961-.198-.304a8.313 8.313 0 01-1.274-4.436c0-4.596 3.74-8.335 8.339-8.335 2.226 0 4.318.868 5.892 2.443a8.279 8.279 0 012.44 5.897c0 4.596-3.74 8.247-8.425 8.247z" />
    </svg>
  );
}

function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" strokeWidth="2.5" />
    </svg>
  );
}

type ShareLabels = {
  share: string;
  linkCopied: string;
  shareToX: string;
  shareToWhatsApp: string;
  shareToInstagram: string;
};

export default function ShareButtons({ title, labels }: { title: string; labels: ShareLabels }) {
  // The page address, read in the browser (empty while rendering on the server).
  const url = useSyncExternalStore(
    () => () => {},
    () => window.location.href,
    () => "",
  );

  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;
  const twitterHref = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;

  async function handleInstagramClick() {
    if (!url) return;
    await navigator.clipboard.writeText(url);
    alert(labels.linkCopied);
  }

  const iconButtonClass =
    "flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-black transition-colors hover:bg-neutral-200";

  return (
    <div>
      <p className="text-sm font-semibold text-black">{labels.share}</p>
      <div className="mt-3 flex items-center gap-3">
        <a
          href={twitterHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels.shareToX}
          className={iconButtonClass}
        >
          <XIcon width={18} height={18} />
        </a>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={labels.shareToWhatsApp}
          className={iconButtonClass}
        >
          <WhatsAppIcon width={20} height={20} />
        </a>
        <button
  type="button"
  onClick={handleInstagramClick}
  aria-label={labels.shareToInstagram}
  className={iconButtonClass}
>
  <InstagramIcon width={18} height={18} />
</button>
      </div>
    </div>
  );
}