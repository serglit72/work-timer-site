// Redirect legacy hosts and privacy URLs before serving static assets.
const CANONICAL_HOST = "jobday.app";
const REDIRECT_HOSTS = new Set(["www.jobday.app", "scheduler.aiconspro.com"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const legacyPrivacy = url.pathname === "/privacy" || url.pathname === "/privacy.html";
    if (legacyPrivacy) url.pathname = "/policy";

    if (REDIRECT_HOSTS.has(url.hostname)) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      url.port = "";
      return Response.redirect(url.toString(), 301);
    }
    if (legacyPrivacy) {
      return new Response(null, {
        status: 301,
        headers: { Location: url.pathname + url.search },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
