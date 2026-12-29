import { mathChapters } from "./mathChapters.js";
import { reasoningChapters } from "./reasoningChapters.js";
import { scienceChapters } from "./scienceChapters.js";
import { gaChapters } from "./gaChapters.js";

function groupBySubject(chapters) {
  const map = new Map();
  for (const ch of chapters) {
    if (!map.has(ch.subject)) {
      map.set(ch.subject, {
        id: ch.subject.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        title: ch.subject,
        chapters: []
      });
    }
    map.get(ch.subject).chapters.push(ch);
  }
  return Array.from(map.values());
}

export const SECTIONS = [
  {
    id: "mathematics",
    title: "Mathematics",
    badge: "25 Questions · 25 Marks",
    description: "Complete 14-chapter quantitative aptitude syllabus from Number System to Trigonometry Basics.",
    subjects: groupBySubject(mathChapters)
  },
  {
    id: "reasoning",
    title: "General Intelligence & Reasoning",
    badge: "30 Questions · 30 Marks",
    description: "Verbal, analytical, and non-verbal reasoning with series, syllogism, blood relations, clocks, and dice.",
    subjects: groupBySubject(reasoningChapters)
  },
  {
    id: "general-science",
    title: "General Science",
    badge: "25 Questions · 25 Marks",
    description: "NCERT Class 9–10 Physics, Chemistry, and Life Sciences (Biology) concepts and exam MCQs.",
    subjects: groupBySubject(scienceChapters)
  },
  {
    id: "general-awareness",
    title: "General Awareness & Current Affairs",
    badge: "20 Questions · 20 Marks",
    description: "Indian History, Constitution, Geography, Economy, Indian Railways, ISRO, Awards, and Sports.",
    subjects: groupBySubject(gaChapters)
  }
];

export function getAllSubtopics() {
  const items = [];
  for (const section of SECTIONS) {
    for (const subject of section.subjects) {
      for (const chapter of subject.chapters) {
        for (const topic of chapter.topics) {
          for (const subtopic of topic.subtopics) {
            items.push({ section, subject, chapter, topic, subtopic });
          }
        }
      }
    }
  }
  return items;
}

export function findSubtopicById(subtopicId) {
  return getAllSubtopics().find((item) => item.subtopic.id === subtopicId) || null;
}

export function findMatchingSubtopic(text) {
  if (!text) return null;
  const q = text.toLowerCase().trim();
  const all = getAllSubtopics();
  return (
    all.find((item) => item.subtopic.title.toLowerCase() === q) ||
    all.find((item) => item.subtopic.title.toLowerCase().includes(q) || q.includes(item.subtopic.title.toLowerCase())) ||
    all.find((item) => item.chapter.title.toLowerCase().includes(q) || q.includes(item.chapter.title.toLowerCase())) ||
    null
  );
}
