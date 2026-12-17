const server = Bun.serve({
  port: 3000,
  routes: {
    "/": () =>
      new Response("<h1>NoanWasTaken</h1>", {
        headers: {
          "Content-Type": "text/html",
        },
      }),
    "/version": async () =>
      new Response(await Bun.spawn(["speedtest", "--version"]).stdout.text(), {
        headers: {
          "Content-Type": "text/plain",
        },
      }),
    "/test": async (req, server) => {
      server.timeout(req, 0);
      return new Response(
        await Bun.spawn([
          "speedtest",
          "--format=json",
          "--progress=yes",
          "--accept-license",
          "--accept-gdpr",
        ]).stdout.text(),
      );
    },

    "/live": async (req, server) => {
      console.log("running live test");
      server.timeout(req, 0);

      return new Response(
        async function* () {
          const child = Bun.spawn(
            [
              "speedtest",
              "--format=json",
              "--progress=yes",
              "--accept-license",
              "--accept-gdpr",
            ],
            { stdout: "pipe" },
          );
          const decoder = new TextDecoder();
          for await (const chunk of child.stdout) {
            let line: string = decoder.decode(chunk, { stream: true });
            if (line.endsWith("\n") || line.endsWith("\n\n")) {
              console.log("-------- it does ! --------" + line);
              yield `data: ${line} \n\n`;
            }
          }
        },
        {
          headers: {
            "Content-Type": "text/event-stream",
          },
        },
      );
    },
  },
});

console.log("bun server running on " + server.url);
