import React from 'react';
import Me from '../Images/me.png';
import Reveal from './Reveal';

const About = () => {
  return (
    <div
      className="bg-text-base text-grey w-full h-full mt-[50px] pb-16 px-4 pt-32 "
      id="about"
    >
      <div className="text-4xl font-bold text-secondary text-center py-4 ">
        About Me!
      </div>
      <div className="flex flex-col text-center items-center max-w-[1240px] mx-auto md:text-left md:grid md:grid-cols-2 ">
        <Reveal from="left">
          <img
            src={Me}
            alt="Me"
            className="w-64 md:w-96 mx-auto my-4 rounded-xl"
          />
        </Reveal>
        <div className="flex flex-col text-start bg-card p-4 rounded-lg pl-8">
          <p className="text-lg text-primary font-bold py-2 md:text-xl">
            Full-Stack Developer | BCIT Graduate
          </p>
          <p className="text-4xl pb-2 font-bold md:text-5xl">
            Hi! I am Andy Tran.
          </p>
          <p className="tracking-wide text-md pt-4">
            <b>Who am I?</b> I’m a Vancouver-based developer with a Bachelor of Science in Applied Computer Science (Network Security option) and a Computer Systems Technology diploma, both from BCIT. I build full-stack web applications, with experience across client work, academic team projects, and a year-long co-op.
          </p>
          <p className="tracking-wide text-md pt-4">
            Most recently, I completed a co-op at Entax as a Technology Analyst. During that time, I built automation tools that cut down manual data entry and prototyped platform upgrades. Before that, I built and shipped websites for clients and contributed to .NET applications in team settings.
          </p>
          <p className="tracking-wide text-md pt-4">
            I have a strong foundation in web development, databases, APIs, cloud platforms, and testing, and I enjoy every stage of building software, from talking with clients to deploying the finished product. Lately, my curiosity has been pulling me toward cryptography.
          </p>
          <p className="tracking-wide text-md pt-4">
            I’m now looking for a full-time role where I can keep learning and growing. Let’s connect!
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
