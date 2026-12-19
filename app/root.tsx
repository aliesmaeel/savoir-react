import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
  useMatches,
} from "react-router";

import type { Route } from "./+types/root";
import AOS from "aos";
import "aos/dist/aos.css";
import "./app.css";
import { useEffect } from "react";
import { NotificationsProvider } from "./components/notifications/NotificationsProvider";
import { getCanonicalUrlForPathname } from "./seo/canonical";

const GA_MEASUREMENT_ID = "G-DKD62HHVSJ";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

export const links: Route.LinksFunction = () => [
  { rel: "icon", type: "image/svg+xml", href: "/images/icons/logo.svg" },
  { rel: "icon", href: "/favicon.ico", sizes: "any" },
  { rel: "apple-touch-icon", href: "/images/icons/logo.svg" },
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,200..800;1,200..800&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const matches = useMatches();
  const location = useLocation();
  const currentMatch = matches[matches.length - 1] as any;
  const seoImage = currentMatch?.data?.seo?.image;
  const canonicalUrl = getCanonicalUrlForPathname(location.pathname);

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}
        {seoImage && <link rel="preload" as="image" href={seoImage} />}
        <Links />
        <script
          async
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}');
            `,
          }}
        />
      </head>
      <body>
        {children}
        <ScrollRestoration
          getKey={(location) =>
            // Keep hash deep-links from restoring a stale scrollY (blank mid-page).
            location.hash
              ? `${location.pathname}${location.search}${location.hash}`
              : location.key
          }
        />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    AOS.init({
      duration: 700, // ms
      once: true, // keep content visible after first reveal (hash deep-links + scroll up)
      mirror: false,
      offset: 0,
      delay: 100,
    });

    // Refresh on component update (helps with dynamic content)
  }, []);

  useEffect(() => {
    requestAnimationFrame(() => AOS.refreshHard());
  }, [pathname]);

  useEffect(() => {
    if (typeof window.gtag !== "function") return;

    window.gtag("config", GA_MEASUREMENT_ID, {
      page_path: pathname,
    });
  }, [pathname]);

  useEffect(() => {
    // Check if chatbot container already exists
    if (document.getElementById("chatbot-container")) {
      return;
    }

    // Create chatbot container
    const container = document.createElement("div");
    container.id = "chatbot-container";
    // Desktop position is overridden in app.css (#chatbot-container) so the
    // panel sits above the toggle button instead of sharing its corner.
    container.style.cssText = `
      position: fixed;
      bottom: 146px;
      right: 30px;
      width: 400px;
      height: 600px;
      max-height: calc(100vh - 166px);
      z-index: 9999;
      border-radius: 12px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      overflow: hidden;
      display: none;
    `;

    // Create iframe
    const iframe = document.createElement("iframe");
    iframe.src = "https://chat.savoirproperties.com/";
    iframe.style.cssText = `
      width: 100%;
      height: 100%;
      border: none;
    `;
    iframe.setAttribute("allow", "microphone; camera");

    container.appendChild(iframe);
    document.body.appendChild(container);

    const iconChat = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M20 2H4C2.9 2 2 2.9 2 4V22L6 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" fill="currentColor"/>
      </svg>`;
    const iconClose = `
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`;

    const syncToggleAppearance = (isOpen: boolean) => {
      button.innerHTML = isOpen ? iconClose : iconChat;
      button.setAttribute("aria-expanded", String(isOpen));
      button.setAttribute("aria-label", isOpen ? "Close chat" : "Open chat");
    };

    // Create toggle button
    const button = document.createElement("button");
    button.id = "chatbot-toggle-button";
    syncToggleAppearance(false);
    button.style.cssText = `
      position: fixed;
      bottom: 40px;
      right: 40px;
      width: 60px;
      height: 60px;
      border-radius: 50%;
      background: #B59B62;
      color: white;
      border: none;
      cursor: pointer;
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(0, 123, 255, 0.4);
      transition: transform 0.2s;
    `;
    button.setAttribute("tabindex", "0");

    const handleToggle = () => {
      const isVisible = container.style.display !== "none";
      container.style.display = isVisible ? "none" : "block";
      const isOpen = container.style.display === "block";
      syncToggleAppearance(isOpen);
      button.style.transform = isOpen ? "scale(0.9)" : "scale(1)";
    };

    button.addEventListener("click", handleToggle);
    button.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleToggle();
      }
    });

    document.body.appendChild(button);

    return () => {
      const existingContainer = document.getElementById("chatbot-container");
      const existingButton = document.getElementById("chatbot-toggle-button");
      if (existingContainer) {
        document.body.removeChild(existingContainer);
      }
      if (existingButton) {
        document.body.removeChild(existingButton);
      }
    };
  }, []);

  return (
    <NotificationsProvider>
      <Outlet />
    </NotificationsProvider>
  );
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  let message = "Oops!";
  let details = "An unexpected error occurred.";
  let stack: string | undefined;

  if (isRouteErrorResponse(error)) {
    message = error.status === 404 ? "404" : "Error";
    details =
      error.status === 404 ? "The requested page could not be found." : error.statusText || details;
  } else if (import.meta.env.DEV && error && error instanceof Error) {
    details = error.message;
    stack = error.stack;
  }

  return (
    <main className="pt-16 p-4 container mx-auto">
      <h1>{message}</h1>
      <p>{details}</p>
      {stack && (
        <pre className="w-full p-4 overflow-x-auto">
          <code>{stack}</code>
        </pre>
      )}
    </main>
  );
}
