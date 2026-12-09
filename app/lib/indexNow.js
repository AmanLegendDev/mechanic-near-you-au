/*
 * IndexNow: tells Bing (and Copilot / ChatGPT search, which use Bing),
 * Yandex and other IndexNow engines straight away when a page is
 * published or updated.
 *
 * The key file lives at /public/<INDEXNOW_KEY>.txt.
 * Errors are logged and never break the admin request.
 */

const SITE_URL = "https://www.mechanicnearyou.com.au";
const INDEXNOW_KEY = "ca2aa1870feaecd0487e3197974ee012";

export async function pingIndexNow(paths) {
  const urlList = (Array.isArray(paths) ? paths : [paths])
    .filter(Boolean)
    .map((path) => (path.startsWith("http") ? path : `${SITE_URL}${path}`));

  if (urlList.length === 0 || process.env.NODE_ENV !== "production") {
    return;
  }

  try {
    await fetch("https://api.indexnow.org/indexnow", {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: "www.mechanicnearyou.com.au",
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList,
      }),
      signal: AbortSignal.timeout(3000),
    });
  } catch (error) {
    console.log("IndexNow ping failed:", error?.message);
  }
}
