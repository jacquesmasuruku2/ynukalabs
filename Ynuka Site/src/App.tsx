import { lazy, Suspense, type ReactElement } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StrapiAuthProvider } from "@/hooks/useStrapiAuth";
import { useStrapiAuth } from "@/hooks/useStrapiAuth";
import Layout from "./components/Layout";
import Index from "./pages/Index-final";
import Seo from "./components/Seo";

// Chaque page est téléchargée à la demande ; seule l'accueil est dans le paquet initial.
const About = lazy(() => import("./pages/About"));
const Events = lazy(() => import("./pages/Events"));
const EventDetail = lazy(() => import("./pages/EventDetail"));
const EventEspace = lazy(() => import("./pages/EventEspace"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const Resources = lazy(() => import("./pages/Resources"));
const LearningCourseDetail = lazy(() => import("./pages/LearningCourseDetail"));
const Blog = lazy(() => import("./pages/Blog"));
const BlogPost = lazy(() => import("./pages/BlogPost"));
const Partners = lazy(() => import("./pages/Partners"));
const Blockchains = lazy(() => import("./pages/Blockchains"));
const Contact = lazy(() => import("./pages/Contact"));
const Validators = lazy(() => import("./pages/Validators"));
const Documentation = lazy(() => import("./pages/Documentation"));
const Tools = lazy(() => import("./pages/Tools"));
const Soutenir = lazy(() => import("./pages/Soutenir"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const LumaEvents = lazy(() => import("./pages/LumaEvents"));
const Gallery = lazy(() => import("./pages/Gallery"));
const GomaDrep = lazy(() => import("./pages/GomaDrep"));
const Opportunities = lazy(() => import("./pages/Opportunities"));
const OpportunityDetail = lazy(() => import("./pages/OpportunityDetail"));
const Team = lazy(() => import("./pages/Team"));
const TeamMemberDetail = lazy(() => import("./pages/TeamMemberDetail"));
const Catalog = lazy(() => import("./pages/Catalog"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const Legal = lazy(() => import("./pages/Legal"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const AdminRoute = ({ children }: { children: ReactElement }) => {
  const { user, isAdmin, loading } = useStrapiAuth();
  const { t } = useTranslation();

  if (loading) {
    return <div className="min-h-[70vh] flex items-center justify-center text-muted-foreground">{t("common.loading")}</div>;
  }

  if (!user || !isAdmin) {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <StrapiAuthProvider>
          <Seo />
          <Layout>
            <Suspense fallback={<div className="min-h-screen" aria-busy="true" />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/about" element={<About />} />
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetail />} />
              <Route path="/events/:id/espace" element={<EventEspace />} />
              <Route path="/luma-events" element={<LumaEvents />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/community" element={<Navigate to="/blockchains#community" replace />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/resources/courses/:slug" element={<LearningCourseDetail />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/blockchains" element={<Blockchains />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/validators" element={<Validators />} />
              <Route path="/documentation" element={<Documentation />} />
              <Route path="/tools" element={<Tools />} />
              <Route path="/onboarding" element={<Navigate to="/community" replace />} />
              <Route path="/soutenir" element={<Soutenir />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/goma-drep" element={<GomaDrep />} />
              <Route path="/opportunities" element={<Opportunities />} />
              <Route path="/opportunities/:id" element={<OpportunityDetail />} />
              <Route path="/presentation" element={<Navigate to="/about" replace />} />
              <Route path="/services" element={<Navigate to="/about" replace />} />
              <Route path="/team" element={<Team />} />
              <Route path="/team/:slug" element={<TeamMemberDetail />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/auth/callback" element={<AuthCallback />} />
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route
                path="/admin"
                element={
                  <AdminRoute>
                    <AdminDashboard />
                  </AdminRoute>
                }
              />
              <Route path="/confidentialite" element={<Legal kind="privacy" />} />
              <Route path="/mentions-legales" element={<Legal kind="notice" />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </Layout>
        </StrapiAuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
