import profileImg from '../assets/images/profile.jpg';

export const profile = {
  monogram: 'MH',
  name: 'Mohd Hifzan',
  shortRole: 'Aspiring Software Engineer',
  headline: 'Computer Science Engineering Student | Full Stack Developer',
  heroIntro:
    "I'm a Computer Science Engineering student passionate about building practical web applications, solving problems through code, and developing software that works well for real users.",

  photoUrl: profileImg,
  photoAlt: 'Mohd Hifzan',

  location: 'Nainital, Uttarakhand, India',
  university: 'Graphic Era Hill University',
  degree: 'B.Tech Computer Science Engineering',
  cgpa: '8.59/10',
  highlightAchievement: "2nd Place – GRAPHITE '26 Hackathon",

  links: {
    linkedin: 'https://www.linkedin.com/in/mohd-hifzan-2a27522b4/',
    github: 'https://github.com/hifzan82',
  },

  email: 'hifzanshamsi82@gmail.com',
  isEmailConfigured: true,

  contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',

  resume: {
    path: '/resume/Mohd_Hifzan_Resume.pdf',
    downloadFilename: 'Mohd_Hifzan_Resume.pdf',
  },
};
