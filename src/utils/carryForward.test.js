import test from "node:test";
import assert from "node:assert/strict";
import {
  addDays,
  diffDays,
  taskKey,
  reconcileCarryForward,
  rescheduleCarriedTask,
  togglePrioritizeCarriedTask
} from "./carryForward.js";

const mockDays = [
  {
    day: 1,
    tasks: [
      { subject: "Mathematics", topic: "Number System", subtopics: ["Natural numbers", "Whole numbers"] },
      { subject: "Reasoning", topic: "Analogy", subtopics: ["Number analogy"] }
    ]
  },
  {
    day: 2,
    tasks: [
      { subject: "Mathematics", topic: "BODMAS", subtopics: ["Order of operations"] }
    ]
  },
  {
    day: 3,
    tasks: [
      { subject: "General Science", topic: "Motion", subtopics: ["Newton laws"] }
    ]
  }
];

test("single missed day carries forward only incomplete tasks without duplicates", () => {
  const progress = {
    [taskKey(1, "Mathematics", "Number System", "Natural numbers")]: true
  };

  const res = reconcileCarryForward({
    planStartDate: "2026-12-01",
    currentDate: "2026-12-02",
    syllabusDays: mockDays,
    progress,
    existingCarried: []
  });

  assert.equal(res.currentDay, 2);
  assert.equal(res.carriedTasks.length, 2);
  assert.ok(res.carriedTasks.every((t) => t.originDay === 1 && t.targetDay === 2 && t.postponedDays === 1));
  assert.ok(!res.carriedTasks.some((t) => t.subtopic === "Natural numbers"));

  // Re-running on same day produces no duplicates
  const res2 = reconcileCarryForward({
    planStartDate: "2026-12-01",
    currentDate: "2026-12-02",
    syllabusDays: mockDays,
    progress,
    existingCarried: res.carriedTasks
  });
  assert.equal(res2.carriedTasks.length, 2);
});

test("multiple missed days carry forward all incomplete tasks and track postponedDays accurately", () => {
  const progress = {
    [taskKey(1, "Reasoning", "Analogy", "Number analogy")]: true
  };

  const res = reconcileCarryForward({
    planStartDate: "2026-12-01",
    currentDate: "2026-12-04", // Day 4 (missed days 1, 2, 3)
    syllabusDays: mockDays,
    progress,
    existingCarried: []
  });

  assert.equal(res.currentDay, 4);
  // Day 1 had 2 incomplete, Day 2 had 1, Day 3 had 1 => 4 total
  assert.equal(res.carriedTasks.length, 4);
  const day1Task = res.carriedTasks.find((t) => t.subtopic === "Whole numbers");
  assert.equal(day1Task.originDate, "2026-12-01");
  assert.equal(day1Task.postponedDays, 3);
  const day3Task = res.carriedTasks.find((t) => t.subtopic === "Newton laws");
  assert.equal(day3Task.postponedDays, 1);
});

test("reschedule and prioritize work without mutating completed status or duplicating", () => {
  const res = reconcileCarryForward({
    planStartDate: "2026-12-01",
    currentDate: "2026-12-02",
    syllabusDays: mockDays,
    progress: {},
    existingCarried: []
  });

  const targetId = res.carriedTasks[1].id;
  const prioritized = togglePrioritizeCarriedTask(res.carriedTasks, targetId);
  assert.equal(prioritized[0].id, targetId);
  assert.equal(prioritized[0].priority, true);

  const rescheduled = rescheduleCarriedTask(prioritized, targetId, "2026-12-01");
  const moved = rescheduled.find((t) => t.id === targetId);
  assert.equal(moved.targetDay, 3);
  assert.equal(moved.postponedDays, 2);
});

test("date helpers compute exact day offsets", () => {
  assert.equal(addDays("2026-12-29", 3), "2027-01-01");
  assert.equal(diffDays("2026-12-29", "2027-01-01"), 3);
});
