
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Work from './components/Work';
import Footer from './components/Footer';
import ChatAssistant from './components/ChatAssistant';

const App: React.FC = () => {
  return (
    <main className="relative selection:bg-black selection:text-white overflow-x-hidden">
      <Navbar />
      <Hero />
      <About />
      <Work />
      <Footer />
      <ChatAssistant />
    </main>
  );
};

export default App;
