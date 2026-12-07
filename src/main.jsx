import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import "./index.css";
import { LanguageProvider } from "./Context/context.jsx";
import { ConversationsProvider } from "./Context/ConversationsContext.jsx";
import { SettingsProvider } from "./Context/SettingsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <SettingsProvider>
          <ConversationsProvider>
            <App />
          </ConversationsProvider>
        </SettingsProvider>
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
);
