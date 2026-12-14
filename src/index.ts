const server = Bun.serve({
  port: 3000,
  routes: {
    "/": () =>
      new Response("<h1>NoanWasTaken</h1>", {
        headers: {
          "Content-Type": "text/html",
        },
      }),
  },
});
console.log("bun server running on " + server.url);
