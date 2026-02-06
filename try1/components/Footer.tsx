
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="py-24 px-6 md:px-12 bg-zinc-900 text-white">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="space-y-8">
          <h2 className="serif text-5xl md:text-7xl font-light">Let's build the <br /><span className="italic">next standard.</span></h2>
          <p className="text-zinc-400 max-w-sm">
            Currently accepting select commissions for 2025.
          </p>
          <a href="mailto:hello@alexandervance.com" className="inline-block text-xl md:text-2xl border-b border-white pb-2 hover:opacity-50 transition-opacity">
            hello@alexandervance.com
          </a>
        </div>
        <div className="flex flex-col gap-4 text-sm tracking-widest uppercase">
          <span className="text-zinc-500 mb-2">Socials</span>
          <a href="#" className="hover:text-zinc-400">Instagram</a>
          <a href="#" className="hover:text-zinc-400">LinkedIn</a>
          <a href="#" className="hover:text-zinc-400">Behance</a>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-24 pt-8 border-t border-zinc-800 flex justify-between items-center text-[10px] uppercase tracking-widest text-zinc-500">
        <span>&copy; 2024 Alexander Vance</span>
        <span>Made with Gemini Vision</span>
      </div>
    </footer>
  );
};

export default Footer;
