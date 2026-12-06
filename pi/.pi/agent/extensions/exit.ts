import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

export default function (pi: ExtensionAPI) {
  pi.registerCommand("exit", {
    description: "Quit Pi gracefully",
    handler: async (_args, ctx) => {
      ctx.shutdown();
    },
  });

  pi.on("input", (event, ctx) => {
    if (event.source !== "interactive" || event.text.trim() !== "exit" || event.images?.length) return;
    ctx.shutdown();
    return { action: "handled" };
  });
}
