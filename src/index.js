// Jobday site Worker: host-based 301 redirects to the canonical host,
// everything else is served from static assets (./public).
const CANONICAL_HOST = "jobday.app";
const REDIRECT_HOSTS = new Set(["www.jobday.app", "scheduler.aiconspro.com"]);

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const policyAlias = url.pathname === "/policy" || url.pathname === "/policy.html";
    if (policyAlias) url.pathname = "/privacy";
    if (REDIRECT_HOSTS.has(url.hostname)) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      url.port = "";
      return Response.redirect(url.toString(), 301); // keeps path + query
    }
    if (policyAlias) return new Response(null, { status: 301, headers: { Location: url.pathname + url.search } });
    return env.ASSETS.fetch(request);
  },
};
