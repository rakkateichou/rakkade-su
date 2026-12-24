import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default {
  ...defineCloudflareConfig(),
  // `bun run build` runs OpenNext, so it has to call Next.js directly.
  buildCommand: "bunx next build",
};
