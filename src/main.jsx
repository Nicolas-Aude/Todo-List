import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { i18n, I18nProvider, activate } from "./i18n";
import { HashRouter } from "react-router";

async function startApp() {
  try {
    await activate("en");

    createRoot(document.getElementById("root")).render(
      <StrictMode>
        <HashRouter>
          <I18nProvider i18n={i18n}>
            <App />
          </I18nProvider>
        </HashRouter>
      </StrictMode>,
    );
  } catch (error) {
    console.error("Erreur lors du chargement de Lingui :", error);
  }
}

startApp();
