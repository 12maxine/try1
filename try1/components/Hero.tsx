
import React from 'react';
import { USER_PROFILE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 bg-white">
      <div className="max-w-6xl">
        <p className="text-sm md:text-base tracking-[0.3em] uppercase mb-8 opacity-60 animate-pulse">
          Portfolio &copy; 2024
        </p>
        <h1 className="serif text-6xl md:text-9xl font-light leading-[0.9] mb-8">
          The Art of <br />
          <span className="italic">Digital Clarity</span>
        </h1>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-12">
          <p className="max-w-md text-lg md:text-xl font-light text-zinc-500 leading-relaxed">
            {USER_PROFILE.title}. <br />
            Based in the intersection of design and data.
          </p>
          <div className="flex flex-col gap-2">
             <div className="h-[1px] w-24 bg-black"></div>
             <span className="text-xs uppercase tracking-widest font-bold">Scroll to discover</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
