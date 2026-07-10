import React from "react";
import { Routes, Route } from "react-router-dom";
import SiteHeader from "./layout/SiteHeader.jsx";
import SiteFooter from "./layout/SiteFooter.jsx";
import PageFrame from "./layout/PageFrame.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { CHAPTERS } from "./pages/chapters.js";

export default function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <SiteHeader />
      <main className="site-main" id="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {CHAPTERS.map((chapter) => (
            <Route key={chapter.id} path={chapter.path} element={<PageFrame chapter={chapter} />} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
