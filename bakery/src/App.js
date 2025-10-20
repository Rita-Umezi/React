import React from "react";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import FeaturedItems from "./Components/FeaturedItems";
import AboutUs from "./Components/AboutUs";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";


export default function App() {
  return (
    <div className="bg-white font-sans">
      <Header />
      <main>
        <Hero />
        <FeaturedItems />
        <AboutUs />
        <Contact />
        
      </main>
      <Footer />
    </div>
  );
}
