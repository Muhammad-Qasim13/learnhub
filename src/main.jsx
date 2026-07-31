import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { ensureDemoAccount } from "./utils/seedDemo.js";
import "./styles/index.css";

// Must run before the app renders so AuthProvider's first read of
// localStorage("learnhub_users") already includes the demo account.
ensureDemoAccount();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
