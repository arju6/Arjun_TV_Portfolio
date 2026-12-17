export const profile = {
  name: 'Arjun T V',
  role: 'Full-Stack Developer.',
  location: 'Kerala, India',
  email: 'arjun1vash@gmail.com',
  github: 'https://github.com/arju6',
  linkedin: 'https://www.linkedin.com/in/arjun-t-v-087017350/',
  summary: 'I build web apps with React, Angular, and Node.js.',
}

export const experience = [
  { role: 'Software Developer Intern', company: 'Mugage Automations', current: true },
  { role: 'MERN Stack Intern', company: 'Lumina Technologies' },
]

export const skills = [
  { title: 'Frontend', items: ['React', 'Angular', 'TypeScript', 'JavaScript'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Python'] },
  { title: 'Databases', items: ['MongoDB', 'MySQL', 'SQL'] },
  { title: 'Version control', items: ['Git', 'GitHub'] },
]

export const projects = [
  {
    id: 'bookstore',
    title: 'Bookstore Management System',
    summary: 'A bookshop with separate admin and shopper views.',
    image: 'bookstore.jpg', width: 1000, height: 458,
    alt: 'Bookstore home page with a search field over shelves of books',
    description: 'Shoppers can search the catalog and view individual books. The app supports sign-in, book uploads, and a separate admin area for managing listings.',
    stack: ['React', 'Node.js', 'Express', 'MongoDB'],
    demo: 'https://book-store-frontend-zm89.vercel.app/',
    source: 'https://github.com/arju6/BookStore_frontend',
  },
  {
    id: 'diagnostics',
    title: 'Vehicle Diagnostics',
    summary: 'Extracting audio features from exhaust sounds.',
    image: 'diagnostics.svg', width: 900, height: 390,
    alt: 'Process diagram showing exhaust audio, Python MFCC feature extraction, and the MERN app',
    description: 'I used Python to extract mel-frequency cepstral coefficients (MFCCs) from exhaust recordings. These features capture patterns in the sound for analysis in a MERN web app.',
    stack: ['Python', 'MFCC', 'React', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'cookpedia',
    title: 'Cookpedia',
    summary: 'A recipe collection built with Angular.',
    status: 'In progress',
    image: 'cookpedia.jpg', width: 1000, height: 537,
    alt: 'Cookpedia landing page with recipe navigation and a plated meal',
    description: 'I’m building a recipe app in Angular and TypeScript, with a focus on making ingredients and cooking steps easy to follow on a phone.',
    stack: ['Angular', 'TypeScript'],
  },
  {
    id: 'near-fix',
    title: 'NEAR-Fix',
    summary: 'Local repairs and roadside assistance.',
    status: 'In development',
    image: 'nearfix.jpg', width: 1000, height: 579,
    alt: 'NEAR-Fix home page with service categories for home and vehicle repairs',
    description: 'I built a home page that groups local services by category, from plumbing and electrical work to vehicle assistance. The project aims to connect people with nearby repair professionals.',
    stack: ['React', 'Express', 'MongoDB'],
    source: 'https://github.com/arju6/Near-Fix',
  },
]
