import { useEffect } from "react";
import { Link, Route, Routes, useLocation } from "react-router";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import MovieDetail from "./pages/Details";
import "./App.css";
import BackToTop from "./components/BackToTop"

function App() {
  return (
    <>
      <ScrollToTop />
      <Header />

      <main className="ss-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <BackToTop />
    </>
  );
}

// Jump back to the top of the page whenever the route changes
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function NotFound() {
  return (
    <div className="container text-center py-5">
      <h1 className="ss-section-title d-inline-block">Page Not Found</h1>
      <p className="ss-muted mb-4">That page isn't showing here.</p>
      <Link to="/" className="ss-pill">
        Back to Home
      </Link>
    </div>
  );
}

export default App;