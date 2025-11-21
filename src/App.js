import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

// Components
import Header from "./components/Header";
import Footer from "./components/Footer";
import RetailersShop from './components/RetailersShop';
import DrawTicketsPanel from './components/DrawTicketsPanel';
import ResultsPage from './components/ResultsPage';
import TicketSearch from './components/TicketSearch';
import CustomerSupport from './components/CustomerSupport';


// Pages
import Home from "./Pages/Home";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import AboutusPage from "./Pages/AboutusPage";
import TermsConditions from './Pages/TermsConditions';


// ✅ Conditionally scroll to top (exclude /terms and /faq)
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== "/terms" && pathname !== "/faq") {
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
};

// ✅ HomePageSections with embedded sections
const HomePageSections = () => {
  return (
    <div>
      <section id="home">
        <Home />
      </section>
      <section id="about">
        <AboutusPage />
      </section>
      <section id="terms">
        <TermsConditions />
      </section>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <ScrollToTop /> {/* ✅ Conditional scroll logic included */}

      <div className="flex flex-col min-h-screen text-gray-900 bg-gray-50">
        <Header />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePageSections />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about-us" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/drawtickets" element={<DrawTicketsPanel />} />
            <Route path="/terms" element={<TermsConditions />} />
            {/* Add FAQ page if you have it */}
            {/* <Route path="/faq" element={<FaqPage />} /> */}
            <Route path="/retailers" element={<RetailersShop />} />
            <Route path="/drawtickets" element={<DrawTicketsPanel />} />
            <Route path="/results" element={<ResultsPage />} />
            <Route path="/search" element={<TicketSearch />} />
            <Route path="/support" element={<CustomerSupport />} />
            
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
