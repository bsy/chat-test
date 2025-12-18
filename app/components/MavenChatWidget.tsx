"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    Maven?: {
      ChatWidget: {
        load: (config: {
          organizationId: string;
          agentId: string;
          bgColor?: string;
        }) => void;
      };
    };
  }
}

export function MavenChatWidget() {
  useEffect(() => {
    const initWidget = () => {
      console.log("Attempting to initialize Maven widget...");
      console.log("Maven available:", !!window.Maven);

      if (window.Maven?.ChatWidget) {
        console.log("Initializing Maven ChatWidget");
        window.Maven.ChatWidget.load({
          organizationId: "mavenagi-apps",
          agentId: "ben",
          bgColor: "#FF0000",
        });
      } else {
        console.log("Maven not yet available, waiting...");
        setTimeout(initWidget, 100);
      }
    };

    if (document.readyState === "complete") {
      initWidget();
    } else {
      window.addEventListener("load", initWidget);
      return () => window.removeEventListener("load", initWidget);
    }
  }, []);

  return null;
}
