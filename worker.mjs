// Entry of the deployed Worker (`main` in wrangler.jsonc): OpenNext's generated worker, plus byte ranges for videos.
// Static assets ignore Range and always answer 200 with the whole file. Safari (every iPhone browser) expects a 206
// before it plays a video, and no browser can seek without it, so `run_worker_first` sends the mp4 files through here.
import openNext from "./.open-next/worker.js";

// The Durable Object classes that wrangler.jsonc binds.
export * from "./.open-next/worker.js";

/** The whole video, or the requested slice as 206 (416 when there is none). Null when there is no such file. */
async function video(request, env) {
  const headers = new Headers(request.headers);
  headers.delete("Range");
  headers.delete("If-Range");
  const full = await env.ASSETS.fetch(new Request(request.url, { method: request.method, headers }));
  if (full.status === 404) return null;
  if (full.status !== 200) return full;
  const out = new Headers(full.headers);
  out.set("Accept-Ranges", "bytes");
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
  const ifRange = request.headers.get("If-Range");
  const stale = ifRange !== null && ifRange !== full.headers.get("ETag");
  if (request.method !== "GET" || !range || (!range[1] && !range[2]) || stale) {
    return new Response(full.body, { status: 200, headers: out });
  }

  const body = await full.arrayBuffer();
  const size = body.byteLength;
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) {
    out.delete("Content-Length");
    out.set("Content-Range", `bytes */${size}`);
    return new Response(null, { status: 416, headers: out });
  }
  out.set("Content-Range", `bytes ${start}-${end}/${size}`);
  out.set("Content-Length", String(end - start + 1));
  return new Response(body.slice(start, end + 1), { status: 206, headers: out });
}

const worker = {
  async fetch(request, env, ctx) {
    if (/^(GET|HEAD)$/.test(request.method) && new URL(request.url).pathname.endsWith(".mp4")) {
      const found = await video(request, env);
      if (found) return found;
    }
    return openNext.fetch(request, env, ctx);
  },
};

export default worker;
