import fs from "node:fs";
import path from "node:path";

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
    runtime: "nodejs22.x",
    handler: "index.mjs",
    launcherType: "Nodejs",
    supportsResponseStreaming: true,
  };
  fs.writeFileSync(
    path.join(functionsDir, ".vc-config.json"),
    JSON.stringify(vcConfig, null, 2),
  );

  // 4. Copy dist/server inside functions folder or write index.mjs
  // Copy dist/server to functions/index.func/dist/server so it's self-contained
  const fnDistServer = path.join(functionsDir, "dist", "server");
  if (fs.existsSync(distServerDir)) {
    fs.cpSync(distServerDir, fnDistServer, { recursive: true });
  }

  // Also copy package.json for module resolution
  const pkgPath = path.join(root, "package.json");
  if (fs.existsSync(pkgPath)) {
    const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf-8"));
    // Keep dependencies in function package.json
    fs.writeFileSync(
      path.join(functionsDir, "package.json"),
      JSON.stringify(
        {
          type: "module",
          dependencies: pkg.dependencies || {},
        },
        null,
        2,
      ),
    );
  }

  const serverEntryName = fs.existsSync(path.join(distServerDir, "server.js"))
    ? "server.js"
    : "index.js";

  // Write function entry
  const fnCode = `import server from "./dist/server/${serverEntryName}";

export default async function handler(req, res) {
  try {
    const protocol = req.headers["x-forwarded-proto"] || "https";
    const host = req.headers["x-forwarded-host"] || req.headers.host || "localhost";
    const fullUrl = new URL(req.url, \`\${protocol}://\${host}\`);

    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (value !== undefined) {
        if (Array.isArray(value)) {
          for (const v of value) headers.append(key, v);
        } else {
          headers.set(key, String(value));
        }
      }
    }

    const method = req.method || "GET";
    const hasBody = method !== "GET" && method !== "HEAD";
    
    // Read body buffer if needed
    let body = undefined;
    if (hasBody) {
      const chunks = [];
      for await (const chunk of req) {
        chunks.push(chunk);
      }
      body = Buffer.concat(chunks);
    }

    const request = new Request(fullUrl.toString(), {
      method,
      headers,
      body,
      duplex: "half",
    });

    const response = await server.fetch(request);
    
    res.statusCode = response.status;
    response.headers.forEach((val, key) => {
      res.setHeader(key, val);
    });

    if (response.body) {
      const reader = response.body.getReader();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        res.write(value);
      }
      res.end();
    } else {
      res.end();
    }
  } catch (err) {
    console.error("Vercel Function Error:", err);
    if (!res.headersSent) {
      res.statusCode = 500;
      res.setHeader("content-type", "text/plain");
    }
    res.end("Internal Server Error");
  }
}
`;

  fs.writeFileSync(path.join(functionsDir, "index.mjs"), fnCode);
  console.log("Successfully generated .vercel/output for Vercel deployment!");
}

buildVercelOutput().catch((err) => {
  console.error("Failed to build Vercel output:", err);
  process.exit(1);
});
