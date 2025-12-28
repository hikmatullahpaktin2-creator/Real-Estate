import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import { Hero } from "./Components/Hero";
import Trusted from "./Components/Trusted";
import Featured from "./Components/FeaturedProperties";
import Howitworks from "./Components/HowItWorks";
import Testimonials from "./Components/Testimonials";
import Expert from "./Components/ExpertInsights";
import Why from "./Components/WhyChooseExcellence";
import Footer from "./Components/Footer";
import Properties from "./Components/Properties";
import About from "./Components/About";
// ✅ IMPORT THIS (THIS WAS MISSING)
import PropertyDetails from "./Components/PropertyDetails";
import Contact from "./Components/Contact";
import SignIn from "./Components/SignIn";
// Pages
function Home() {
  return (
    <>
      <Hero />
      <Trusted />
      <Why />
      <Featured />
      <Howitworks />
      <Testimonials />
      <Expert />
      {/* <Properties /> */}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/signin" element={<SignIn />} />

        {/* ✅ PROPERTY DETAILS ROUTE */}
        <Route path="/property/:id" element={<PropertyDetails />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
