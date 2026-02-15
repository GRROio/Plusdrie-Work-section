import React from 'react';
import { PROJECTS } from '../constants';
import WorkCard from './WorkCard';

const WorkGrid: React.FC = () => {
  return (
    <section className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {PROJECTS.map((project) => (
          <WorkCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default WorkGrid;