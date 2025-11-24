import React from "react";
import Accordion from "./components/Accordion";
import Carousel from "./components/Carousel";
import Header from "./components/Header.js";
import Hero from "./components/Hero.js";
import "./App.css";
import Footer from "./components/Footer.js";

const accordionData = [
  {
    title: "How I Got Into Building Gundam Models",
    content:
      "I started building Gundam models when I was a kid. My parents bought me a model kit, and I was hooked from the moment I opened the box. The feeling of snapping the pieces together, seeing the robot take shape in my hands, and knowing I built it made the hobby unforgettable. Ever since that first kit, building Gundams has become something that brings me joy, focus, and creativity ",},
  {
    title: "Why Building Gundams Became My Favorite Hobby",
    content:
      "Building Gundams lets me combine creativity, patience, and engineering. I love seeing plain plastic runners transform into a detailed mech with personality. Each step from cutting parts to panel lining to posing feels satisfying. This hobby also helps me de-stress after long days, giving me something artistic and hands-on to enjoy.",
  },
  {
    title: "My Favorite Kits & What I Recommend for Beginners",
    content: "Everyone starts somewhere! For beginners, I recommend High Grade (HG) kits like the RX-78-2, Aerial, or Barbatos because they are simple and fun to build. My personal favorites are the Master Grade Freedom 2.0 and the Perfect Grade Exia because of their detail and articulation. Each new kit teaches me more techniques, and I’m always excited for the next build.",
  },
];

const carouselData = [
  {
    image: "./images/gundam1.jpg",
    title: " Bandai Freedom Gundam ,Gundam Seed - Metal Build",
  },
  {
    image: "./images/gundam2.jpg",
    title: "Gunpla MG 1/100 FREEDOM GUNDAM Ver.2.0",
  },
  
  {
    image: "./images/gundam4.jpg",
    title: "PG 1/60: Mobile Suit Gundam Unicorn Perfectibility - Unicorn Gundam Perfectibility (Limited Edition)",
  },
  
];

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header/>
      <Hero />
      <main className="flex-grow p-4 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8">
          
          <section className="md:w-2/3">
            <h2 className="text-2xl font-semibold mb-4">My Gundams</h2>
            <Carousel items={carouselData} />
          </section>

          <section className="md:w-1/3">
            <h2 className="text-2xl font-semibold mb-4">Info about my Hobby</h2>
            {accordionData.map((item, index) => (
              <Accordion
                key={index}
                title={item.title}
                content={item.content}
              />
            ))}
          </section>
          
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
