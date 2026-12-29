export const projects = [
  {
    id: 'accesslens',
    title: 'AccessLens',
    categoryLabel: 'Web Development / Accessibility',
    filterCategories: ['Web Development'],
    featured: true,
    summary:
      'An accessibility auditing platform that identifies website accessibility issues and provides practical suggestions to improve usability and WCAG compliance.',
    problemSolved:
      'Web pages often ship with overlooked accessibility barriers—such as missing alternative text, unlabeled inputs, and broken heading hierarchies—that make sites harder to use with assistive technologies.',
    note: 'Uses a rule-based suggestion system with axe-core and DOM inspection (not AI-powered).',
    techStack: ['React.js', 'Vite', 'Node.js', 'Playwright', 'axe-core', 'JavaScript'],
    features: [
      'Website accessibility scanning',
      'Browser-rendered DOM analysis',
      'Missing image alt text detection',
      'Unlabeled form element detection',
      'Heading structure checks',
      'Rule-based remediation suggestions',
    ],
    githubUrl: null,
    liveUrl: 'https://accesslens-hifzan.netlify.app/',
    thumbnailType: 'accesslens',
  },
  {
    id: 'zone-lock',
    title: 'Zone Lock',
    categoryLabel: 'Web Development / Location-Based',
    filterCategories: ['Web Development'],
    featured: true,
    summary:
      'A location-based web application that uses browser geolocation and geographical calculations to provide zone-restricted access and client-side encryption.',
    problemSolved:
      'Verifies proximity to an authorized geographic zone in the browser while protecting sensitive text and files with AES-based client-side encryption.',
    note: null,
    techStack: [
      'HTML',
      'CSS',
      'JavaScript',
      'Geolocation API',
      'Haversine Formula',
      'CryptoJS',
      'Leaflet',
      'OpenStreetMap',
    ],
    features: [
      'Browser-based geolocation',
      'Distance calculation with the Haversine formula',
      'Interactive map using Leaflet & OpenStreetMap',
      'AES-based client-side encryption',
    ],
    githubUrl: null,
    liveUrl: 'https://zone-lock.netlify.app/',
    thumbnailType: 'zonelock',
  },
  {
    id: 'music-mack',
    title: 'Music Mack',
    categoryLabel: 'Full Stack Development',
    filterCategories: ['Full Stack'],
    featured: true,
    summary:
      'A music-focused web application built for interactive music discovery and listening.',
    problemSolved:
      'Combines music discovery and external catalog data into a clean, responsive web interface.',
    note: null,
    techStack: ['HTML', 'CSS', 'JavaScript', 'Apple Music API'],
    features: [
      'Music discovery',
      'Apple Music API integration',
      'Interactive user interface',
      'Backend integration',
    ],
    githubUrl: null,
    liveUrl: 'https://musics-max.netlify.app/',
    thumbnailType: 'musicmack',
  },
];
