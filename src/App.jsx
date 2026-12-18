import React, { lazy, Suspense, useEffect } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home/Home";
import Footer from "./components/Footer";
import { BrowserRouter as Router, Route, Routes, Navigate, useLocation } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import "./style.css";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

const Resume = lazy(() => import("./components/Resume/ResumeNew"));
const About = lazy(() => import("./components/About/About"));
const Projects = lazy(() => import("./components/Projects/Projects"));

const pageMetadata = {
  "/": ["Tarun Konagalla | Software Development Engineer at AWS", "Tarun Konagalla, Software Development Engineer at Amazon Web Services. Explore my work, projects and résumé."],
  "/about": ["About | Tarun Konagalla", "Get to know Tarun Konagalla, a software development engineer at AWS, and explore his skills and tools."],
  "/project": ["Projects | Tarun Konagalla", "Explore Tarun Konagalla’s software engineering and machine learning projects."],
  "/resume": ["Résumé | Tarun Konagalla", "View or download Tarun Konagalla’s résumé and professional experience."],
};

function PageMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = pageMetadata[pathname] || pageMetadata["/"];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('link[rel="canonical"]')?.setAttribute("href", "https://tarunkonagalla.com" + (pageMetadata[pathname] ? pathname : "/"));
  }, [pathname]);
  return null;
}

function App() {

  return (
    <Router>
      <PageMetadata />
      <div className="App" id="scroll">
        <a className="visually-hidden-focusable skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <ScrollToTop />
        <main id="main-content" tabIndex={-1}>
          <Suspense fallback={<p className="route-loading" role="status">Loading page…</p>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/project" element={<Projects />} />
              <Route path="/about" element={<About />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
