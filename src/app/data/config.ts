// Google Sheet that holds the website content (tabs: Projects, Clients, Books, Notes, Articles, Settings).
// The sheet must be shared as "Anyone with the link: Viewer". If it can't be read,
// the site falls back to the data files in this folder.
export const CONTENT_SHEET_ID = "1ma5rYLHi5OdBeYfdNfEPb5rVKCPEsSwMa3iGjpzVkSM";

// How often (in seconds) the site re-reads the sheet and article docs.
// Keep in sync with `export const revalidate` in the pages.
export const CONTENT_REVALIDATE_SECONDS = 300;

// Image hosts the site may load. Must match images.remotePatterns in next.config.ts.
export const ALLOWED_IMAGE_HOSTS = [
  "images.unsplash.com",
  "covers.openlibrary.org",
  "lh3.googleusercontent.com",
  "figma-alpha-api.s3.us-west-2.amazonaws.com",
];

// Public address of the site, used for canonical links, the sitemap and link previews.
// Set NEXT_PUBLIC_SITE_URL in Vercel when the site moves to its own domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://imrangembira.vercel.app").replace(/\/$/, "");
