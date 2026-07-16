export type Project = {
  slug: string;
  name: string;
  category: string;
  description: string;
  tags: string[];
  role: string;
  year: string;
  color: string;
  accent: string;
  overview: string;
  problem: string;
  solution: string;
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "campus-mart",
    name: "Campus Mart",
    category: "Marketplace",
    description: "All-in-one campus marketplace where students buy products, order food, and book services from trusted vendors.",
    tags: ["Marketplace", "Mobile", "Payments"],
    role: "Lead Product Designer",
    year: "2025",
    color: "#6C63FF",
    accent: "#8B7FFF",
    overview: "Campus Mart connects thousands of students with vetted vendors across food, fashion, and services in a single seamless app.",
    problem: "Students juggled 5+ apps and untrusted WhatsApp vendors, making campus commerce fragmented and unsafe.",
    solution: "A unified marketplace with vendor verification, real-time delivery, and integrated wallet — designed for speed on low-bandwidth networks.",
    outcome: "12k+ MAU within 4 months, 4.8★ store rating, and a 63% week-1 retention.",
  },
  {
    slug: "smart-clinic",
    name: "Smart Clinic",
    category: "Healthcare",
    description: "Healthcare appointment and telemedicine system built for university clinics and student wellness.",
    tags: ["Healthcare", "Booking", "Chat"],
    role: "Product Designer",
    year: "2025",
    color: "#4ADE80",
    accent: "#22C55E",
    overview: "Smart Clinic streamlines student healthcare from booking to prescriptions with a friendly, calming UI.",
    problem: "Long queues, paper records, and missed follow-ups made campus health feel bureaucratic.",
    solution: "A booking-first mobile app with symptom triage, video consults, and a clean health timeline.",
    outcome: "Wait times reduced 47% and student appointment attendance rose by 31%.",
  },
  {
    slug: "fittrack",
    name: "FitTrack",
    category: "Fitness",
    description: "Personalized fitness tracking with AI-driven workout plans and beautiful progress visualizations.",
    tags: ["Fitness", "Wearables", "AI"],
    role: "UI/UX Designer",
    year: "2024",
    color: "#F97316",
    accent: "#FB923C",
    overview: "FitTrack turns raw wearable data into motivating, personalized daily plans.",
    problem: "Existing fitness apps drown users in charts without giving actionable next steps.",
    solution: "A minimal today-screen with one clear action, plus rich weekly reviews.",
    outcome: "Beta users completed 2.4× more workouts vs their previous app.",
  },
  {
    slug: "budgetwise",
    name: "BudgetWise",
    category: "Finance",
    description: "Expense tracker that turns spending into stories, not spreadsheets.",
    tags: ["Fintech", "Analytics"],
    role: "Product Designer",
    year: "2024",
    color: "#38BDF8",
    accent: "#0EA5E9",
    overview: "BudgetWise helps young professionals visualize their money in narrative form.",
    problem: "Traditional finance apps feel like accounting software — cold and shame-inducing.",
    solution: "Warm typography, story-driven insights, and playful category illustrations.",
    outcome: "Users logged expenses 4× more often after the redesign.",
  },
  {
    slug: "educonnect",
    name: "EduConnect",
    category: "Education",
    description: "Student collaboration platform for study groups, notes, and peer mentorship.",
    tags: ["EdTech", "Social"],
    role: "Lead Designer",
    year: "2024",
    color: "#A78BFA",
    accent: "#8B5CF6",
    overview: "EduConnect brings study groups, shared notes, and mentorship into one calm space.",
    problem: "Students collaborated across Discord, Drive, and DMs — losing context constantly.",
    solution: "Course-anchored spaces with threaded notes and lightweight mentor matching.",
    outcome: "82% of pilot users made it their default study tool.",
  },
  {
    slug: "travelgo",
    name: "TravelGo",
    category: "Travel",
    description: "A travel booking experience that feels like flipping through a beautifully curated magazine.",
    tags: ["Travel", "Booking"],
    role: "UI/UX Designer",
    year: "2023",
    color: "#F472B6",
    accent: "#EC4899",
    overview: "TravelGo reimagines flight and stay booking as a discovery-first experience.",
    problem: "Booking flows optimize for conversion but strip away the joy of planning a trip.",
    solution: "Editorial layouts, cinematic imagery, and a bookable itinerary that reads like a story.",
    outcome: "Average session time doubled and conversion held flat.",
  },
];

export const skills = [
  "UI Design", "UX Research", "Wireframing", "Prototyping", "Interaction Design",
  "Design Systems", "Design Thinking", "Usability Testing", "Mobile Design",
  "Figma", "Adobe XD", "Photoshop", "Illustrator", "Framer",
];

export const tools = [
  { name: "Figma", short: "Fi" },
  { name: "Photoshop", short: "Ps" },
  { name: "Illustrator", short: "Ai" },
  { name: "After Effects", short: "Ae" },
  { name: "Framer", short: "Fr" },
  { name: "Notion", short: "N" },
  { name: "Slack", short: "Sl" },
  { name: "Jira", short: "Ji" },
];

export const process = [
  { step: "01", title: "Discover", desc: "Understand people, business, and constraints." },
  { step: "02", title: "Research", desc: "Interviews, audits, and competitive analysis." },
  { step: "03", title: "Wireframe", desc: "Structure ideas into low-fidelity flows." },
  { step: "04", title: "Prototype", desc: "Rapid, testable interactions." },
  { step: "05", title: "Visual Design", desc: "Craft the pixel-perfect surface." },
  { step: "06", title: "Testing", desc: "Validate with real users." },
  { step: "07", title: "Iteration", desc: "Refine based on evidence." },
  { step: "08", title: "Launch", desc: "Ship and measure impact." },
];

export const testimonials = [
  { name: "Amaka Ojo", role: "Founder", company: "Campus Mart", quote: "Abel shipped an interface our users genuinely love. Every screen felt considered.", rating: 5 },
  { name: "David Chen", role: "PM", company: "FitTrack", quote: "The design work moved our activation from 34% to 71%. Rare talent.", rating: 5 },
  { name: "Sarah Kim", role: "CTO", company: "Smart Clinic", quote: "Handoff was flawless. Design tokens, states, edge cases — all covered.", rating: 5 },
  { name: "Tunde Bello", role: "CEO", company: "EduConnect", quote: "Rare mix of taste and rigor. Would hire again in a heartbeat.", rating: 5 },
];
