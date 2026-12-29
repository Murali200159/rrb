import React, { useMemo, useState, useEffect } from "react";
import { syllabus } from "./syllabus";
import { SECTIONS, getAllSubtopics, findSubtopicById, findMatchingSubtopic } from "./data/curriculum";
import SyllabusExplorer from "./components/SyllabusExplorer";
import SubtopicDetail from "./components/SubtopicDetail";
import { DailyNotificationCard, CarriedForwardList } from "./components/CarriedForwardSection";
import {
  CARRY_KEY,
  getLocalDateStr,
  addDays,
  reconcileCarryForward,
  rescheduleCarriedTask,
  togglePrioritizeCarriedTask
} from "./utils/carryForward";
import {
  LayoutDashboard,
  CalendarDays,
  BookOpen,
  CheckCircle2,
  Clock3,
  ListTodo,
  RotateCcw,
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  Target,
  GraduationCap,
  Layers,
  ArrowRight
} from "lucide-react";

const KEY = "rrb-group-d-progress-v1";
const DEEP_KEY = "rrb-group-d-deep-progress-v1";
const QUIZ_KEY = "rrb-group-d-quiz-scores-v1";

const loadJson = (k) => {
  try {
    return JSON.parse(localStorage.getItem(k) || "{}");
  } catch {
    return {};
  }
};

function loadInitialCarryState(progress) {
  const todayStr = getLocalDateStr();
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem(CARRY_KEY) || "null");
  } catch {
    saved = null;
  }
  const planStartDate = saved?.planStartDate || todayStr;
  const existingCarried = Array.isArray(saved?.carriedTasks) ? saved.carriedTasks : [];
  const reconciled = reconcileCarryForward({
    planStartDate,
    currentDate: todayStr,
    syllabusDays: syllabus.days,
    progress,
    existingCarried
  });
  localStorage.setItem(CARRY_KEY, JSON.stringify(reconciled));
  return reconciled;
}

