import React from 'react';
import AboutMe from "./components/AboutMe.jsx";
import Contact from "./components/Contact.jsx";
import Education from "./components/Education.jsx";
import Experience from "./components/Experience.jsx";
import Skills from "./components/Skills.jsx";

function App() {
  return (
    <div className="bg-pink-400 min-h-screen">
      <header className="text-center py-8 bg-pink-200">
        <h1 className="text-4xl font-bold text-white">My Portfolio</h1>
      </header>
      <main className="max-w-4xl mx-auto p-8">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;