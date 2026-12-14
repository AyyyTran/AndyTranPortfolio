import React from 'react';
import CardComponent from './CardComponent';
import {projects} from '../Data/ProjectData';

const Projects = () => {
  return (
    <div className="bg-text-base mt-[50px] h-full pt-24 pb-12" id="projects">
      <div className="text-4xl font-bold text-secondary text-center py-4">
        My Projects
      </div>
      {projects.map((project) => (
        <CardComponent
          key={project.heading}
          imageURL={project.imageURL}
          heading={project.heading}
          description={project.description}
          imageDesc={project.imageDesc}
          demoLink={project.demoLink}
          codeLink={project.codeLink}
          tech={project.tech}
        />
      ))}
    </div>
  );
};

export default Projects;
