import { createApp } from "./app.js";

const port = Number(process.env.PORT) || 3000;

const server = createApp().listen(port, () => {
  console.log(`Listening on http://localhost:${port}`);
});

// Shut down cleanly when stopped (Ctrl+C, or `docker stop`, which sends SIGTERM).
// Without this, Node running as a container's main process ignores SIGTERM
// and Docker has to wait 10 seconds before force-killing it.
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    console.log(`${signal} received, shutting down`);
    server.close(() => process.exit(0));
    server.closeAllConnections();
  });
}
