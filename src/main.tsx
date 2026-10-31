import { createRoot } from "react-dom/client";
import "./i18n";
import App from "./App.tsx";
import "./index.css";
import { installDemo } from "./demo/demoApi";

if (import.meta.env.VITE_DEMO_MODE === "true") installDemo();

createRoot(document.getElementById("root")!).render(<App />);
