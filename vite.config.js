import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { lingui } from "@lingui/vite-plugin";

export default defineConfig({
  plugins: [
    react(),
    lingui({ macroTransform: true }),
  ],
});

// Uncaught Error: The macro you imported from "@lingui/react/macro" is being executed outside the context of compilation. 
// This indicates that you don't configured correctly one of the "babel-plugin-macros" / "@lingui/swc-plugin" / "babel-plugin-lingui-macro" 
// Additionally, dynamic imports — e.g., await import('@lingui/react/macro') — are not supported.
//     <anonymous> browser.mjs:7
