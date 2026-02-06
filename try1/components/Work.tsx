
import React from 'react';
import { USER_PROFILE } from '../constants';

const Work: React.FC = () => {
  return (
    <section id="work" className="py-24 md:py-40 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-xs uppercase tracking-[0.4em] font-semibold text-zinc-400 mb-16">Selected Work</h2>
        <div className="grid grid-cols-1 md:grid-cols-1 gap-24">
          {USER_PROFILE.projects.map((project, index) => (
            <div key={project.id} className="group relative">
              <div className="overflow-hidden bg-zinc-100 aspect-[16/9]">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 scale-100 group-hover:scale-105 transition-all duration-700"
                />
              </div>
              <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="serif text-3xl md:text-5xl font-light mb-2">{project.title}</h3>
                  <p className="text-zinc-500 tracking-wide uppercase text-xs">{project.category}</p>
                </div>
                <p className="max-w-xs text-zinc-400 font-light">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
