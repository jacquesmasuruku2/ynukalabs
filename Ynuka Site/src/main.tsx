import { createRoot } from "react-dom/client";
import { ThemeProvider } from "next-themes";
import App from "./App.tsx";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./i18n";
import "./index.css";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error('Failed to find element with id "root". Make sure index.html has <div id="root"></div>');
}

createRoot(rootElement).render(
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </ThemeProvider>
);
