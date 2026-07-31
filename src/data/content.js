// Static content used across the marketing pages (testimonials, FAQ, team, timeline)

export const testimonials = [
  {
    id: "t1",
    name: "Ayesha Siddiqui",
    role: "Frontend Developer @ Careem",
    avatar: "https://i.pravatar.cc/150?img=5",
    rating: 5,
    text:
      "LearnHub's React course took me from writing jQuery to shipping production apps in 12 weeks. The project-based structure made everything click.",
  },
  {
    id: "t2",
    name: "Danish Osama",
    role: "Data Analyst @ Systems Limited",
    avatar: "https://i.pravatar.cc/150?img=15",
    rating: 5,
    text:
      "I tried three other platforms before this one. The Python for Data Science course was the first one that actually explained the 'why', not just the syntax.",
  },
  {
    id: "t3",
    name: "Hina Kausar",
    role: "Product Designer @ Daraz",
    avatar: "https://i.pravatar.cc/150?img=25",
    rating: 5,
    text:
      "The UI/UX Masterclass gave me a portfolio I was actually proud of. I got two interview callbacks within a week of publishing my case studies.",
  },
  {
    id: "t4",
    name: "Luqman Farooq",
    role: "Founder, Studio Sabz",
    avatar: "https://i.pravatar.cc/150?img=33",
    rating: 4,
    text:
      "The marketing strategy course paid for itself in the first month. Practical, no-fluff, and immediately applicable to my own business.",
  },
  {
    id: "t5",
    name: "Nadia Pervaiz",
    role: "ML Engineer @ NetSol Technologies",
    avatar: "https://i.pravatar.cc/150?img=44",
    rating: 5,
    text:
      "Deep Learning from Scratch is the most rigorous online course I've taken. Implementing backprop by hand finally made it stick.",
  },
  {
    id: "t6",
    name: "Bilal Warraich",
    role: "iOS Developer, Freelance",
    avatar: "https://i.pravatar.cc/150?img=60",
    rating: 5,
    text:
      "React Native let me finally ship for both platforms without hiring a second team. Worth every penny of the course.",
  },
];

export const faqs = [
  {
    q: "How do I get access to a course after enrolling?",
    a: "Once you enroll, the course is added to your 'My Learning' page immediately. You can start watching lessons right away and your progress is saved automatically.",
  },
  {
    q: "Do courses expire?",
    a: "No. Once you enroll in a course, you have lifetime access to its content, including any future updates the instructor makes.",
  },
  {
    q: "Can I get a certificate after finishing a course?",
    a: "Yes. When your course progress reaches 100%, a certificate is automatically generated on your Certificates page, ready to download or print.",
  },
  {
    q: "What if I'm not satisfied with a course?",
    a: "We offer a 30-day satisfaction guarantee. If a course isn't right for you, reach out through the Contact page and our team will help.",
  },
  {
    q: "Do I need any prior experience to start?",
    a: "It depends on the course. Each course lists its difficulty level and requirements clearly on the course details page, and many are designed for complete beginners.",
  },
  {
    q: "Can I access courses on mobile?",
    a: "Yes, LearnHub is fully responsive and works seamlessly across desktop, tablet, and mobile browsers.",
  },
];

export const team = [
  {
    name: "Muhammad Qasim",
    role: "CEO & Co-Founder",
    avatar: "https://i.pravatar.cc/150?img=9",
    bio: "Previously led online education initiatives reaching 2M+ learners across Pakistan and the wider region.",
  },
  {
    name: "Rida Malik",
    role: "CTO & Co-Founder",
    avatar: "https://i.pravatar.cc/150?img=13",
    bio: "Built scalable learning platforms for a decade at Lahore and Karachi tech companies before starting LearnHub.",
  },
  {
    name: "Sarah Aziz",
    role: "Head of Curriculum",
    avatar: "https://i.pravatar.cc/150?img=20",
    bio: "Former university lecturer in Islamabad focused on making rigorous education accessible to every student.",
  },
  {
    name: "Talha Nadeem",
    role: "Head of Design",
    avatar: "https://i.pravatar.cc/150?img=53",
    bio: "Leads the design system and product experience across the platform from our Lahore studio.",
  },
];

export const timeline = [
  { year: "2021", title: "LearnHub founded", text: "Started in Lahore with 5 courses and a mission to make quality education accessible across Pakistan." },
  { year: "2022", title: "10,000 learners", text: "Reached our first major community milestone and launched mobile support." },
  { year: "2023", title: "Instructor marketplace", text: "Opened the platform to independent instructors from Karachi, Islamabad, and beyond." },
  { year: "2024", title: "500,000 learners", text: "Crossed half a million learners across Pakistan and the wider region." },
  { year: "2025", title: "Certification program", text: "Launched verified certificates recognized by hiring partners across the country." },
  { year: "2026", title: "1M+ learners", text: "LearnHub becomes home to over a million lifelong learners." },
];

export const courseReviews = (courseId) => {
  // Deterministic pseudo-reviews generated per course so each course page has content
  const pool = [
    { name: "Maria Yousaf", avatar: "https://i.pravatar.cc/150?img=21", rating: 5, text: "Clear explanations and great pacing. Exactly what I needed." },
    { name: "Jawad Baig", avatar: "https://i.pravatar.cc/150?img=22", rating: 4, text: "Solid course overall, a couple sections felt a bit fast." },
    { name: "Sofia Anwar", avatar: "https://i.pravatar.cc/150?img=23", rating: 5, text: "The projects made all the difference. Highly recommend." },
    { name: "Ibrahim Sheikh", avatar: "https://i.pravatar.cc/150?img=24", rating: 5, text: "Best investment I've made in my career this year." },
    { name: "Wania Zafar", avatar: "https://i.pravatar.cc/150?img=26", rating: 4, text: "Great content, wish there were more exercises at the end." },
  ];
  return pool.map((r, i) => ({ id: `${courseId}-rev-${i}`, ...r }));
};

export const ratingBreakdown = {
  5: 68,
  4: 22,
  3: 6,
  2: 3,
  1: 1,
};
