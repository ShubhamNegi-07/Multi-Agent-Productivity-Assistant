import { StrictMode, useCallback, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

import LandingPage from "@/pages/LandingPage";
import AssistantPage from "@/pages/AssistantPage";
import "./styles.css";

type View = "landing" | "app";

interface RouteLocation {
  pathname: string;
  hash: string;
}

function readLocation(): RouteLocation {
  return {
    pathname: window.location.pathname,
    hash: window.location.hash,
  };
}

function App() {
  const [location, setLocation] = useState<RouteLocation>(readLocation);
  const view: View = location.pathname === "/assistant" ? "app" : "landing";

  useEffect(() => {
    const syncLocation = () => setLocation(readLocation());
    window.addEventListener("popstate", syncLocation);
    window.addEventListener("hashchange", syncLocation);

    return () => {
      window.removeEventListener("popstate", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, []);

  useEffect(() => {
    if (!location.hash || view !== "landing") return;

    const frame = window.requestAnimationFrame(() => {
      document
        .getElementById(decodeURIComponent(location.hash.slice(1)))
        ?.scrollIntoView({ behavior: "smooth" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [location.hash, location.pathname, view]);

  const navigate = useCallback((pathname: string) => {
    window.history.pushState(null, "", pathname);
    setLocation(readLocation());
  }, []);

  const handleLaunchApp = useCallback(() => {
    navigate("/assistant");
  }, [navigate]);

  const handleBackToLanding = useCallback(() => {
    navigate("/");
  }, [navigate]);

  if (view === "landing") {
    return <LandingPage onLaunchApp={handleLaunchApp} />;
  }

  return <AssistantPage onBackToLanding={handleBackToLanding} />;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
