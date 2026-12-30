/** Text-only Google Workspace endpoint, or the existing approved multipart provider. */
export async function deliverEnquiry(endpoint: string, data: FormData, request: typeof fetch = fetch) {
  const target = new URL(endpoint);
  const googleScript = target.hostname === "script.google.com" && /^\/macros\/s\/[^/]+\/exec$/.test(target.pathname);
  let body: FormData | URLSearchParams = data;
  if (googleScript) {
    const encoded = new URLSearchParams();
    for (const [key, value] of data) {
      if (typeof value !== "string") throw new Error("attachments unavailable");
      encoded.append(key, value);
    }
    body = encoded;
  }
  const response = await request(endpoint, { method: "POST", body, headers: { Accept: "application/json" }, signal: AbortSignal.timeout(30_000) });
  // Google ContentService redirects its JSON output to a one-time googleusercontent URL.
  // No other redirect is acceptable; a login/error page is never a conversion.
  const validRedirect = googleScript && response.redirected && new URL(response.url).protocol === "https:" && new URL(response.url).hostname === "script.googleusercontent.com";
  const isJson = response.headers.get("content-type")?.includes("application/json");
  if (!response.ok || (response.redirected && !validRedirect) || (!isJson && response.status !== 204)) throw new Error("enquiry not accepted");
  if (isJson) {
    const result = await response.json();
    if (result?.ok !== true && result?.success !== true) throw new Error("enquiry not accepted");
    if (googleScript && result.inquiry_id !== data.get("inquiry_id")) throw new Error("unmatched acknowledgement");
  } else if (googleScript) throw new Error("missing acknowledgement");
}
