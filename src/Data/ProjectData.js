import BCNails from '../Images/bcnails.png';
import hairbykatieh from '../Images/hairbykatieh.png';
import SHEETimg from '../Images/SHEET.png';
import Kumon from '../Images/Kumon.png';
import Healing from '../Images/HealingPetsNaturally.png';

export const ProjectData = {
  imageURL: Healing,
  heading: 'Healing Pets Naturally Canine Nutrition',
  description:
  'A freelance client project for a canine nutrition consultant, built with React and Tailwind CSS. Includes a hidden custom admin panel for managing scheduling and customer inquiries as per client request and responsive layouts for all devices. Shipped, deployed and hosted currently in use by client.',
  imageDesc: 'Healing Pets Naturally Website',
  demoLink: 'https://www.healingpetsnaturallycaninenutrition.com/',
  codeLink: 'https://github.com/AyyyTran/HealingPetsNaturallyCanineNutrition',
  tech: 'Tech Stack: React, Tailwind CSS, JavaScript, HTML, CSS, Vercel',
};

export const ProjectData2 = {
  imageURL: hairbykatieh,
  heading: 'hair.bykatieh',
  description:
    'Website designed and coded based off of my own vision. Generated a website based off of client feedback to clearly display their strengths and talents.',
  imageDesc: 'hairbykatieh Website',
  demoLink: 'https://hairbykatieh.vercel.app/',
  codeLink: 'https://github.com/AyyyTran/hairbykatieh',
  tech: 'Tech Stack: React, JavaScript, HTML, ViteJS, TailwindCSS, Vercel',
};

export const ProjectData3 = {
  imageURL: SHEETimg,
  heading: 'SHEET ',
  description:
    "Collaborated as a group of ten developers to create a comprehensive and user-friendly timesheet and project management system that's designed to streamline and optimize the process of managing employees work hours, project and work package details, report generation for projects and other essential HR-related tasks.",
  imageDesc: 'SHEET Website',
  demoLink: 'https://www.youtube.com/watch?v=Jnd1yY3kIFU',
  codeLink: 'https://gitlab.infoteach.ca/bredenhofs/timesheet.git',
  tech: 'Tech Stack: C#, .NET, HTML+Razor, CSS, Docker, SQL',
};

export const ProjectData4 = {
  imageURL: Kumon,
  heading: 'Kumon of Strawberry Hill ',
  description:
    'Collaborated with four other developers to create an updated working version of a student dashboard that the client had previously used.',
  imageDesc: 'Kumon of Strawberry Hill Website',
  demoLink: 'https://youtu.be/1BszGCPudzg',
  codeLink: 'https://github.com/sbredenhof/KumonWebPortal.git',
  tech: 'Tech Stack: HTML, CSS, JavaScript, C#, .NET, PHP, Twilio',
};


export const ProjectData5 = {
  imageURL: BCNails,
  heading: 'BC Nails Salon',
  description:
  'My spin and take of a React Tailwind website derived from the teachings of a YouTube tutorial. Brought in thousands of clicks a month and hundreds of conversions within the first few months.',
  imageDesc: 'BC Nails Salon Website',
  demoLink: 'https://bcnails.vercel.app/',
  codeLink: 'https://github.com/AyyyTran/bcnails',
  tech: 'Tech Stack: React, CSS, JavaScript, HTML, Vercel',
};

export const ProjectData6 = {
  imageURL: 'QuizardAppImage',  // You can replace this with your app's image URL or a local file path
  heading: 'Quizard - AI-powered Flashcard App',
  description:
    'Quizard is an AI-powered flashcard application that provides immediate feedback to users during self-study. The app uses advanced algorithms to analyze responses, offering personalized insights and helping users identify strengths and weaknesses for more efficient learning and knowledge retention.',
  imageDesc: 'Quizard App Dashboard',
  demoLink: 'https://youtu.be/yourdemo',  // Replace with your demo video URL
  codeLink: 'https://github.com/edgarcoime/quizard.git',
  tech: 'Tech Stack: Next.js, FastAPI, Python, SQLAlchemy, TailwindCSS, ShadCN, Zod, Groq API, Testing: Jest, Playwright, Pytest',
};

// Projects shown on the site, in display order.
// To add/remove a project, edit this list. (ProjectData6 / Quizard is left out until it has a real image + demo link.)
export const projects = [
  ProjectData,
  ProjectData2,
  ProjectData3,
  ProjectData4,
  ProjectData5,
];

export default ProjectData;
