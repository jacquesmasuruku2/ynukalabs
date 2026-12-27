import { ReactNode, useRef } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Preloader from "./Preloader";
import PresenceTracker from "./PresenceTracker";
import { useGlobalLoader } from "@/hooks/useGlobalLoader";
import { useSubpageScrollReveal } from "@/hooks/useSubpageScrollReveal";
import { usePageBlurTransition } from "@/hooks/usePageBlurTransition";
import { ScrollProgress } from "./motion/ScrollProgress";
import { ErrorBoundary } from "./ErrorBoundary";
import { cn } from "@/lib/utils";

const Layout = ({ children }: { children: ReactNode }) => {
  const { isLoading, handlePreloaderComplete } = useGlobalLoader();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  useSubpageScrollReveal();
  usePageBlurTransition(mainRef);
  const isHome = pathname === "/";

  return (
    <div className="min-h-screen flex flex-col relative text-foreground">
      <ScrollProgress />
      <PresenceTracker />
      <Preloader onComplete={handlePreloaderComplete} />
      <Navbar />
      <main ref={mainRef} className={cn("flex-1 relative z-10", !isHome && "site-inner-pages pt-[120px] lg:pt-[140px]")}>
        <ErrorBoundary resetKey={pathname}>{children}</ErrorBoundary>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
