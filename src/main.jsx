import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { ThemeProvider } from "./context/ThemeContext";
import { AuthProvider } from "./context/AuthContext";

import App from "./App.jsx";

import "./styles/index.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

/**
 * NexCart Application Bootstrap
 *
 * Responsibilities:
 * - Initialize React.
 * - Configure React Router.
 * - Apply the global theme provider.
 * - Manage global authentication state.
 * - Configure global toast notifications.
 *
 * BrowserRouter basename automatically uses the
 * deployment base configured in vite.config.js.
 */

const basename = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider storageKey="nexcart-storefront-theme" defaultTheme="dark">
      <BrowserRouter basename={basename}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
);
