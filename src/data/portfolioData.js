
export const personalInfo = {
  name: 'Harini M',
  role: 'Aspiring Full Stack Developer',
  profileImage: '/harini.jpeg',
  location: 'Perambakkam, Tiruvallur District, Tamil Nadu, India',
  phone: '+91 9159095201',
  email: 'h64724146@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harini-m-134407355',
  github: 'https://github.com/harini-mohan-14',

  introduction:
    'I am an aspiring Full Stack Developer passionate about building responsive user interfaces, developing backend applications and creating practical web solutions.',

  about:
    'B.E. Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning, with practical project experience in full stack web development using HTML5, CSS3, JavaScript, React.js, Node.js, Express.js and MongoDB. Skilled in building responsive user interfaces, client-side state management and RESTful APIs with database integration. Seeking an entry-level Full Stack Developer or Junior Software Developer opportunity.'
}

export const education = {
  degree: 'Bachelor of Engineering (B.E.)',
  specialization:
    'Computer Science and Engineering (Artificial Intelligence and Machine Learning)',
  institution: 'Prathyusha Engineering College'
}

export const skillGroups = [
  {
    name: 'Frontend',
    icon: 'frontend',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'React.js',
      'React Router',
      'Context API'
    ]
  },
  {
    name: 'Backend',
    icon: 'backend',
    skills: [
      'Node.js',
      'Express.js',
      'REST API Development'
    ]
  },
  {
    name: 'Database',
    icon: 'database',
    skills: [
      'MongoDB',
      'Mongoose'
    ]
  },
  {
    name: 'Tools',
    icon: 'tools',
    skills: [
      'Git',
      'GitHub',
      'Postman',
      'Visual Studio Code'
    ]
  }
]

export const projects = [
  {
    number: '01',
    name: 'Income and Expense Tracker',
    category: 'Milestone Project 1',
    description:
      'Developed an income and expense tracking web application with real-time income, expense and balance calculations. Implemented browser Local Storage to persist transaction records and built a user-friendly interface.',
    tags: ['HTML5', 'CSS3', 'JavaScript', 'Local Storage'],
    github:
      'https://github.com/harini-mohan-14/Milestone_project/tree/main/Milestone_project1',
    demo:
      'https://income-expense-tracker-five-steel.vercel.app/'
  },
  {
    number: '02',
    name: 'E-Commerce Store',
    category: 'Milestone Project 2',
    description:
      'Built a React.js e-commerce application featuring multi-page client-side navigation using React Router. Structured reusable UI components and managed application-wide state using Context API.',
    tags: ['React.js', 'JavaScript', 'React Router', 'Context API'],
    github:
      'https://github.com/harini-mohan-14/Milestone_project/tree/main/Milestone_project2',
    demo:
      'https://shopeasy-ecommerce-store-gilt.vercel.app/'
  },
  {
    number: '03',
    name: 'Task Management API',
    category: 'Milestone Project 3',
    description:
      'Engineered a RESTful API for task management supporting CRUD operations along with status and priority handling. Integrated MongoDB database persistence and schema modeling using Mongoose.',
    tags: ['Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
    github:
      'https://github.com/harini-mohan-14/Milestone_project/tree/main/Milestone_project3'
  },
  {
    number: '04',
    name: 'Smart Waste Management System',
    category: 'Academic Capstone Project',
    description:
      'Successfully completed the Smart Waste Management academic capstone project.',
    tags: ['Academic Project'],
    github:
      'https://github.com/harini-mohan-14/Capstone_Project',
    demo:
      'https://smart-waste-frontend-demo-i6l647s56-harini-mohan-14.vercel.app'
  }
]
