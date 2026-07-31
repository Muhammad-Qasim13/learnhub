import { courses } from "../data/courses";

// Kept in one place so the Login page's "Fill demo login" button and this seed
// stay in sync.
export const DEMO_EMAIL = "demo@learnhub.com";
export const DEMO_PASSWORD = "demopass123";
const DEMO_ID = "u-demo-001";

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* localStorage unavailable (e.g. private browsing) — fail silently */
  }
}

/**
 * Ensures a fully working, populated demo account exists so the "Fill demo
 * login" shortcut on the Login page actually logs someone in, and gives
 * visitors something to explore (in-progress courses, a certificate,
 * wishlist, achievements) instead of an empty account.
 *
 * This only runs ONCE per browser: if the demo account already exists it
 * does nothing, so it never overwrites changes a visitor makes while
 * exploring it. Must run before AuthProvider's first render so its
 * useLocalStorage("learnhub_users", ...) picks up the seeded account.
 */
export function ensureDemoAccount() {
  const users = readJSON("learnhub_users", []);
  if (users.some((u) => u.email.toLowerCase() === DEMO_EMAIL)) return;

  const demoUser = {
    id: DEMO_ID,
    name: "Ayesha Demo",
    email: DEMO_EMAIL,
    password: DEMO_PASSWORD,
    avatar: `https://i.pravatar.cc/150?u=${encodeURIComponent(DEMO_EMAIL)}`,
    title: "Aspiring Full-Stack Developer",
    bio: "Exploring LearnHub's demo account to see how course progress, certificates, and achievements work.",
    joinedAt: new Date(Date.now() - 21 * 86400000).toISOString(),
  };
  writeJSON("learnhub_users", [...users, demoUser]);

  const daysAgo = (n) => new Date(Date.now() - n * 86400000).toISOString();
  const lessonIds = (n) => Array.from({ length: n }, (_, i) => `seed-${i + 1}`);
  const findCourse = (id) => courses.find((c) => c.id === id);

  const reactCourse = findCourse("c-001");
  const designCourse = findCourse("c-003");
  const dataCourse = findCourse("c-002");

  const enrollments = [
    reactCourse && {
      courseId: "c-001",
      enrolledAt: daysAgo(18),
      progress: 100,
      completedLessons: lessonIds(reactCourse.lessons),
      lastAccessed: daysAgo(2),
    },
    designCourse && {
      courseId: "c-003",
      enrolledAt: daysAgo(9),
      progress: 65,
      completedLessons: lessonIds(Math.round(designCourse.lessons * 0.65)),
      lastAccessed: daysAgo(1),
    },
    dataCourse && {
      courseId: "c-002",
      enrolledAt: daysAgo(3),
      progress: 20,
      completedLessons: lessonIds(Math.round(dataCourse.lessons * 0.2)),
      lastAccessed: daysAgo(0),
    },
  ].filter(Boolean);

  writeJSON(`learnhub_enrollments_${DEMO_ID}`, enrollments);
  writeJSON(`learnhub_wishlist_${DEMO_ID}`, ["c-006", "c-007"]);
  writeJSON(`learnhub_achievements_${DEMO_ID}`, [
    "first-step",
    "getting-started",
    "halfway-there",
    "course-complete",
    "certified",
  ]);
  writeJSON(`learnhub_certificates_${DEMO_ID}`, [
    { courseId: "c-001", issuedAt: daysAgo(2), certId: "CERT-DEMO0001" },
  ]);
  writeJSON(`learnhub_xp_${DEMO_ID}`, 280);
  writeJSON(`learnhub_streak_${DEMO_ID}`, { count: 4, lastDate: new Date().toDateString() });
  writeJSON(`learnhub_recent_${DEMO_ID}`, ["c-001", "c-003", "c-002"]);
  writeJSON(`learnhub_notifications_${DEMO_ID}`, [
    {
      id: "n-seed-1",
      message: 'Certificate earned for "Complete React Developer Course 2026"',
      icon: "bi-patch-check",
      createdAt: daysAgo(2),
      read: true,
    },
    {
      id: "n-seed-2",
      message: 'You unlocked "Halfway There" (+40 XP)',
      icon: "bi-hourglass-split",
      createdAt: daysAgo(4),
      read: true,
    },
  ]);
}
