import { registerHooks } from "node:module";

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "cloudflare:workers") {
      return {
        shortCircuit: true,
        url: "data:text/javascript,export const env = {}; export const waitUntil = () => {};",
      };
    }
    return nextResolve(specifier, context);
  },
});
