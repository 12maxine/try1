
import React from 'react';
import { USER_PROFILE } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 md:py-40 px-6 md:px-12 bg-zinc-50">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 md:gap-32">
        <div>
          <h2 className="text-xs uppercase tracking-[0.4em] font-semibold text-zinc-400 mb-8">Biography</h2>
          <p className="serif text-3xl md:text-4xl leading-snug">
            {USER_PROFILE.bio}
          </p>
        </div>
        <div className="flex flex-col justify-end">
          <h2 className="text-xs uppercase tracking-[0.4em] font-semibold text-zinc-400 mb-8">Capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {USER_PROFILE.skills.map((skill, index) => (
              <div key={index} className="border-b border-zinc-200 py-4 flex justify-between items-center group cursor-default">
                <span className="text-lg font-light group-hover:pl-2 transition-all duration-300">{skill}</span>
                <span className="text-zinc-300 text-sm italic">0{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
