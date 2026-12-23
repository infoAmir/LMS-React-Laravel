import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "bootstrap/scss/"
import "bootstrap/dist/css/bootstrap.min.css";
import "./assets/style.scss";
import { AuthProvider } from "./components/pages/context/Auth.jsx";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
);
