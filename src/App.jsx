import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import {
  About,
  Contact,
  Certificates,
  Education,
  Hero,
  Navbar,
  Tech,
  Project,
  StarsCanvas,
  Resume,
  Achievements,
  SoftSkills,
  Experience,
} from './components';
import ReactGA from "react-ga4";
import React from "react";
import { Toaster } from 'react-hot-toast';

ReactGA.initialize("G-87L629FQ3W");

const TrackPageView = () => {
  const location = useLocation();
  React.useEffect(() => {
    ReactGA.send({ hitType: "pageview", page: location.pathname + location.search });
  }, [location]);
  return null;
};

const App = () => {
  return (
    <BrowserRouter>
      <Toaster position="top-right" reverseOrder={false} />
      <TrackPageView />
      <div className="relative z-0 bg-primary dark:bg-primary-dark transition-colors duration-300">
        <div className="bg-hero-pattern dark:bg-hero-pattern-dark bg-cover bg-no-repeat bg-center transition-all duration-300">
          <Navbar />
          <Hero />
        </div>
        <About />
        <Tech />
        <SoftSkills />
        <Experience />
        <Project />
        <Education />
        <Resume />
        <Achievements />
        <Certificates />
        <div className="relative z-0">
          <Contact />
          <StarsCanvas />
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
