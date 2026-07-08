import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import Services from "./pages/Services";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";

function App() {
  const getInitialPage = () => {
    const path = window.location.pathname.replace("/", "");
    return path || "Home";
  };

  const [page, setPage] = useState(getInitialPage);
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace("/", "");
      setPage(path || "Home");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateTo = (pageName) => {
    setPage(pageName);
    const newPath = pageName === "Home" ? "/" : `/${pageName}`;
    window.history.pushState({}, "", newPath);
  };

  return (
    <div className="App">
      <Navbar setPage={navigateTo} />

      {page === "Home" && <Home setPage={navigateTo} />}
      {page === "Projects" && <Projects />}
      {page === "Services" && <Services />}
      {page === "About" && <AboutUs />}
      {page === "Contact" && <Contact />}
    </div>
  );
}

export default App;
