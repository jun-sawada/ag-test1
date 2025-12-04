import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import ServiceSection from './components/ServiceSection';
import CompanySection from './components/CompanySection';

// Placeholder components for other pages
const PlaceholderPage = ({ title }) => (
  <div className="pt-24 min-h-screen flex items-center justify-center bg-gray-100">
    <h1 className="text-4xl font-bold text-gray-800">{title}</h1>
  </div>
);

const Home = () => (
  <main>
    <Hero />
    <CompanySection />
    <ServiceSection />
  </main>
);

function App() {
  return (
    <Router>
      <div className="font-sans text-gray-900 antialiased">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/company" element={<PlaceholderPage title="COMPANY" />} />
          <Route path="/service" element={<PlaceholderPage title="SERVICE" />} />
          <Route path="/price" element={<PlaceholderPage title="PRICE" />} />
          <Route path="/news" element={<PlaceholderPage title="NEWS" />} />
          <Route path="/contact" element={<PlaceholderPage title="CONTACT" />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
