// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  VIKAS KUMAR — PORTFOLIO DATA (UPDATED FROM CV)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

export const info = {
  name: "Vikas Kumar",
  firstName: "Vikas",
  lastName: "Kumar",
  title: "Full Stack Developer",
  roles: ["Full Stack Developer", "MERN Developer", "React Developer", "Problem Solver"],
  tagline: "Building scalable full-stack applications with modern technologies.",
  bio: "I'm a Computer Science Engineering student at Lovely Professional University, passionate about developing scalable web applications using the MERN stack. I enjoy solving real-world problems through clean code and efficient system design.",
  bio2: "I actively practice Data Structures and Algorithms and continuously improve my development skills by building projects and exploring new technologies.",
  email: "vikaskr462@gmail.com",
  phone: "+91-7781996334",
  location: "Jalandhar, Punjab",
  github: "https://github.com/vikas12309432",
  linkedin: "https://linkedin.com/in/vikas-kumar2005/",
  resumeUrl: "/resume.pdf",
  initials: "VK",
  leetcode: "https://leetcode.com",
  hackerrank: "https://hackerrank.com",
}

export const stats = [
  { value: "250+", label: "DSA Problems Solved" },
  { value: "4★",   label: "HackerRank Rating" },
  { value: "2+",   label: "Projects Built" },
  { value: "3+",   label: "Certifications" },
]

export const skills = {
  Languages:  { items: ["C", "C++", "Python", "Java", "JavaScript", "SQL", "Kotlin"], icon: "💻", color: "#00FFD1" },
  Frontend:   { items: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"], icon: "🎨", color: "#8B5CF6" },
  Backend:    { items: ["Node.js", "Express.js"], icon: "⚙️", color: "#F59E0B" },
  Database:   { items: ["MongoDB", "MySQL"], icon: "🗄️", color: "#F43F5E" },
  Tools:      { items: ["Git", "GitHub", "Postman", "Figma"], icon: "🛠️", color: "#06B6D4" },
  Soft:       { items: ["Adaptability", "Organized", "Time Management"], icon: "🤝", color: "#A78BFA" },
}

export const projects = [
  {
    id: 1,
    title: "TravelXpress",
    shortTitle: "TravelXpress",
    description: "A scalable full-stack travel booking platform with advanced search, booking system, and real-time data interaction.",
    bullets: [
      "Developed full-stack travel booking platform using MongoDB, Express.js, React, and Node.js",
      "Integrated 50+ tour packages with advanced search and filtering functionality",
      "Implemented JWT-based authentication supporting 100+ user sessions",
      "Built complete booking system for trip planning and management",
      "Designed RESTful APIs for tours, bookings, and reviews",
      "Improved frontend performance by ~30% using React optimization techniques",
    ],
    tags: ["React.js", "Node.js", "MongoDB", "Express.js", "JWT", "REST API"],
    github: "https://github.com/vikas12309432",
    live: null,
    date: "Jul 2025 – Aug 2025",
    color: "#00FFD1",
    icon: "✈️",
    category: "Full Stack / MERN",
  },
  {
    id: 2,
    title: "Typing Speed Test",
    shortTitle: "Typing Test",
    description: "An interactive typing speed web app with real-time tracking and performance analytics.",
    bullets: [
      "Developed typing speed test app using HTML, CSS, and JavaScript",
      "Implemented WPM calculation, accuracy tracking, and error detection",
      "Added real-time feedback improving performance insights by 40%",
      "Built timer-based modes (30s/60s) with dynamic text generation",
      "Enhanced UI responsiveness and reduced input lag",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/vikas12309432",
    live: null,
    date: "Jul 2024 – Aug 2024",
    color: "#8B5CF6",
    icon: "⌨️",
    category: "Frontend",
  },
]

export const education = [
  {
    id: 1,
    degree: "Bachelor of Technology — Computer Science",
    institution: "Lovely Professional University",
    location: "Jalandhar, Punjab",
    period: "Aug 2023 – Present",
    grade: "CGPA: 6.5",
    type: "B.Tech",
    icon: "🎓",
    color: "#00FFD1",
    highlights: ["Data Structures", "Algorithms", "Web Development", "Databases"],
  },
  {
    id: 2,
    degree: "Intermediate — Science",
    institution: "Bachcha Dal Adarsh High School",
    location: "Madhubani, Bihar",
    period: "Aug 2020 – May 2022",
    grade: "66%",
    type: "XII",
    icon: "📚",
    color: "#8B5CF6",
    highlights: ["Physics", "Chemistry", "Mathematics"],
  },
  {
    id: 3,
    degree: "Matriculation",
    institution: "Bachcha Dal Adarsh High School",
    location: "Madhubani, Bihar",
    period: "Aug 2019 – May 2020",
    grade: "55%",
    type: "X",
    icon: "🏫",
    color: "#F59E0B",
    highlights: ["Science", "Mathematics"],
  },
]

export const certifications = [
  {
    id: 1,
    title: "Master Generative AI",
    issuer: "Infosys",
    date: "Aug 2025 – Sept 2025",
    color: "#F59E0B",
    icon: "🤖",
    badge: "Infosys",
  },
  {
    id: 2,
    title: "C++ With Data Structure and Algorithm",
    issuer: "LPU",
    date: "Jun 2025 – Aug 2025",
    color: "#06B6D4",
    icon: "⚡",
    badge: "LPU",
  },
  {
    id: 3,
    title: "Cloud Computing",
    issuer: "NPTEL",
    date: "Jan 2025 – Apr 2025",
    color: "#8B5CF6",
    icon: "☁️",
    badge: "NPTEL",
  },
]

export const achievements = [
  {
    id: 1,
    title: "250+ DSA Problems Solved",
    description: "Solved 250+ Data Structures and Algorithms problems covering arrays, strings, recursion, linked lists, and dynamic programming.",
    icon: "🏆",
    color: "#F59E0B",
    platform: "LeetCode & HackerRank",
    date: "2025",
    stat: "250+",
    statLabel: "Problems",
  },
  {
    id: 2,
    title: "4-Star HackerRank Rating",
    description: "Achieved a 4-star rating in Problem Solving on HackerRank, demonstrating strong analytical and coding skills.",
    icon: "⭐",
    color: "#00FFD1",
    platform: "HackerRank",
    date: "2025",
    stat: "4★",
    statLabel: "Rating",
  },
]

export const training = [
  {
    id: 1,
    title: "Data Structures & Algorithms with C++",
    provider: "Brilliance",
    period: "2025",
    bullets: [
      "Learned core data structures: arrays, linked lists, stacks, queues, trees, graphs",
      "Implemented solutions using C++ and STL",
      "Practiced time complexity analysis and problem-solving techniques",
    ],
  },
]

export const extracurricular = [
  {
    id: 1,
    title: "Content Creation",
    description: "Created educational content on coding and internships to help students learn programming concepts easily.",
  },
  {
    id: 2,
    title: "Hackathon Participation",
    description: "Participated in hackathons, collaborating with teams to build innovative solutions under time constraints.",
  },
]