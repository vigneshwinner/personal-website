// Dev server: bun start  →  http://localhost:4000  (override with PORT=5000 bun start)
// Serves the repo root so site/ can reach ../images/.
const port = Number(process.env.PORT) || 4000;
Bun.serve({
  port,
  fetch(req) {
    const path = decodeURIComponent(new URL(req.url).pathname);
    if (path.includes("..")) return new Response("nope", { status: 400 });
    if (path === "/") return Response.redirect("/site/", 302);
    const file = Bun.file("." + (path.endsWith("/") ? path + "index.html" : path));
    return file.exists().then(ok => ok ? new Response(file) : new Response("not found", { status: 404 }));
  },
});
console.log(`→ http://localhost:${port}`);
