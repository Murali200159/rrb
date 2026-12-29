export const reasoningChapters = [
  {
    id: "reas-verbal-logic",
    subject: "Verbal & Logical Reasoning",
    title: "Analogy, Classification & Series",
    description: "Number, letter, and word analogies; odd-one-out; number & alphabetical series.",
    topics: [
      {
        id: "analogy-classification",
        title: "Analogy & Odd-One-Out",
        subtopics: [
          {
            id: "number-word-analogy",
            title: "Number, Letter & Word Analogy",
            concepts: [
              {
                title: "Relationship Mapping (A : B :: C : D)",
                explanation: "Identify the exact relationship between the first pair (squares, cubes, prime offsets, synonyms, country-capital, instrument-measurement) and apply the identical rule to the second pair.",
                formula: "Priority check: Prime/Square/Cube → Multiply/Divide → Add/Subtract → Digit sum",
                example: "9 : 81 :: 12 : ? → 12² = 144.",
                tip: "Memorize A=1 to Z=26 (EJOTY: 5,10,15,20,25) and opposite letter pairs (A-Z, B-Y, C-X... sum=27)."
              }
            ],
            questions: [
              {
                q: "7 : 50 :: 11 : ?",
                options: ["120", "121", "122", "123"],
                answer: 2,
                explanation: "Pattern is n : n² + 1. 7² + 1 = 50; 11² + 1 = 122."
              }
            ]
          },
          {
            id: "classification-odd-one",
            title: "Classification (Odd One Out)",
            concepts: [
              {
                title: "Finding the Non-Matching Element",
                explanation: "Three of the four options share a common mathematical, alphabetical, or semantic property; the fourth breaks that rule.",
                formula: "Check: Divisibility, Prime/Square, Vowel/Consonant, Letter gap",
                example: "Odd one among 27, 64, 125, 144: 144 is a square (12²), while 27(3³), 64(4³), 125(5³) are cubes.",
                tip: "64 is both 8² and 4³ — check the other options first before classifying it!"
              }
            ],
            questions: [
              {
                q: "Find the odd one out: 17, 23, 29, 35",
                options: ["17", "23", "29", "35"],
                answer: 3,
                explanation: "17, 23, and 29 are prime numbers; 35 (= 5 × 7) is composite."
              }
            ]
          }
        ]
      },
      {
        id: "number-alphabet-series",
        title: "Number & Alphabetical Series",
        subtopics: [
          {
            id: "number-series",
            title: "Number Series",
            concepts: [
              {
                title: "Difference, Double-Difference & Alternating Patterns",
                explanation: "When terms grow slowly, check differences (1st and 2nd order). When terms grow rapidly, check multiplication ± constant, squares, or cubes.",
                formula: "Slow growth → ±d | Fast growth → ×k ± c | Up-down → Alternating series",
                example: "2, 6, 12, 20, 30, ? → Differences are +4, +6, +8, +10 → next +12 = 42.",
                tip: "Always compute first differences if the pattern isn't immediately obvious."
              }
            ],
            questions: [
              {
                q: "Find the next number: 3, 7, 15, 31, 63, ?",
                options: ["125", "126", "127", "128"],
                answer: 2,
                explanation: "Each term = (previous × 2) + 1. 63 × 2 + 1 = 127."
              }
            ]
          },
          {
            id: "coding-decoding",
            title: "Coding-Decoding",
            concepts: [
              {
                title: "Letter Shifting, Reverse & Substitution",
                explanation: "Letters are shifted forward/backward (+1, +2, -1...), reversed in order, or paired with opposite letters (sum of positions = 27).",
                formula: "Opposite letter position = 27 - Position",
                example: "If CAT = 24 (3+1+20), then DOG = 4+15+7 = 26.",
                tip: "Write A-M on top and Z-N below in your rough sheet during the exam."
              }
            ],
            questions: [
              {
                q: "In a code, BOOK is written as CPPL. How is PEN written?",
                options: ["QFO", "QDO", "RFO", "QEP"],
                answer: 0,
                explanation: "Each letter shifts +1: P→Q, E→F, N→O → QFO."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "reas-analytical",
    subject: "Analytical & Critical Reasoning",
    title: "Syllogism, Venn Diagrams & Blood Relations",
    description: "Deductive logic, Venn diagrams, family trees, direction sense, and seating arrangements.",
    topics: [
      {
        id: "syllogism-venn",
        title: "Syllogism & Venn Diagrams",
        subtopics: [
          {
            id: "syllogism",
            title: "Syllogism (Statements & Conclusions)",
            concepts: [
              {
                title: "Universal & Particular Propositions",
                explanation: "Evaluate conclusions strictly from the given statements using Venn diagrams. 'All A are B' does NOT imply 'All B are A'.",
                formula: "Either-Or pair: Complementary (Some + No, or All + Some not) with same subject & predicate, both individually uncertain",
                example: "All cats are dogs. Some dogs are pets → 'Some cats are pets' is uncertain (does not definitely follow).",
                tip: "Never use real-world knowledge; treat statements as 100% true even if absurd."
              }
            ],
            questions: [
              {
                q: "Statements: All pens are books. All books are papers. Conclusion: All pens are papers.",
                options: ["Definitely follows", "Does not follow", "Either follows", "Data inadequate"],
                answer: 0,
                explanation: "Pens ⊂ Books ⊂ Papers → All pens are definitely papers."
              }
            ]
          },
          {
            id: "venn-diagrams",
            title: "Logical Venn Diagrams",
            concepts: [
              {
                title: "Set Relationships (Inclusion, Intersection, Disjoint)",
                explanation: "Represent groups as circles: concentric circles for subset (Apple-Fruit), overlapping for partial relation (Doctor-Author), separate for disjoint (Dog-Cat).",
                formula: "n(A ∪ B) = n(A) + n(B) - n(A ∩ B)",
                example: "India, Delhi, Asia → Three concentric circles: Delhi ⊂ India ⊂ Asia.",
                tip: "In number-based Venn diagrams, read carefully whether 'only A' or 'total A' is asked."
              }
            ],
            questions: [
              {
                q: "Which diagram best represents: Rose, Flower, Lotus?",
                options: ["Three disjoint circles", "One big circle containing two separate small circles", "Three concentric circles", "Three overlapping circles"],
                answer: 1,
                explanation: "Both Rose and Lotus are Flowers, and no Rose is a Lotus."
              }
            ]
          }
        ]
      },
      {
        id: "relations-directions",
        title: "Blood Relations, Directions & Order",
        subtopics: [
          {
            id: "blood-relations",
            title: "Blood Relations",
            concepts: [
              {
                title: "Family Tree Notation",
                explanation: "Draw generation levels vertically, couples with '=', siblings with '—', '+' for male and '-' for female. Never assume gender from a name.",
                formula: "Pointing problems: Break from 'my' / 'his' backward",
                example: "A is B's sister; C is B's mother → A is C's daughter.",
                tip: "Work backward from 'myself' in pointing-to-a-photo questions."
              }
            ],
            questions: [
              {
                q: "Pointing to a man, a woman said, 'His mother is the only daughter of my mother.' How is the woman related to the man?",
                options: ["Sister", "Aunt", "Mother", "Grandmother"],
                answer: 2,
                explanation: "Only daughter of my mother = the woman herself. So she is the man's mother."
              }
            ]
          },
          {
            id: "direction-sense",
            title: "Direction Sense Test",
            concepts: [
              {
                title: "Cardinal Directions & Pythagoras",
                explanation: "North is up, South down, East right, West left. Right turn = 90° clockwise; Left turn = 90° anti-clockwise. Shortest distance uses Pythagoras theorem.",
                formula: "Displacement = √(Δx² + Δy²)",
                example: "Walk 3 km North, then 4 km East → Distance from start = √(3² + 4²) = 5 km North-East.",
                tip: "In shadow problems at sunrise (Sun in East), shadow falls West; at sunset, shadow falls East."
              }
            ],
            questions: [
              {
                q: "Ravi walks 6 km South, then turns left and walks 8 km. How far is he from the starting point?",
                options: ["10 km", "12 km", "14 km", "2 km"],
                answer: 0,
                explanation: "6² + 8² = 36 + 64 = 100 → √100 = 10 km."
              }
            ]
          },
          {
            id: "ranking-seating",
            title: "Order, Ranking & Seating Arrangement",
            concepts: [
              {
                title: "Row Position & Circular Seating",
                explanation: "If a person is L-th from left and R-th from right, total people T = L + R - 1. In circular seating facing center, 'left' is clockwise and 'right' is anti-clockwise.",
                formula: "Total = Left + Right - 1",
                example: "Rank 12th from top and 18th from bottom → Total = 12 + 18 - 1 = 29.",
                tip: "Always start seating arrangements with the person who has the most fixed connections."
              }
            ],
            questions: [
              {
                q: "In a row of students, Aman is 15th from the left and 10th from the right. How many students are in the row?",
                options: ["24", "25", "26", "23"],
                answer: 0,
                explanation: "Total = 15 + 10 - 1 = 24."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "reas-nonverbal",
    subject: "Non-Verbal & Quantitative Reasoning",
    title: "Clock, Calendar, Dice & Mirror Images",
    description: "Clock angles, calendar odd days, dice opposites, mirror/water images, and figure counting.",
    topics: [
      {
        id: "clock-calendar-dice",
        title: "Clock, Calendar & Dice",
        subtopics: [
          {
            id: "clock-calendar",
            title: "Clock & Calendar",
            concepts: [
              {
                title: "Clock Angle & Calendar Odd Days",
                explanation: "Angle between hour and minute hands at H:M is |30H - 5.5M|. In calendars, an ordinary year has 1 odd day (365 mod 7) and a leap year has 2 odd days.",
                formula: "Clock Angle = |30H - 5.5M| | Century odd days: 100→5, 200→3, 300→1, 400→0",
                example: "At 3:00, angle = |30×3 - 0| = 90°. If today is Monday, after 15 days (15 mod 7 = 1) it is Tuesday.",
                tip: "A century year (like 1900) is a leap year ONLY if divisible by 400 (2000 is leap, 1900 is not)."
              }
            ],
            questions: [
              {
                q: "What is the angle between the hour hand and minute hand at 4:20?",
                options: ["0°", "10°", "20°", "30°"],
                answer: 1,
                explanation: "|30(4) - 5.5(20)| = |120 - 110| = 10°."
              }
            ]
          },
          {
            id: "dice-mirror-figures",
            title: "Dice, Mirror Image & Counting Figures",
            concepts: [
              {
                title: "Standard Dice, Lateral Inversion & Triangle Counting",
                explanation: "In a standard dice, opposite faces sum to 7. If two dice views share one common face, rotate clockwise from that face to find opposites. In mirror images, Left ↔ Right swaps while Top/Bottom stay same.",
                formula: "Triangles in a triangle divided into n parts from apex = n(n + 1) / 2",
                example: "A triangle with 3 vertical lines from top vertex creating 4 parts has 4×5/2 = 10 triangles.",
                tip: "Water image flips Top ↔ Bottom; Mirror image flips Left ↔ Right."
              }
            ],
            questions: [
              {
                q: "In a standard dice, which number is opposite to 3?",
                options: ["1", "2", "4", "5"],
                answer: 2,
                explanation: "In a standard dice, opposite faces sum to 7, so 7 - 3 = 4."
              }
            ]
          }
        ]
      }
    ]
  }
];
