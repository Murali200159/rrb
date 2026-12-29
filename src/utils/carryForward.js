export const CARRY_KEY = "rrb-group-d-carry-forward-v1";

export function getLocalDateStr(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function parseLocalDate(dateStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function addDays(dateStr, days) {
  const dt = parseLocalDate(dateStr);
  dt.setDate(dt.getDate() + days);
  return getLocalDateStr(dt);
}

export function diffDays(fromStr, toStr) {
  const a = parseLocalDate(fromStr);
  const b = parseLocalDate(toStr);
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((b - a) / msPerDay);
}

export function taskKey(day, subject, topic, subtopic) {
  return `${day}|${subject}|${topic}|${subtopic}`;
}

export function getCurrentPlanDay(planStartDate, currentDate) {
  const raw = diffDays(planStartDate, currentDate) + 1;
  return Math.min(60, Math.max(1, raw));
}

/**
 * Reconciles missed tasks from all past days [1 .. currentDay - 1]
 * into carriedTasks for currentDay (or preserves manual reschedule if targetDay > currentDay).
 * Never duplicates tasks and never auto-completes pending tasks.
 */
export function reconcileCarryForward({
  planStartDate,
  currentDate,
  syllabusDays,
  progress,
  existingCarried = []
}) {
  const currentDay = getCurrentPlanDay(planStartDate, currentDate);
  const existingMap = new Map();
  for (const item of existingCarried) {
    existingMap.set(item.id, item);
  }

  const nextMap = new Map();

  for (let d = 1; d < currentDay; d++) {
    const dayObj = syllabusDays.find((x) => x.day === d);
    if (!dayObj) continue;
    const originDate = addDays(planStartDate, d - 1);

    for (const task of dayObj.tasks) {
      for (const st of task.subtopics) {
        const id = taskKey(d, task.subject, task.topic, st);
        if (progress[id]) {
          // Completed tasks are never carried forward
          continue;
        }
        const prev = existingMap.get(id);
        const targetDay = prev && prev.targetDay > currentDay ? Math.min(60, prev.targetDay) : currentDay;
        const targetDate = addDays(planStartDate, targetDay - 1);
        const postponedDays = Math.max(1, diffDays(originDate, targetDate));

        nextMap.set(id, {
          id,
          originDay: d,
          originDate,
          targetDay,
          targetDate,
          subject: task.subject,
          topic: task.topic,
          subtopic: st,
          postponedDays,
          priority: prev ? !!prev.priority : false
        });
      }
    }
  }

  return {
    planStartDate,
    lastCheckedDate: currentDate,
    currentDay,
    carriedTasks: sortCarriedTasks(Array.from(nextMap.values()))
  };
}

export function sortCarriedTasks(tasks) {
  return [...tasks].sort((a, b) => {
    if (a.priority !== b.priority) return a.priority ? -1 : 1;
    if (a.originDay !== b.originDay) return a.originDay - b.originDay;
    return a.subject.localeCompare(b.subject);
  });
}

export function rescheduleCarriedTask(carriedTasks, id, planStartDate) {
  return sortCarriedTasks(
    carriedTasks.map((t) => {
      if (t.id !== id) return t;
      const nextDay = Math.min(60, t.targetDay + 1);
      const nextDate = addDays(planStartDate, nextDay - 1);
      return {
        ...t,
        targetDay: nextDay,
        targetDate: nextDate,
        postponedDays: Math.max(1, diffDays(t.originDate, nextDate))
      };
    })
  );
}

export function togglePrioritizeCarriedTask(carriedTasks, id) {
  return sortCarriedTasks(
    carriedTasks.map((t) => (t.id === id ? { ...t, priority: !t.priority } : t))
  );
}
