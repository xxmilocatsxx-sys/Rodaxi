const API_ORIGIN = "https://infinitymetaverse-api.xxmilocatsxx.workers.dev";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // Keep API requests on the RODAXI origin so browser session cookies
    // remain first-party instead of depending on third-party cookie access.
    if (url.pathname === "/api" || url.pathname.startsWith("/api/")) {
      const upstreamUrl = new URL(url.pathname + url.search, API_ORIGIN);
      return fetch(new Request(upstreamUrl.toString(), request));
    }

    // Keep the canonical public profile URL in the browser while serving
    // the existing profile application document.
    const profileMatch = url.pathname.match(/^\/(?:user|users)\/(\d+)\/profile\/?$/i);
    if (request.method === "GET" && profileMatch) {
      // Pass the profile ID as a query parameter to the app document as well
      // as preserving the public URL in the browser. This makes hard refreshes
      // reliably reopen the same profile even if path routing is normalized.
      url.pathname = "/players.html";
      url.searchParams.set("public_id", profileMatch[1]);
      return env.ASSETS.fetch(new Request(url.toString(), request));
    }

    return env.ASSETS.fetch(request);
  }
};
