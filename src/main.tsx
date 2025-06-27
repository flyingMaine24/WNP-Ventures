import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { injectSpeedInsights } from "@vercel/speed-insights";

// Inject Vercel Speed Insights
injectSpeedInsights();

// Inject Fathom Analytics
(function () {
  const script = document.createElement("script");
  script.src = "https://cdn.usefathom.com/script.js";
  script.setAttribute("data-site", "TNMOQHKQ"); // Replace with your Fathom Site ID
  script.defer = true;
  document.head.appendChild(script);
})();

createRoot(document.getElementById("root")!).render(<App />);