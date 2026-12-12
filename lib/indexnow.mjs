export const INDEXNOW_HOST = "connectionshint.app";
export const INDEXNOW_KEY = "7f9c4e2a8b1d6f039a5c2e4b8d1f7a36";
export const INDEXNOW_KEY_LOCATION = `https://${INDEXNOW_HOST}/${INDEXNOW_KEY}.txt`;
export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

/**
 * Notify Bing / IndexNow-compatible search engines of updated URLs.
 * Fails softly so callers (cron workers or scripts) are never blocked.
 */
export async function submitIndexNow(urls) {
  const uniqueUrls = [...new Set(
    (urls || [])
      .filter((u) => typeof u === "string" && u.startsWith(`https://${INDEXNOW_HOST}`))
  )];
  if (uniqueUrls.length === 0) return { ok: false, skipped: true };

  try {
    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({
        host: INDEXNOW_HOST,
        key: INDEXNOW_KEY,
        keyLocation: INDEXNOW_KEY_LOCATION,
        urlList: uniqueUrls,
      }),
      signal: AbortSignal.timeout(15000),
    });
    return { ok: res.ok, status: res.status, count: uniqueUrls.length };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : String(err),
      count: uniqueUrls.length,
    };
  }
}
