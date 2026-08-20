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
    runtime: "nodejs20.x",
    handler: "index.mjs",
    launcherType: "Nodejs",
    shouldAddHelpers: true,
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

export default async function handler(req, res) {
  try {
    const protocol = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
    
    // Determine the actual path requested (Vercel routes via dest: /index)
    let rawUrl = req.headers["x-forwarded-url"] || req.headers["x-matched-path"] || req.url || "/";
    if (rawUrl === "/index") {
      rawUrl = "/";
    } else if (rawUrl.startsWith("/index?")) {
      rawUrl = "/" + rawUrl.slice("/index".length);
    }

    const fullUrl = new URL(rawUrl, \`\${protocol}://\${host}\`);

    const headers = new Headers();
    if (req.headers) {
      for (const [key, value] of Object.entries(req.headers)) {
        if (value !== undefined && value !== null) {
          if (Array.isArray(value)) {
            for (const v of value) headers.append(key, String(v));
          } else {
            headers.set(key, String(value));
          }
        }
      }
    }

    const method = (req.method || "GET").toUpperCase();
    const hasBody = method !== "GET" && method !== "HEAD";
    
    let body = undefined;
    if (hasBody) {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(chunk);
      }
      if (chunks.length > 0) {
        body = Buffer.concat(chunks);
      }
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
        res.setHeader(key, val);
      }
    });

    if (response.body) {
      const reader = response.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (value) {
          res.write(Buffer.isBuffer(value) ? value : Buffer.from(value));
        }
      }
      res.end();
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
