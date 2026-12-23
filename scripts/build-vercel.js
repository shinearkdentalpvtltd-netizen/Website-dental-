import fs from "node:fs";
import path from "node:path";
import esbuild from "esbuild";

async function buildVercelOutput() {
  const root = process.cwd();
  const vercelOutputDir = path.join(root, ".vercel", "output");
  const staticDir = path.join(vercelOutputDir, "static");
  const functionsDir = path.join(vercelOutputDir, "functions", "index.func");
  const distClientDir = path.join(root, "dist", "client");
  const distServerDir = path.join(root, "dist", "server");

  // Clean previous .vercel/output
  if (fs.existsSync(vercelOutputDir)) {
    fs.rmSync(vercelOutputDir, { recursive: true, force: true });
  }

  // Create necessary directories
  fs.mkdirSync(staticDir, { recursive: true });
  fs.mkdirSync(functionsDir, { recursive: true });

  // 1. Copy client assets to static/
  if (fs.existsSync(distClientDir)) {
    fs.cpSync(distClientDir, staticDir, { recursive: true });
    console.log("Copied client assets to .vercel/output/static");
  }

  // 2. Write config.json
  const config = {
    version: 3,
    routes: [
      // One canonical host. Both shinearkdental.com and www.shinearkdental.com
      // used to answer 200 with identical pages, splitting ranking signals
      // between two duplicate sites. Canonical tags point at www, so the apex
      // permanently redirects there.
      {
        src: "/(.*)",
        has: [{ type: "host", value: "shinearkdental.com" }],
        status: 308,
        headers: { Location: "https://www.shinearkdental.com/$1" },
      },
      // Pages moved to keyword URLs (SEO plan, Dec 2026). 301 keeps rankings.
      ...[
        ["/invisalign", "/invisalign-bangalore"],
        ["/dental-implants", "/dental-implants-bangalore"],
        ["/all-on-4-dental-implants", "/all-on-4-implants"],
        ["/root-canal-treatment", "/root-canal"],
      ].map(([from, to]) => ({
        src: `${from}/?`,
        status: 301,
        headers: { Location: to },
      })),
      {
        handle: "filesystem",
      },
      {
        src: "/(.*)",
        dest: "/index",
      },
    ],
  };
  fs.writeFileSync(
    path.join(vercelOutputDir, "config.json"),
    JSON.stringify(config, null, 2),
  );

  // 3. Write function config
  const vcConfig = {
    runtime: "nodejs24.x",
    handler: "index.mjs",
    launcherType: "Nodejs",
    shouldAddHelpers: false,
    supportsResponseStreaming: true,
  };
  fs.writeFileSync(
    path.join(functionsDir, ".vc-config.json"),
    JSON.stringify(vcConfig, null, 2),
  );

  const serverEntryName = fs.existsSync(path.join(distServerDir, "server.js"))
    ? "server.js"
    : "index.js";

  const serverPath = path.resolve(distServerDir, serverEntryName);

  // Temporary entry file for esbuild to bundle
  const tempEntryPath = path.join(vercelOutputDir, "temp-entry.mjs");
  const entryCode = `import server from ${JSON.stringify(serverPath)};

async function readRequestBody(req) {
  if (req.body !== undefined && req.body !== null) {
    if (Buffer.isBuffer(req.body)) return req.body;
    if (typeof req.body === "string") return Buffer.from(req.body);
    if (typeof req.body === "object") return Buffer.from(JSON.stringify(req.body));
  }
  if (req.rawBody) {
    if (Buffer.isBuffer(req.rawBody)) return req.rawBody;
    if (typeof req.rawBody === "string") return Buffer.from(req.rawBody);
  }
  
  if (typeof req[Symbol.asyncIterator] === "function") {
    try {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      }
      return chunks.length > 0 ? Buffer.concat(chunks) : undefined;
    } catch {
      // Fallback if asyncIterator fails
    }
  }

  if (typeof req.on === "function" && !req.readableEnded) {
    return new Promise((resolve) => {
      const chunks = [];
      let settled = false;
      const done = () => {
        if (settled) return;
        settled = true;
        resolve(chunks.length > 0 ? Buffer.concat(chunks) : undefined);
      };
      req.on("data", (chunk) => {
        chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
      });
      req.on("end", done);
      req.on("error", done);
      setTimeout(done, 2000); // Guard timeout
    });
  }

  return undefined;
}

export async function handler(req, res) {
  try {
    const protocol = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
    
    // Determine the actual path requested
    let rawUrl = "/";
    if (req.headers["x-forwarded-url"]) {
      rawUrl = req.headers["x-forwarded-url"];
    } else if (req.url && req.url !== "/index" && !req.url.startsWith("/index?")) {
      rawUrl = req.url;
    } else if (req.headers["x-matched-path"] && req.headers["x-matched-path"] !== "/index") {
      rawUrl = req.headers["x-matched-path"];
    } else if (req.url && req.url.startsWith("/index?")) {
      rawUrl = "/" + req.url.slice("/index".length);
    } else {
      rawUrl = "/";
    }

    const fullUrl = new URL(rawUrl, \`\${protocol}://\${host}\`);

    const headers = new Headers();
    if (req.headers) {
      for (const [key, value] of Object.entries(req.headers)) {
        if (value !== undefined && value !== null) {
          try {
            if (Array.isArray(value)) {
              for (const v of value) headers.append(key, String(v));
            } else {
              headers.set(key, String(value));
            }
          } catch {}
        }
      }
    }

    const method = (req.method || "GET").toUpperCase();
    const hasBody = method !== "GET" && method !== "HEAD";
    
    let body = undefined;
    if (hasBody) {
      body = await readRequestBody(req);
    }

    const request = new Request(fullUrl.toString(), {
      method,
      headers,
      body: body || undefined,
      duplex: body ? "half" : undefined,
    });

    const response = await server.fetch(request);
    
    res.statusCode = response.status;

    if (typeof response.headers.getSetCookie === "function") {
      const setCookies = response.headers.getSetCookie();
      if (setCookies && setCookies.length > 0) {
        res.setHeader("set-cookie", setCookies);
      }
    }

    response.headers.forEach((val, key) => {
      if (key.toLowerCase() !== "set-cookie") {
        try {
          res.setHeader(key, val);
        } catch {}
      }
    });

    if (response.body) {
      try {
        const reader = response.body.getReader();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value) {
            res.write(Buffer.isBuffer(value) ? value : Buffer.from(value));
          }
        }
      } catch (streamErr) {
        console.error("Stream reading error:", streamErr);
      } finally {
        res.end();
      }
    } else {
      res.end();
    }
  } catch (err) {
    console.error("Vercel Function Handler Error:", err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("content-type", "text/html; charset=utf-8");
      res.end(\`<!DOCTYPE html><html><body><h1>Internal Server Error</h1><pre>\${err?.stack || err?.message || String(err)}</pre></body></html>\`);
    } else {
      res.end();
    }
  }
}

export default handler;
`;

  fs.writeFileSync(tempEntryPath, entryCode);

  // Bundle the function entry into a self-contained bundle for Vercel
  console.log("Bundling Vercel serverless function with esbuild...");
  await esbuild.build({
    entryPoints: [tempEntryPath],
    bundle: true,
    platform: "node",
    target: "node20",
    format: "esm",
    outfile: path.join(functionsDir, "index.mjs"),
    banner: {
      js: `import { createRequire } from 'node:module'; const require = createRequire(import.meta.url);`,
    },
    logLevel: "info",
  });

  // Clean up temporary entry
  if (fs.existsSync(tempEntryPath)) {
    fs.unlinkSync(tempEntryPath);
  }

  console.log("Successfully generated self-contained .vercel/output for Vercel deployment!");
}

buildVercelOutput().catch((err) => {
  console.error("Failed to build Vercel output:", err);
  process.exit(1);
});
