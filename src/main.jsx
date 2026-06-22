import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "netlify-identity-widget";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);