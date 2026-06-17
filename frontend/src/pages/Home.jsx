import React from "react";
import { Helmet } from "react-helmet-async";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Qualifications from "../components/sections/Qualifications";
import Skills from "../components/sections/Skills";
import Certificates from "../components/sections/Certificates";
import Projects from "../components/sections/Projects";
import Resume from "../components/sections/Resume";
import Contact from "../components/sections/Contact";

const Home = () => {
  return (
    <>
      <Helmet>
        <title>Ashish Suthar — B.Tech Computer Engineering Student</title>
        <meta
          name="description"
          content="Portfolio of Ashish Suthar, a B.Tech Computer Engineering student at Indus University, Ahmedabad. Skills, certifications, education, and contact details."
        />
      </Helmet>

      <Navbar />
      <main>
        <Hero />
        <div className="border-t border-line-light dark:border-line-dark">
          <About />
        </div>
        <div className="border-t border-line-light dark:border-line-dark">
          <Qualifications />
        </div>
        <div className="border-t border-line-light bg-paper-elevated/50 dark:border-line-dark dark:bg-navy-elevated/40">
          <Skills />
        </div>
        <div className="border-t border-line-light dark:border-line-dark">
          <Certificates />
        </div>
        <div className="border-t border-line-light bg-paper-elevated/50 dark:border-line-dark dark:bg-navy-elevated/40">
          <Projects />
        </div>
        <div className="border-t border-line-light dark:border-line-dark">
          <Resume />
        </div>
        <div className="border-t border-line-light dark:border-line-dark">
          <Contact />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Home;
