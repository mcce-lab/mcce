import { COURSE_CARD_COLORS } from "@/config/courses";
import type { NavRoute } from "@/config/navigation";
import { NAV_GROUPS } from "@/config/navigation";

export const MARQUEE_LABEL = "Study shortcuts";
export const MARQUEE_PAUSE = "Pause scrolling";
export const MARQUEE_PLAY = "Resume scrolling";
export const MARQUEE_SPEED_PX_PER_SECOND = 52;
export const MARQUEE_COPIES = 2;

const SHORTCUTS: [NavRoute, string, string?][] = [
  ["/editor", "Annotate and save a copy"],
  ["/resources/student", "Claim free software"],
  ["/exams", "Find quizzes by course"],
  ["/thesis/kit", "Go from topic to report", "Thesis kit"],
  ["/plan-of-study", "Trace prerequisites"],
  ["/resources/open-source", "Check project licenses", "Open source"],
  ["/gpa-calculator", "Try different grades"],
  ["/search", "Filter by semester or type"],
  ["/tuition-fees", "Check costs by semester"],
  ["/thesis", "Review chapter requirements", "Thesis guide"],
  ["/resources", "Compare tools by cost", "Student tools"],
  ["/saved", "Reopen files on this device", "Saved files"],
  ["/admissions", "Check required documents"],
  ["/recent", "See the latest uploads"],
  ["/thesis/resources", "Find research tools", "Thesis resources"],
  ["/course", "Browse by year and term"],
];

const PAGES = NAV_GROUPS.flatMap((group) => group.entries);

export const MARQUEE_ITEMS = SHORTCUTS.map(([to, hint, title], index) => {
  const page = PAGES.find((entry) => "to" in entry && entry.to === to);
  if (!page) {
    throw new Error(`Missing navigation entry for ${to}`);
  }
  return {
    color: COURSE_CARD_COLORS[index % COURSE_CARD_COLORS.length],
    hint,
    icon: page.icon,
    label: title ?? page.label,
    to,
  };
});
