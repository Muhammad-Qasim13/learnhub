import { createContext, useContext, useCallback, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage";
import { courses as allCourses, getCourseById } from "../data/courses";
import { useToast } from "./ToastContext";

const DataContext = createContext(null);

const BADGES = [
  { id: "first-step", name: "First Step", icon: "bi-flag", desc: "Enroll in your first course", xp: 20 },
  { id: "getting-started", name: "Getting Started", icon: "bi-rocket-takeoff", desc: "Complete your first lesson", xp: 20 },
  { id: "halfway-there", name: "Halfway There", icon: "bi-hourglass-split", desc: "Reach 50% in any course", xp: 40 },
  { id: "course-complete", name: "Course Master", icon: "bi-mortarboard", desc: "Complete a full course", xp: 100 },
  { id: "collector", name: "Course Collector", icon: "bi-collection", desc: "Enroll in 5 courses", xp: 60 },
  { id: "streak-3", name: "On a Roll", icon: "bi-fire", desc: "3-day learning streak", xp: 30 },
  { id: "wishlist-fan", name: "Wishlist Curator", icon: "bi-heart", desc: "Add 3 courses to your wishlist", xp: 15 },
  { id: "certified", name: "Certified", icon: "bi-patch-check", desc: "Earn your first certificate", xp: 100 },
];

export function DataProvider({ children, userId }) {
  const scope = userId || "guest";
  const { addToast } = useToast();

  const [enrollments, setEnrollments] = useLocalStorage(`learnhub_enrollments_${scope}`, []);
  // enrollments: [{ courseId, enrolledAt, progress: 0-100, completedLessons: [ids], lastAccessed }]

  const [wishlist, setWishlist] = useLocalStorage(`learnhub_wishlist_${scope}`, []);
  // wishlist: [courseId]

  const [achievements, setAchievements] = useLocalStorage(`learnhub_achievements_${scope}`, []);
  // achievements: [badgeId]

  const [certificates, setCertificates] = useLocalStorage(`learnhub_certificates_${scope}`, []);
  // certificates: [{ courseId, issuedAt, certId }]

  const [xp, setXp] = useLocalStorage(`learnhub_xp_${scope}`, 0);
  const [streak, setStreak] = useLocalStorage(`learnhub_streak_${scope}`, { count: 0, lastDate: null });
  const [recentlyViewed, setRecentlyViewed] = useLocalStorage(`learnhub_recent_${scope}`, []);
  const [notifications, setNotifications] = useLocalStorage(`learnhub_notifications_${scope}`, []);
  // notifications: [{ id, icon, message, createdAt, read }]

  const [myReviews, setMyReviews] = useLocalStorage(`learnhub_reviews_${scope}`, {});
  // myReviews: { [courseId]: { rating, comment, createdAt } }

  const pushNotification = useCallback(
    (message, icon = "bi-bell") => {
      setNotifications((prev) => [
        { id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, message, icon, createdAt: new Date().toISOString(), read: false },
        ...prev,
      ].slice(0, 30));
    },
    [setNotifications]
  );

  const markNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, [setNotifications]);

  const clearNotifications = useCallback(() => setNotifications([]), [setNotifications]);

  const unreadNotifications = useMemo(() => notifications.filter((n) => !n.read).length, [notifications]);

  const unlockBadge = useCallback(
    (badgeId) => {
      setAchievements((prev) => {
        if (prev.includes(badgeId)) return prev;
        const badge = BADGES.find((b) => b.id === badgeId);
        if (badge) {
          setXp((xpPrev) => xpPrev + badge.xp);
          addToast(`Achievement unlocked: ${badge.name}`, "success", "bi-award");
          pushNotification(`You unlocked "${badge.name}" (+${badge.xp} XP)`, badge.icon);
        }
        return [...prev, badgeId];
      });
    },
    [setAchievements, setXp, addToast, pushNotification]
  );

  const bumpStreak = useCallback(() => {
    const today = new Date().toDateString();
    setStreak((prev) => {
      if (prev.lastDate === today) return prev;
      const yesterday = new Date(Date.now() - 86400000).toDateString();
      const nextCount = prev.lastDate === yesterday ? prev.count + 1 : 1;
      if (nextCount >= 3) unlockBadge("streak-3");
      return { count: nextCount, lastDate: today };
    });
  }, [setStreak, unlockBadge]);

  const isEnrolled = useCallback((courseId) => enrollments.some((e) => e.courseId === courseId), [enrollments]);
  const getEnrollment = useCallback((courseId) => enrollments.find((e) => e.courseId === courseId), [enrollments]);

  const enroll = useCallback(
    (courseId) => {
      if (isEnrolled(courseId)) return;
      const newEnrollment = {
        courseId,
        enrolledAt: new Date().toISOString(),
        progress: 0,
        completedLessons: [],
        lastAccessed: new Date().toISOString(),
      };
      const next = [...enrollments, newEnrollment];
      setEnrollments(next);
      unlockBadge("first-step");
      if (next.length >= 5) unlockBadge("collector");
      addToast("Enrolled successfully. Happy learning!", "success", "bi-check-circle");
      bumpStreak();
    },
    [enrollments, isEnrolled, setEnrollments, unlockBadge, addToast, bumpStreak]
  );

  const unenroll = useCallback(
    (courseId) => {
      setEnrollments(enrollments.filter((e) => e.courseId !== courseId));
      addToast("Removed from My Learning", "info", "bi-dash-circle");
    },
    [enrollments, setEnrollments, addToast]
  );

  const updateProgress = useCallback(
    (courseId, progress, lessonId) => {
      const course = getCourseById(courseId);
      setEnrollments((prev) =>
        prev.map((e) => {
          if (e.courseId !== courseId) return e;
          const completedLessons = lessonId && !e.completedLessons.includes(lessonId)
            ? [...e.completedLessons, lessonId]
            : e.completedLessons;
          const clampedProgress = Math.max(e.progress, Math.min(100, progress));
          return { ...e, progress: clampedProgress, completedLessons, lastAccessed: new Date().toISOString() };
        })
      );
      bumpStreak();
      if (progress >= 1) unlockBadge("getting-started");
      if (progress >= 50) unlockBadge("halfway-there");
      if (progress >= 100 && course) {
        unlockBadge("course-complete");
        setCertificates((prev) => {
          if (prev.some((c) => c.courseId === courseId)) return prev;
          unlockBadge("certified");
          addToast(`Certificate earned for ${course.title}!`, "success", "bi-patch-check");
          pushNotification(`Certificate earned for "${course.title}"`, "bi-patch-check");
          return [...prev, { courseId, issuedAt: new Date().toISOString(), certId: `CERT-${Date.now()}` }];
        });
      }
    },
    [setEnrollments, setCertificates, unlockBadge, addToast, bumpStreak, pushNotification]
  );

  const isWishlisted = useCallback((courseId) => wishlist.includes(courseId), [wishlist]);

  const toggleWishlist = useCallback(
    (courseId) => {
      setWishlist((prev) => {
        const exists = prev.includes(courseId);
        const next = exists ? prev.filter((id) => id !== courseId) : [...prev, courseId];
        if (!exists) {
          addToast("Added to wishlist", "success", "bi-heart-fill");
          if (next.length >= 3) unlockBadge("wishlist-fan");
        } else {
          addToast("Removed from wishlist", "info", "bi-heart");
        }
        return next;
      });
    },
    [setWishlist, addToast, unlockBadge]
  );

  const submitReview = useCallback(
    (courseId, rating, comment) => {
      setMyReviews((prev) => ({
        ...prev,
        [courseId]: { rating, comment, createdAt: new Date().toISOString() },
      }));
      addToast("Thanks for your review!", "success", "bi-chat-heart");
    },
    [setMyReviews, addToast]
  );

  const getMyReview = useCallback((courseId) => myReviews[courseId], [myReviews]);

  const trackRecentlyViewed = useCallback(
    (courseId) => {
      setRecentlyViewed((prev) => [courseId, ...prev.filter((id) => id !== courseId)].slice(0, 8));
    },
    [setRecentlyViewed]
  );

  const enrolledCourses = useMemo(
    () => enrollments.map((e) => ({ ...getCourseById(e.courseId), enrollment: e })).filter((c) => c.id),
    [enrollments]
  );

  const wishlistedCourses = useMemo(
    () => wishlist.map((id) => getCourseById(id)).filter(Boolean),
    [wishlist]
  );

  const recentlyViewedCourses = useMemo(
    () => recentlyViewed.map((id) => getCourseById(id)).filter(Boolean),
    [recentlyViewed]
  );

  const stats = useMemo(() => {
    const completed = enrollments.filter((e) => e.progress >= 100).length;
    const inProgress = enrollments.filter((e) => e.progress > 0 && e.progress < 100).length;
    const totalHoursApprox = enrollments.reduce((sum, e) => {
      const course = getCourseById(e.courseId);
      if (!course) return sum;
      const hoursMatch = course.duration.match(/(\d+)h/);
      const hours = hoursMatch ? parseInt(hoursMatch[1], 10) : 0;
      return sum + hours * (e.progress / 100);
    }, 0);
    return {
      totalEnrolled: enrollments.length,
      completed,
      inProgress,
      hoursLearned: Math.round(totalHoursApprox),
      certificates: certificates.length,
      xp,
      streak: streak.count,
      badgesEarned: achievements.length,
    };
  }, [enrollments, certificates, xp, streak, achievements]);

  const value = {
    allCourses,
    enrollments,
    enrolledCourses,
    isEnrolled,
    getEnrollment,
    enroll,
    unenroll,
    updateProgress,
    wishlist,
    wishlistedCourses,
    isWishlisted,
    toggleWishlist,
    achievements,
    badges: BADGES,
    certificates,
    xp,
    streak,
    recentlyViewedCourses,
    trackRecentlyViewed,
    notifications,
    unreadNotifications,
    markNotificationsRead,
    clearNotifications,
    submitReview,
    getMyReview,
    stats,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within DataProvider");
  return ctx;
}
