import { preview } from "vite";

export async function startPreview() {
  const server = await preview({
    preview: {
      host: "127.0.0.1",
      port: 4173,
      strictPort: true
    }
  });
  return {
    baseUrl: "http://127.0.0.1:4173",
    close: () => new Promise((resolve) => server.httpServer.close(resolve))
  };
}
