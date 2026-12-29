import React from "react";
import {
  AlertTriangle,
  Bell,
  CheckCircle2,
  ArrowUpCircle,
  CalendarPlus,
  Clock3,
  ArrowRight,
  FastForward
} from "lucide-react";
import { findMatchingSubtopic } from "../data/curriculum";

export function DailyNotificationCard({
  currentDay,
  todayTotal,
  todayCompleted,
  todayPendingList,
  prevDayPendingCount,
  totalCarriedCount,
  carriedForTodayCount,
  planStartDate,
  currentDate,
  onSimulateNextDay,
  onGoToToday
}) {
  const allTodayDone = todayPendingList.length === 0 && carriedForTodayCount === 0;

  return (
    <section className="notif-card">
      <div className="notif-head">
        <div className="notif-title">
          <Bell size={18} />
          <div>
            <h3>Daily Task Alert & Carry-Forward Summary</h3>
            <small>
              Plan Day {currentDay} · Checked {currentDate} (Started {planStartDate})
            </small>
          </div>
        </div>
        <div className="notif-actions">
          <button className="sim-btn" onClick={onSimulateNextDay} title="Preview how incomplete tasks carry forward tomorrow">
            <FastForward size={13} /> Simulate Next Day
          </button>
          {onGoToToday && (
            <button className="study-pill" onClick={onGoToToday}>
              Go to Today's Tasks <ArrowRight size={13} />
            </button>
          )}
        </div>
      </div>

      <div className="notif-metrics">
        <div className="nm-box">
          <small>Today's Tasks</small>
          <strong>{todayTotal}</strong>
        </div>
        <div className="nm-box ok">
          <small>Completed Tasks</small>
          <strong>{todayCompleted}</strong>
        </div>
        <div className="nm-box warn">
          <small>Pending Tasks</small>
          <strong>{todayPendingList.length}</strong>
        </div>
        <div className="nm-box">
          <small>Previous Day Pending</small>
          <strong>{prevDayPendingCount}</strong>
        </div>
        <div className="nm-box alert">
          <small>Total Carried Forward</small>
          <strong>{totalCarriedCount}</strong>
        </div>
      </div>

      <div className="notif-alerts">
        {allTodayDone && (
          <div className="alert-banner success">
            <CheckCircle2 size={17} />
            <span>Great! You completed all today's tasks.</span>
          </div>
        )}

        {carriedForTodayCount > 0 && (
          <div className="alert-banner danger">
            <AlertTriangle size={17} />
            <span>
              You have {carriedForTodayCount} overdue carried-forward task{carriedForTodayCount !== 1 ? "s" : ""}. Please complete them first.
            </span>
          </div>
        )}

        {todayPendingList.length > 0 && (
          <div className="alert-banner warning">
            <Clock3 size={17} />
            <div>
              <strong>
                You have {todayPendingList.length} pending task{todayPendingList.length !== 1 ? "s" : ""} from today. These tasks will be added to tomorrow's schedule.
              </strong>
              <div className="pending-chips">
                {todayPendingList.slice(0, 8).map((p) => (
                  <span className="pending-chip" key={`${p.subject}-${p.topic}-${p.subtopic}`}>
                    <b>{p.subject}:</b> {p.subtopic}
                  </span>
                ))}
                {todayPendingList.length > 8 && (
                  <span className="pending-chip more">+{todayPendingList.length - 8} more</span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function CarriedForwardList({
  tasks,
  onComplete,
  onPrioritize,
  onReschedule,
  onOpenSubtopic
}) {
  if (!tasks || tasks.length === 0) return null;

  return (
    <div className="cf-wrap">
      <div className="cf-header">
        <div className="cf-header-left">
          <AlertTriangle size={16} />
          <strong>Carried Forward Tasks ({tasks.length})</strong>
          <span>Complete overdue tasks first</span>
        </div>
      </div>
      <div className="cf-list">
        {tasks.map((item) => {
          const match = findMatchingSubtopic(item.subtopic) || findMatchingSubtopic(item.topic);
          return (
            <div className={`cf-item ${item.priority ? "prioritized" : ""}`} key={item.id}>
              <label className="cf-check-wrap">
                <input
                  type="checkbox"
                  checked={false}
                  onChange={() => onComplete(item)}
                />
                <div className="cf-info">
                  <div className="cf-badges">
                    <span className="cf-badge">Carried Forward</span>
                    {item.priority && <span className="cf-badge prio">Prioritized</span>}
                    <span className="subject-tag">{item.subject}</span>
                    <span className="cf-meta-tag">
                      From Day {item.originDay} ({item.originDate}) · Postponed {item.postponedDays} day{item.postponedDays !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <strong>{item.subtopic}</strong>
                  <small>{item.topic}</small>
                </div>
              </label>

              <div className="cf-actions">
                <button
                  className={`cf-btn ${item.priority ? "active" : ""}`}
                  onClick={() => onPrioritize(item.id)}
                  title="Pin to top of carried-forward list"
                >
                  <ArrowUpCircle size={13} /> {item.priority ? "Prioritized" : "Prioritize"}
                </button>
                <button
                  className="cf-btn"
                  onClick={() => onReschedule(item.id)}
                  disabled={item.targetDay >= 60}
                  title="Move to next day"
                >
                  <CalendarPlus size={13} /> Reschedule
                </button>
                {match && (
                  <button
                    className="mini-study-btn"
                    onClick={() => onOpenSubtopic(match.subtopic.id)}
                  >
                    Concepts <ArrowRight size={11} />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