export default function App() {
  const [progress, setProgress] = useState(() => loadJson(KEY));
  const [deepCompleted, setDeepCompleted] = useState(() => loadJson(DEEP_KEY));
  const [quizScores, setQuizScores] = useState(() => loadJson(QUIZ_KEY));
  const [carryState, setCarryState] = useState(() => loadInitialCarryState(loadJson(KEY)));
  const [day, setDay] = useState(() => carryState.currentDay || 1);
  const [tab, setTab] = useState("dashboard");
  const [activeSubtopicId, setActiveSubtopicId] = useState(null);
  const [subject, setSubject] = useState("All Subjects");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState({});
  const [mobileMenu, setMobileMenu] = useState(false);

  const persistCarry = (nextCarry) => {
    setCarryState(nextCarry);
    localStorage.setItem(CARRY_KEY, JSON.stringify(nextCarry));
  };

  // Reconcile automatically whenever progress changes or when date changes
  useEffect(() => {
    const checkDate = carryState.lastCheckedDate || getLocalDateStr();
    const reconciled = reconcileCarryForward({
      planStartDate: carryState.planStartDate,
      currentDate: checkDate,
      syllabusDays: syllabus.days,
      progress,
      existingCarried: carryState.carriedTasks
    });
    if (
      reconciled.carriedTasks.length !== carryState.carriedTasks.length ||
      reconciled.currentDay !== carryState.currentDay
    ) {
      persistCarry(reconciled);
    }
  }, [progress]);

  // Also check on window focus in case the user left the tab open overnight
  useEffect(() => {
    const onFocus = () => {
      const todayStr = getLocalDateStr();
      if (todayStr !== carryState.lastCheckedDate) {
        const reconciled = reconcileCarryForward({
          planStartDate: carryState.planStartDate,
          currentDate: todayStr,
          syllabusDays: syllabus.days,
          progress,
          existingCarried: carryState.carriedTasks
        });
        persistCarry(reconciled);
        setDay(reconciled.currentDay);
      }
    };
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [carryState, progress]);

  const save = (next) => {
    setProgress(next);
    localStorage.setItem(KEY, JSON.stringify(next));
  };
  const keyFor = (d, s, t, sub) => `${d}|${s}|${t}|${sub}`;
  const isDone = (d, s, t, sub) => !!progress[keyFor(d, s, t, sub)];
  const setDone = (d, s, t, sub, val) => {
    const next = { ...progress };
    const k = keyFor(d, s, t, sub);
    if (val) next[k] = true;
    else delete next[k];
    save(next);
  };

  const handleCompleteCarried = (item) => {
    setDone(item.originDay, item.subject, item.topic, item.subtopic, true);
  };

  const handlePrioritizeCarried = (id) => {
    persistCarry({
      ...carryState,
      carriedTasks: togglePrioritizeCarriedTask(carryState.carriedTasks, id)
    });
  };

  const handleRescheduleCarried = (id) => {
    persistCarry({
      ...carryState,
      carriedTasks: rescheduleCarriedTask(carryState.carriedTasks, id, carryState.planStartDate)
    });
  };

  const handleSimulateNextDay = () => {
    const nextDate = addDays(carryState.lastCheckedDate || getLocalDateStr(), 1);
    const reconciled = reconcileCarryForward({
      planStartDate: carryState.planStartDate,
      currentDate: nextDate,
      syllabusDays: syllabus.days,
      progress,
      existingCarried: carryState.carriedTasks
    });
    persistCarry(reconciled);
    setDay(reconciled.currentDay);
  };

  const toggleDeepComplete = (subtopicId) => {
    const next = { ...deepCompleted };
    if (next[subtopicId]) delete next[subtopicId];
    else next[subtopicId] = true;
    setDeepCompleted(next);
    localStorage.setItem(DEEP_KEY, JSON.stringify(next));
  };

  const saveQuizScore = (subtopicId, correct, total) => {
    const prev = quizScores[subtopicId];
    const bestCorrect = prev ? Math.max(prev.correct, correct) : correct;
    const next = { ...quizScores, [subtopicId]: { correct: bestCorrect, total } };
    setQuizScores(next);
    localStorage.setItem(QUIZ_KEY, JSON.stringify(next));
  };

  const openSubtopic = (subtopicId) => {
    setActiveSubtopicId(subtopicId);
    setTab("syllabus");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const allItems = useMemo(
    () =>
      syllabus.days.flatMap((d) =>
        d.tasks.flatMap((t) =>
          t.subtopics.map((st) => ({
            day: d.day,
            subject: t.subject,
            topic: t.topic,
            subtopic: st,
            done: isDone(d.day, t.subject, t.topic, st)
          }))
        )
      ),
    [progress]
  );

  const allDeepSubtopics = useMemo(() => getAllSubtopics(), []);
  const deepDoneCount = allDeepSubtopics.filter((x) => deepCompleted[x.subtopic.id]).length;
  const deepPct = allDeepSubtopics.length ? Math.round((deepDoneCount / allDeepSubtopics.length) * 100) : 0;

  const total = allItems.length;
  const completed = allItems.filter((x) => x.done).length;
  const pct = total ? Math.round((completed / total) * 100) : 0;
  const today = syllabus.days.find((x) => x.day === day);
  const pending = allItems.filter((x) => !x.done);
  const todayItems = allItems.filter((x) => x.day === day);

  // Notification metrics for active plan day
  const planDay = carryState.currentDay || 1;
  const planDayItems = allItems.filter((x) => x.day === planDay);
  const planDayPending = planDayItems.filter((x) => !x.done);
  const planDayCompleted = planDayItems.filter((x) => x.done).length;
  const carriedForViewedDay = carryState.carriedTasks.filter((t) => t.targetDay === day);
  const carriedForPlanDay = carryState.carriedTasks.filter((t) => t.targetDay === planDay);
  const prevDayPendingCount =
    planDay > 1
      ? carryState.carriedTasks.filter((t) => t.originDay === planDay - 1).length
      : 0;

  const subjectStats = ["Mathematics", "Reasoning", "General Science", "General Awareness"].map((s) => {
    const a = allItems.filter((x) => x.subject === s);
    const c = a.filter((x) => x.done).length;
    return { name: s, total: a.length, done: c, pct: a.length ? Math.round((c / a.length) * 100) : 0 };
  });

  const sectionProgress = SECTIONS.map((sec) => {
    const items = allDeepSubtopics.filter((x) => x.section.id === sec.id);
    const done = items.filter((x) => deepCompleted[x.subtopic.id]).length;
    const chaptersCount = sec.subjects.reduce((acc, s) => acc + s.chapters.length, 0);
    return {
      id: sec.id,
      title: sec.title,
      badge: sec.badge,
      chaptersCount,
      total: items.length,
      done,
      pct: items.length ? Math.round((done / items.length) * 100) : 0
    };
  });

  const toggleExpand = (k) => setExpanded((p) => ({ ...p, [k]: !p[k] }));

  const nav = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "syllabus", label: "Complete Syllabus", icon: Layers },
    { id: "today", label: "Today's Tasks", icon: ListTodo },
    { id: "pending", label: "Pending Tasks", icon: Clock3 },
    { id: "calendar", label: "60-Day Calendar", icon: CalendarDays }
  ];

  const activeEntry = activeSubtopicId ? findSubtopicById(activeSubtopicId) : null;

  const taskCard = (task, d) => {
    const k = `${d}|${task.subject}|${task.topic}`;
    const done = task.subtopics.filter((st) => isDone(d, task.subject, task.topic, st)).length;
    return (
      <div className="task-card" key={k}>
        <button className="task-head" onClick={() => toggleExpand(k)}>
          <div>
            <span className="subject-tag">{task.subject}</span>
            <strong>{task.topic}</strong>
            <small>
              {done}/{task.subtopics.length} subtopics completed
            </small>
          </div>
          <div className="task-right">
            <span className={`status ${done === task.subtopics.length ? "complete" : done ? "progress" : ""}`}>
              {done === task.subtopics.length ? "Completed" : done ? "In progress" : "Pending"}
            </span>
            {expanded[k] ? <ChevronDown /> : <ChevronRight />}
          </div>
        </button>
        {expanded[k] && (
          <div className="subtopics">
            {task.subtopics.map((st) => {
              const match = findMatchingSubtopic(st) || findMatchingSubtopic(task.topic);
              return (
                <div className="subtopic-row" key={st}>
                  <label className="subtopic">
                    <input
                      type="checkbox"
                      checked={isDone(d, task.subject, task.topic, st)}
                      onChange={(e) => setDone(d, task.subject, task.topic, st, e.target.checked)}
                    />
                    <span>{st}</span>
                  </label>
                  {match && (
                    <button
                      className="mini-study-btn"
                      onClick={() => openSubtopic(match.subtopic.id)}
                      title={`Study ${match.subtopic.title}`}
                    >
                      Concepts <ArrowRight size={11} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand">
          <div className="brand-icon">
            <GraduationCap />
          </div>
          <div>
            <b>Railway Prep</b>
            <small>RRB Group D · Exam Platform</small>
          </div>
          <button className="close-menu" onClick={() => setMobileMenu(false)}>
            <X />
          </button>
        </div>

        <div className="nav-label">WORKSPACE</div>
        {nav.map((n) => (
          <button
            key={n.id}
            className={`nav-item ${tab === n.id ? "active" : ""}`}
            onClick={() => {
              setTab(n.id);
              if (n.id !== "syllabus") setActiveSubtopicId(null);
              setMobileMenu(false);
            }}
          >
            <n.icon size={18} />
            <span>{n.label}</span>
            {n.id === "today" && carriedForPlanDay.length > 0 && (
              <span className="nav-badge">{carriedForPlanDay.length}</span>
            )}
          </button>
        ))}

        <div className="sidebar-bottom">
          <div className="goal-box">
            <Target />
            <b>Deep Concept Mastery</b>
            <p>
              {deepDoneCount}/{allDeepSubtopics.length} syllabus subtopics mastered ({deepPct}%).
            </p>
          </div>
          <small>Progress, carry-forward & quiz scores save automatically.</small>
        </div>
      </aside>

      {mobileMenu && <div className="scrim" onClick={() => setMobileMenu(false)} />}

      <main className="main">
        <header className="topbar">
          <button className="menu-btn" onClick={() => setMobileMenu(true)}>
            <Menu />
          </button>
          <div>
            <span className="eyebrow">RRB GROUP D PREPARATION PLATFORM</span>
            <h1>{activeEntry ? activeEntry.subtopic.title : nav.find((n) => n.id === tab)?.label || "Dashboard"}</h1>
          </div>
          <div className="top-date">DAY {planDay} · {carryState.lastCheckedDate}</div>
        </header>

        {tab === "dashboard" && (
          <>
            <section className="welcome">
              <div>
                <span className="eyebrow light">SECTION → SUBJECT → CHAPTER → TOPIC → SUBTOPIC → CONCEPTS → QUIZ</span>
                <h2>
                  Master every concept.
                  <br />
                  Crack RRB Group D.
                </h2>
                <p>
                  Explore complete section-wise chapters with in-depth concepts, formulas, worked examples, and
                  practice MCQs alongside your 60-day study schedule.
                </p>
              </div>
              <div className="welcome-mark">
                <GraduationCap size={76} />
              </div>
            </section>

            <DailyNotificationCard
              currentDay={planDay}
              todayTotal={planDayItems.length}
              todayCompleted={planDayCompleted}
              todayPendingList={planDayPending}
              prevDayPendingCount={prevDayPendingCount}
              totalCarriedCount={carryState.carriedTasks.length}
              carriedForTodayCount={carriedForPlanDay.length}
              planStartDate={carryState.planStartDate}
              currentDate={carryState.lastCheckedDate}
              onSimulateNextDay={handleSimulateNextDay}
              onGoToToday={() => {
                setDay(planDay);
                setTab("today");
              }}
            />

            <section className="stats-grid">
              <Stat icon={BookOpen} label="Syllabus subtopics" value={`${deepDoneCount}/${allDeepSubtopics.length}`} hint={`${deepPct}% concepts mastered`} />
              <Stat icon={CheckCircle2} label="60-Day tasks done" value={completed} hint={`${pct}% of daily schedule`} />
              <Stat icon={Clock3} label="Pending daily tasks" value={total - completed} hint="Across 60-day plan" />
              <Stat
                icon={Target}
                label="Today's progress"
                value={`${todayItems.filter((x) => x.done).length}/${todayItems.length}`}
                hint={`Day ${day} task checklist`}
              />
            </section>

            <section className="section-head">
              <div>
                <h2>Section-wise syllabus mastery</h2>
                <p>Click any section to open its chapters, concepts, and practice questions.</p>
              </div>
              <button className="study-pill" onClick={() => { setActiveSubtopicId(null); setTab("syllabus"); }}>
                Open Complete Syllabus <ArrowRight size={14} />
              </button>
            </section>
            <section className="subject-grid">
              {sectionProgress.map((s) => (
                <div
                  className="subject-card clickable-card"
                  key={s.id}
                  onClick={() => {
                    setActiveSubtopicId(null);
                    setTab("syllabus");
                  }}
                >
                  <div className="subject-top">
                    <b>{s.title}</b>
                    <strong>{s.pct}%</strong>
                  </div>
                  <div className="bar">
                    <i style={{ width: `${s.pct}%` }} />
                  </div>
                  <small>
                    {s.chaptersCount} Chapters · {s.done}/{s.total} subtopics
                  </small>
                </div>
              ))}
            </section>

            <section className="section-head">
              <div>
                <h2>Today's study plan</h2>
                <p>Carried-forward tasks appear first, followed by Day {day} tasks.</p>
              </div>
              <select value={day} onChange={(e) => setDay(Number(e.target.value))}>
                {syllabus.days.map((d) => (
                  <option value={d.day} key={d.day}>
                    Day {d.day}
                  </option>
                ))}
              </select>
            </section>
            <div className="day-banner">
              <div>
                <b>Day {day}</b>
                <span>
                  {todayItems.filter((x) => x.done).length} / {todayItems.length} regular subtopics completed
                  {carriedForViewedDay.length > 0 ? ` · ${carriedForViewedDay.length} carried forward` : ""}
                </span>
              </div>
              <div className="bar wide">
                <i style={{ width: `${todayItems.length ? (todayItems.filter((x) => x.done).length / todayItems.length) * 100 : 0}%` }} />
              </div>
            </div>
            <CarriedForwardList
              tasks={carriedForViewedDay}
              onComplete={handleCompleteCarried}
              onPrioritize={handlePrioritizeCarried}
              onReschedule={handleRescheduleCarried}
              onOpenSubtopic={openSubtopic}
            />
            <section className="task-list">{today.tasks.map((t) => taskCard(t, day))}</section>
          </>
        )}

        {tab === "syllabus" && (
          activeEntry ? (
            <SubtopicDetail
              entry={activeEntry}
              isCompleted={!!deepCompleted[activeEntry.subtopic.id]}
              onToggleComplete={toggleDeepComplete}
              onSaveScore={saveQuizScore}
              savedScore={quizScores[activeEntry.subtopic.id]}
              onBack={() => setActiveSubtopicId(null)}
            />
          ) : (
            <SyllabusExplorer
              completedMap={deepCompleted}
              quizScores={quizScores}
              onToggleComplete={toggleDeepComplete}
              onOpenSubtopic={openSubtopic}
            />
          )
        )}

        {tab === "today" && (
          <>
            <section className="section-head">
              <div>
                <h2>Daily task checklist</h2>
                <p>Carried-forward tasks are prioritized at the top. Complete or reschedule them anytime.</p>
              </div>
              <select value={day} onChange={(e) => setDay(Number(e.target.value))}>
                {syllabus.days.map((d) => (
                  <option value={d.day} key={d.day}>
                    Day {d.day}
                  </option>
                ))}
              </select>
            </section>
            <div className="day-banner">
              <div>
                <b>Day {day}</b>
                <span>
                  {todayItems.filter((x) => x.done).length} / {todayItems.length} regular subtopics completed
                  {carriedForViewedDay.length > 0 ? ` · ${carriedForViewedDay.length} carried forward` : ""}
                </span>
              </div>
              <div className="bar wide">
                <i style={{ width: `${todayItems.length ? (todayItems.filter((x) => x.done).length / todayItems.length) * 100 : 0}%` }} />
              </div>
            </div>
            <CarriedForwardList
              tasks={carriedForViewedDay}
              onComplete={handleCompleteCarried}
              onPrioritize={handlePrioritizeCarried}
              onReschedule={handleRescheduleCarried}
              onOpenSubtopic={openSubtopic}
            />
            <section className="task-list">{today.tasks.map((t) => taskCard(t, day))}</section>
          </>
        )}

        {tab === "pending" && (
          <>
            <section className="section-head">
              <div>
                <h2>Pending tasks</h2>
                <p>All 60-day schedule subtopics not yet marked complete.</p>
              </div>
              <span className="count-pill">{pending.length} pending</span>
            </section>
            <div className="filters">
              <div className="search">
                <Search size={18} />
                <input
                  placeholder="Search pending tasks..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                <option>All Subjects</option>
                {subjectStats.map((s) => (
                  <option key={s.name}>{s.name}</option>
                ))}
              </select>
            </div>
            <div className="syllabus-results">
              {pending
                .filter(
                  (x) =>
                    (subject === "All Subjects" || x.subject === subject) &&
                    `${x.subject} ${x.topic} ${x.subtopic}`.toLowerCase().includes(query.toLowerCase())
                )
                .map((x) => (
                  <label className="result-row" key={`${x.day}-${x.subject}-${x.topic}-${x.subtopic}`}>
                    <input type="checkbox" onChange={() => setDone(x.day, x.subject, x.topic, x.subtopic, true)} />
                    <span>
                      <b>{x.subtopic}</b>
                      <small>
                        {x.subject} · {x.topic} · Day {x.day}
                      </small>
                    </span>
                    <em>Pending</em>
                  </label>
                ))}
            </div>
          </>
        )}

        {tab === "calendar" && (
          <>
            <section className="section-head">
              <div>
                <h2>Your 60-day roadmap</h2>
                <p>Select any day to view its study tasks.</p>
              </div>
            </section>
            <div className="calendar-grid">
              {syllabus.days.map((d) => {
                const its = allItems.filter((x) => x.day === d.day);
                const c = its.filter((x) => x.done).length;
                return (
                  <button
                    className={`day-tile ${c === its.length ? "day-done" : c ? "day-partial" : ""}`}
                    key={d.day}
                    onClick={() => {
                      setDay(d.day);
                      setTab("today");
                    }}
                  >
                    <b>{d.day}</b>
                    <small>DAY</small>
                    <span>
                      {c}/{its.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        <footer>
          <span>RRB Group D Preparation Platform</span>
          <span>Local progress · Auto-saved</span>
          <button
            onClick={() => {
              if (confirm("Reset all saved study progress, carry-forward history, and quiz scores?")) {
                save({});
                setDeepCompleted({});
                setQuizScores({});
                localStorage.removeItem(DEEP_KEY);
                localStorage.removeItem(QUIZ_KEY);
                const fresh = reconcileCarryForward({
                  planStartDate: getLocalDateStr(),
                  currentDate: getLocalDateStr(),
                  syllabusDays: syllabus.days,
                  progress: {},
                  existingCarried: []
                });
                persistCarry(fresh);
                setDay(1);
              }
            }}
          >
            <RotateCcw size={14} /> Reset progress
          </button>
        </footer>
      </main>
    </div>
  );
}

function Stat({ icon: Icon, label, value, hint }) {
  return (
    <div className="stat-card">
      <div className="stat-icon">
        <Icon size={19} />
      </div>
      <small>{label}</small>
      <strong>{value}</strong>
      <span>{hint}</span>
    </div>
  );
}
