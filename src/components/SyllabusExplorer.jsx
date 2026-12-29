import React, { useState, useMemo } from "react";
import { SECTIONS, getAllSubtopics } from "../data/curriculum";
import { Search, ChevronDown, ChevronRight, CheckCircle2, Circle, BookOpen, HelpCircle, Layers, ArrowRight } from "lucide-react";

export default function SyllabusExplorer({ completedMap, quizScores, onToggleComplete, onOpenSubtopic }) {
  const [activeSectionId, setActiveSectionId] = useState("mathematics");
  const [expandedChapters, setExpandedChapters] = useState({ "math-number-system": true });
  const [query, setQuery] = useState("");

  const activeSection = SECTIONS.find((s) => s.id === activeSectionId) || SECTIONS[0];

  const sectionStats = useMemo(() => {
    const map = {};
    for (const sec of SECTIONS) {
      let total = 0;
      let done = 0;
      let chapters = 0;
      for (const subj of sec.subjects) {
        chapters += subj.chapters.length;
        for (const ch of subj.chapters) {
          for (const t of ch.topics) {
            for (const st of t.subtopics) {
              total += 1;
              if (completedMap[st.id]) done += 1;
            }
          }
        }
      }
      map[sec.id] = { total, done, chapters, pct: total ? Math.round((done / total) * 100) : 0 };
    }
    return map;
  }, [completedMap]);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return null;
    return getAllSubtopics().filter(
      ({ section, subject, chapter, topic, subtopic }) =>
        `${section.title} ${subject.title} ${chapter.title} ${topic.title} ${subtopic.title}`
          .toLowerCase()
          .includes(q)
    );
  }, [query]);

  const toggleChapter = (id) => {
    setExpandedChapters((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="explorer">
      <section className="section-head">
        <div>
          <h2>Section-Wise Complete Syllabus</h2>
          <p>Hierarchy: Section → Subject → Chapter → Topic → Subtopic → Concepts → Practice Questions</p>
        </div>
      </section>

      <div className="filters">
        <div className="search">
          <Search size={18} />
          <input
            placeholder="Search any section, chapter, topic, or subtopic (e.g. Remainder Theorem, Mensuration, Ohm's Law)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
      </div>

      {searchResults ? (
        <div className="search-results-wrap">
          <p className="result-count">Found {searchResults.length} matching subtopics</p>
          <div className="syllabus-results">
            {searchResults.map(({ section, subject, chapter, topic, subtopic }) => {
              const done = !!completedMap[subtopic.id];
              return (
                <div className="result-row clickable" key={subtopic.id}>
                  <input
                    type="checkbox"
                    checked={done}
                    onChange={() => onToggleComplete(subtopic.id)}
                  />
                  <span onClick={() => onOpenSubtopic(subtopic.id)} style={{ cursor: "pointer" }}>
                    <b>{subtopic.title}</b>
                    <small>
                      {section.title} › {subject.title} › {chapter.title} › {topic.title}
                    </small>
                  </span>
                  <button className="study-pill" onClick={() => onOpenSubtopic(subtopic.id)}>
                    Study & Quiz <ArrowRight size={13} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <>
          <div className="sec-tabs">
            {SECTIONS.map((sec) => {
              const st = sectionStats[sec.id];
              return (
                <button
                  key={sec.id}
                  className={`sec-tab ${activeSectionId === sec.id ? "active" : ""}`}
                  onClick={() => setActiveSectionId(sec.id)}
                >
                  <div className="sec-tab-top">
                    <b>{sec.title}</b>
                    <span>{st.pct}%</span>
                  </div>
                  <small>
                    {sec.badge} · {st.chapters} Chapters · {st.done}/{st.total} Subtopics
                  </small>
                </button>
              );
            })}
          </div>

          <div className="sec-banner">
            <div>
              <span className="eyebrow">ACTIVE SECTION · {activeSection.badge}</span>
              <h3>{activeSection.title}</h3>
              <p>{activeSection.description}</p>
            </div>
            <div className="sec-banner-stat">
              <strong>
                {sectionStats[activeSection.id].done}/{sectionStats[activeSection.id].total}
              </strong>
              <small>Subtopics Completed</small>
            </div>
          </div>

          <div className="subjects-stack">
            {activeSection.subjects.map((subject) => (
              <div className="subject-block" key={subject.id}>
                <div className="subject-block-head">
                  <Layers size={16} />
                  <span>SUBJECT: {subject.title}</span>
                  <small>{subject.chapters.length} Chapters</small>
                </div>

                <div className="chapters-list">
                  {subject.chapters.map((chapter, chIdx) => {
                    const isOpen = !!expandedChapters[chapter.id];
                    const chSubtopics = chapter.topics.flatMap((t) => t.subtopics);
                    const chDone = chSubtopics.filter((st) => completedMap[st.id]).length;

                    return (
                      <div className="chapter-card" key={chapter.id}>
                        <button className="chapter-head" onClick={() => toggleChapter(chapter.id)}>
                          <div className="chapter-title-wrap">
                            <span className="ch-num">Chapter {chIdx + 1}</span>
                            <div>
                              <strong>{chapter.title}</strong>
                              <small>{chapter.description}</small>
                            </div>
                          </div>
                          <div className="chapter-right">
                            <span className={`status ${chDone === chSubtopics.length ? "complete" : chDone ? "progress" : ""}`}>
                              {chDone}/{chSubtopics.length} Subtopics
                            </span>
                            {isOpen ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                          </div>
                        </button>

                        {isOpen && (
                          <div className="chapter-body">
                            {chapter.topics.map((topic) => (
                              <div className="topic-group" key={topic.id}>
                                <div className="topic-title">Topic: {topic.title}</div>
                                <div className="subtopic-cards">
                                  {topic.subtopics.map((st) => {
                                    const done = !!completedMap[st.id];
                                    const score = quizScores[st.id];
                                    return (
                                      <div className={`st-card ${done ? "done" : ""}`} key={st.id}>
                                        <div className="st-card-top">
                                          <button
                                            className="st-check"
                                            onClick={() => onToggleComplete(st.id)}
                                            title={done ? "Mark incomplete" : "Mark completed"}
                                          >
                                            {done ? <CheckCircle2 size={18} color="#557b37" /> : <Circle size={18} color="#8fa397" />}
                                          </button>
                                          <button className="st-name" onClick={() => onOpenSubtopic(st.id)}>
                                            {st.title}
                                          </button>
                                        </div>
                                        <div className="st-meta">
                                          <span>
                                            <BookOpen size={12} /> {st.concepts.length} concept{st.concepts.length !== 1 ? "s" : ""}
                                          </span>
                                          <span>
                                            <HelpCircle size={12} /> {st.questions.length} Qs
                                          </span>
                                          {score && (
                                            <span className="st-score">
                                              {score.correct}/{score.total}
                                            </span>
                                          )}
                                          <button className="st-open-btn" onClick={() => onOpenSubtopic(st.id)}>
                                            Open <ArrowRight size={12} />
                                          </button>
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
