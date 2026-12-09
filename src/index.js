export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/health') {
      return Response.json({ ok: true, service: 'website-portfolio', platform: 'cloudflare-worker', ts: Date.now() });
    }
    return Response.json({
      project: 'website-portfolio',
      platform: 'cloudflare-worker',
      description: "website yang memperkenalkan diri,bakat,minat,dll",
      path: url.pathname
    });
  }
};
