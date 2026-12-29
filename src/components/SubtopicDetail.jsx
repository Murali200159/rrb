import React, { useState, useEffect } from "react";
import { ArrowLeft, CheckCircle2, Circle, BookOpen, Lightbulb, HelpCircle, Award, ChevronRight } from "lucide-react";

export default function SubtopicDetail({ entry, isCompleted, onToggleComplete, onSaveScore, savedScore, onBack }) {
  const { section, subject, chapter, topic, subtopic } = entry;
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    setAnswers({});
  }, [subtopic.id]);

  const totalQ = subtopic.questions?.length || 0;
  const answeredCount = Object.keys(answers).length;
  const correctCount = (subtopic.questions || []).filter((q, idx) => answers[idx] === q.answer).length;

  const handleSelect = (qIdx, optIdx) => {
    if (answers[qIdx] !== undefined) return;
    const next = { ...answers, [qIdx]: optIdx };
    setAnswers(next);
    const nextCorrect = (subtopic.questions || []).filter((q, i) => next[i] === q.answer).length;
    if (Object.keys(next).length === totalQ && totalQ > 0) {
      onSaveScore(subtopic.id, nextCorrect, totalQ);
    }
  };

  return (
    <div className="detail-view">
      <div className="detail-topbar">
        <button className="back-btn" onClick={onBack}>
          <ArrowLeft size={16} /> Back to Syllabus
        </button>
        <button
          className={`complete-toggle ${isCompleted ? "done" : ""}`}
          onClick={() => onToggleComplete(subtopic.id)}
        >
          {isCompleted ? <CheckCircle2 size={16} /> : <Circle size={16} />}
          {isCompleted ? "Completed" : "Mark as Completed"}
        </button>
      </div>

      <div className="breadcrumb">
        <span>{section.title}</span>
        <ChevronRight size={13} />
        <span>{subject.title}</span>
        <ChevronRight size={13} />
        <span>{chapter.title}</span>
        <ChevronRight size={13} />
        <span>{topic.title}</span>
      </div>

      <div className="detail-hero">
        <div>
          <span className="eyebrow light">SUBTOPIC DEEP DIVE</span>
          <h2>{subtopic.title}</h2>
          <p>
            {subtopic.concepts.length} individual concept{subtopic.concepts.length !== 1 ? "s" : ""} ·{" "}
            {totalQ} practice question{totalQ !== 1 ? "s" : ""}
            {savedScore ? ` · Best Score: ${savedScore.correct}/${savedScore.total}` : ""}
          </p>
        </div>
      </div>

      <section className="detail-section">
        <div className="detail-sec-head">
          <BookOpen size={18} />
          <h3>Individual Concepts</h3>
        </div>
        <div className="concepts-grid">
          {subtopic.concepts.map((c, idx) => (
            <article className="concept-card" key={idx}>
              <div className="concept-num">Concept {idx + 1}</div>
              <h4>{c.title}</h4>
              <p className="concept-exp">{c.explanation}</p>
              {c.formula && (
                <div className="concept-box formula">
                  <strong>Key Formula / Rule</strong>
                  <span>{c.formula}</span>
                </div>
              )}
              {c.example && (
                <div className="concept-box example">
                  <strong>Worked Example</strong>
                  <span>{c.example}</span>
                </div>
              )}
              {c.tip && (
                <div className="concept-tip">
                  <Lightbulb size={15} />
                  <span>{c.tip}</span>
                </div>
              )}
            </article>
          ))}
        </div>
      </section>

      <section className="detail-section">
        <div className="detail-sec-head">
          <HelpCircle size={18} />
          <h3>Practice Questions</h3>
          {answeredCount > 0 && (
            <span className="quiz-pill">
              <Award size={14} /> Score: {correctCount}/{totalQ}
            </span>
          )}
        </div>

        <div className="quiz-list">
          {(subtopic.questions || []).map((q, qIdx) => {
            const picked = answers[qIdx];
            const isAnswered = picked !== undefined;
            return (
              <div className="quiz-card" key={qIdx}>
                <div className="quiz-q">
                  <span className="q-num">Q{qIdx + 1}.</span> {q.q}
                </div>
                <div className="quiz-options">
                  {q.options.map((opt, optIdx) => {
                    let cls = "quiz-opt";
                    if (isAnswered) {
                      if (optIdx === q.answer) cls += " correct";
                      else if (optIdx === picked) cls += " wrong";
                    }
                    return (
                      <button
                        key={optIdx}
                        className={cls}
                        onClick={() => handleSelect(qIdx, optIdx)}
                        disabled={isAnswered}
                      >
                        <span className="opt-letter">{String.fromCharCode(65 + optIdx)}</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {isAnswered && (
                  <div className={`quiz-exp ${picked === q.answer ? "ok" : "bad"}`}>
                    <strong>{picked === q.answer ? "Correct!" : "Incorrect."}</strong> {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
