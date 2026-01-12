const server = Bun.serve({
  port: 3000,

  async fetch(req) {
    const url = new URL(req.url);

    let filePath = "public" + url.pathname;
    if (url.pathname === "/") {
      filePath = "public/index.html";
    }

    const file = Bun.file(filePath);

    if (await file.exists()) {
      return new Response(file);
    }

    return new Response("404 - Not Found", { status: 404 });
  },
});

console.log(`🚀 Serveur lancé sur http://localhost:${server.port}`);
