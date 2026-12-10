/** Cloudflare Worker entry point for the vinext-starter template. */
import { handleImageOptimization, DEFAULT_DEVICE_SIZES, DEFAULT_IMAGE_SIZES } from "vinext/server/image-optimization";
import handler from "vinext/server/app-router-entry";
import clientHtml from "../../../02-前端多端/website/public/client-app/index.html?raw";

interface Env {
  ASSETS: Fetcher;
  DB: D1Database;
  CLIENT_API_ORIGIN?: string;
  IMAGES: {
    input(stream: ReadableStream): {
      transform(options: Record<string, unknown>): {
        output(options: { format: string; quality: number }): Promise<{ response(): Response }>;
      };
    };
  };
}

interface ExecutionContext {
  waitUntil(promise: Promise<unknown>): void;
  passThroughOnException(): void;
}

// Image security config. SVG sources with .svg extension auto-skip the
// optimization endpoint on the client side (served directly, no proxy).
// To route SVGs through the optimizer (with security headers), set
// dangerouslyAllowSVG: true in next.config.js and uncomment below:
// const imageConfig: ImageConfig = { dangerouslyAllowSVG: true };

const worker = {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/_vinext/image") {
      const allowedWidths = [...DEFAULT_DEVICE_SIZES, ...DEFAULT_IMAGE_SIZES];
      return handleImageOptimization(request, {
        fetchAsset: (path) => env.ASSETS.fetch(new Request(new URL(path, request.url))),
        transformImage: async (body, { width, format, quality }) => {
          const result = await env.IMAGES.input(body).transform(width > 0 ? { width } : {}).output({ format, quality });
          return result.response();
        },
      }, allowedWidths);
    }

    const clientAsset = url.pathname.startsWith('/client-app/');
    const catalogAsset = url.pathname.startsWith('/route-catalog/');
    const clientPage = url.pathname === '/client';
    const response = (clientAsset||catalogAsset) && env?.ASSETS ? await env.ASSETS.fetch(request) : clientAsset && url.pathname === '/client-app/index.html' ? new Response(clientHtml, {headers:{'content-type':'text/html; charset=utf-8'}}) : await handler.fetch(request, env, ctx);
    let clientApiOrigin = '';
    try { const endpoint = new URL(env?.CLIENT_API_ORIGIN || 'https://cloud1-d9g4fl3fu2491914f-1499973049.ap-shanghai.app.tcloudbase.com'); if (endpoint.protocol === 'https:') clientApiOrigin = endpoint.origin; } catch { /* Invalid optional origin safely leaves the relay unavailable. */ }
    const headers = new Headers(response.headers);
    if (url.pathname.startsWith('/client-app/static/offline-maps/')) {
      headers.set('Access-Control-Allow-Origin', '*');
      headers.set('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
      headers.set('Access-Control-Expose-Headers', 'Content-Length');
    }
    headers.set("X-Content-Type-Options", "nosniff");
    headers.set("X-Frame-Options", clientAsset ? "SAMEORIGIN" : "DENY");
    headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
    headers.set("Permissions-Policy", `${clientAsset || clientPage ? "camera=(self)" : "camera=()"}, microphone=(), geolocation=(self)`);
    const contentSecurityPolicy = [
      "default-src 'self'",
      "base-uri 'self'",
      "form-action 'self'",
      clientAsset ? "frame-ancestors 'self'" : "frame-ancestors 'none'",
      "frame-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' blob:",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://images.unsplash.com https://tiles.openfreemap.org https://gibs.earthdata.nasa.gov",
      "font-src 'self' data: https://tiles.openfreemap.org",
      `connect-src 'self' https://tiles.openfreemap.org https://www.weather.com.cn https://raw.githubusercontent.com https://gibs.earthdata.nasa.gov ${clientApiOrigin}`,
      "worker-src 'self' blob:",
      "object-src 'none'",
    ];
    // A LAN review build is intentionally served over HTTP. Applying this
    // directive there makes Safari rewrite its own CSS and JS URLs to HTTPS,
    // leaving the real iPhone with unstyled, non-interactive server HTML.
    if (url.protocol === "https:") contentSecurityPolicy.push("upgrade-insecure-requests");
    headers.set(
      "Content-Security-Policy",
      contentSecurityPolicy.join("; "),
    );
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  },
};

export default worker;
