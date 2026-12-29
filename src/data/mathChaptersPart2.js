export const mathChaptersPart2 = [
  {
    id: "math-time-work",
    subject: "Arithmetic & Commercial Math",
    title: "Time and Work",
    description: "Efficiency, one-day work, combined & alternate work, men-days, wages, and pipes & cisterns.",
    topics: [
      {
        id: "tw-core",
        title: "Work Efficiency & Scheduling",
        subtopics: [
          {
            id: "work-efficiency",
            title: "Work Efficiency",
            concepts: [
              {
                title: "Efficiency vs Time Inverse Relation",
                explanation: "Efficiency is the amount of work done per unit time. If A is twice as efficient as B (efficiency ratio 2:1), A takes half the time B takes (time ratio 1:2).",
                formula: "Work = Efficiency × Time | Efficiency ∝ 1 / Time",
                example: "A is 50% more efficient than B. Ratio of efficiency A:B = 3:2 → Time ratio = 2:3.",
                tip: "Using LCM of days as Total Work avoids fractions completely."
              }
            ],
            questions: [
              {
                q: "A is twice as good a workman as B and finishes a job in 12 days less than B. In how many days can B finish it alone?",
                options: ["12 days", "18 days", "24 days", "36 days"],
                answer: 2,
                explanation: "Efficiency A:B = 2:1 → Time A:B = 1:2. Difference = 1 unit = 12 days → B takes 2 × 12 = 24 days."
              }
            ]
          },
          {
            id: "one-day-work",
            title: "One-Day Work",
            concepts: [
              {
                title: "Unit Rate Method",
                explanation: "If a person completes a full job in n days, their one-day work is 1/n of the total work.",
                formula: "One-day work = 1 / Total days",
                example: "If A finishes a work in 15 days, in 4 days A completes 4/15 of the work; remaining = 11/15.",
                tip: "Total work = 1 (in fraction method) or LCM of days (in unit method)."
              }
            ],
            questions: [
              {
                q: "A can complete a work in 20 days. What fraction of the work does he finish in 5 days?",
                options: ["1/5", "1/4", "1/3", "3/4"],
                answer: 1,
                explanation: "5 × (1/20) = 5/20 = 1/4 of the work."
              }
            ]
          },
          {
            id: "combined-work",
            title: "Combined Work",
            concepts: [
              {
                title: "Adding Individual Rates",
                explanation: "When A and B work together, their one-day work rates add up.",
                formula: "Together days = (x × y) / (x + y) | Rate = 1/x + 1/y",
                example: "A takes 10 days, B takes 15 days. Together = (10 × 15) / (10 + 15) = 150 / 25 = 6 days.",
                tip: "For 3 workers, take LCM of days as Total Work and divide by sum of efficiencies."
              }
            ],
            questions: [
              {
                q: "A can do a job in 12 days and B in 18 days. How many days will they take working together?",
                options: ["6 days", "7.2 days", "8 days", "9 days"],
                answer: 1,
                explanation: "(12 × 18) / (12 + 18) = 216 / 30 = 7.2 days."
              }
            ]
          },
          {
            id: "alternate-day-work",
            title: "Alternate-Day Work",
            concepts: [
              {
                title: "2-Day Cycle Method",
                explanation: "When A and B work on alternate days starting with A, compute the work done in one 2-day cycle, repeat full cycles up to just below Total Work, then assign the remaining work day-by-day.",
                formula: "2-day cycle work = Eff(A) + Eff(B)",
                example: "A=10d, B=15d → LCM=30 (Eff: A=3, B=2). 2-day cycle = 5 units. 6 cycles = 12 days = 30 units.",
                tip: "Always track WHO starts on Day 1, as it changes the final fractional day!"
              }
            ],
            questions: [
              {
                q: "A can do a work in 6 days and B in 12 days. If they work on alternate days starting with A, in how many days is the work finished?",
                options: ["6 days", "7 days", "8 days", "9 days"],
                answer: 2,
                explanation: "LCM=12. A=2/day, B=1/day. 2-day cycle = 3 units. 4 cycles = 8 days = 12 units."
              }
            ]
          },
          {
            id: "men-and-days",
            title: "Men and Days",
            concepts: [
              {
                title: "MDH Chain Rule",
                explanation: "Total man-hours required for a task is proportional to the work done.",
                formula: "(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂",
                example: "12 men working 6 hours/day finish in 10 days. 15 men working 8 hours/day take: (12×10×6)/(15×8) = 6 days.",
                tip: "Work W goes in the denominator; Men, Days, Hours go in the numerator."
              }
            ],
            questions: [
              {
                q: "15 men can finish a work in 16 days. How many men are needed to finish it in 12 days?",
                options: ["18", "20", "22", "24"],
                answer: 1,
                explanation: "15 × 16 = M₂ × 12 → M₂ = 240 / 12 = 20 men."
              }
            ]
          },
          {
            id: "work-and-wages",
            title: "Work and Wages",
            concepts: [
              {
                title: "Wages Proportional to Work Done",
                explanation: "Total wages are always shared in the ratio of actual work done by each worker (if they work for the same time, it equals their efficiency ratio).",
                formula: "Wage Ratio = Work Done Ratio = (Eff₁ × Days₁) : (Eff₂ × Days₂)",
                example: "A finishes in 10 days, B in 15 days; together they earn ₹1,500. Eff ratio = 3:2 → A gets ₹900, B gets ₹600.",
                tip: "Never divide wages in the ratio of days taken; divide in the ratio of work done!"
              }
            ],
            questions: [
              {
                q: "A and B can do a job in 8 and 12 days respectively. Together they earn ₹1,000. What is A's share?",
                options: ["₹400", "₹500", "₹600", "₹700"],
                answer: 2,
                explanation: "Efficiency ratio A:B = 1/8 : 1/12 = 3 : 2. A's share = 1000 × 3/5 = ₹600."
              }
            ]
          },
          {
            id: "pipes-and-cisterns",
            title: "Pipes and Cisterns",
            concepts: [
              {
                title: "Inlet (+) and Outlet (-) Pipes",
                explanation: "Inlet pipes have positive efficiency (filling), while outlet/leak pipes have negative efficiency (emptying).",
                formula: "Net 1-hour fill = Σ(1 / Inlet) - Σ(1 / Outlet)",
                example: "Pipe A fills in 10h, Pipe B empties in 15h. Net = 1/10 - 1/15 = 1/30 → fills in 30 hours.",
                tip: "If net rate is negative, the full tank will be emptied instead of filled."
              }
            ],
            questions: [
              {
                q: "Pipe A fills a tank in 12 hours and Pipe B empties it in 24 hours. If both are opened together, how long to fill the tank?",
                options: ["18 hours", "20 hours", "24 hours", "36 hours"],
                answer: 2,
                explanation: "Net rate = 1/12 - 1/24 = 1/24 per hour → 24 hours."
              }
            ]
          },
          {
            id: "time-based-word-problems",
            title: "Time-Based Word Problems",
            concepts: [
              {
                title: "Leaving Early or Joining Mid-Way",
                explanation: "Use the Total Work (LCM) method: calculate units completed during the phase when everyone worked, then divide remaining units by the remaining worker's efficiency.",
                formula: "Remaining Work = Total Work - Work Completed",
                example: "A(10d) & B(15d) start together; A leaves after 2 days. LCM=30 (A=3, B=2). In 2 days: 2×5=10 units. Remaining 20 units by B: 20/2 = 10 more days.",
                tip: "If someone leaves k days BEFORE completion, add their k days of work to Total Work and divide by combined efficiency."
              }
            ],
            questions: [
              {
                q: "A(12d) and B(18d) work together for 4 days, then A leaves. How many more days will B take to finish?",
                options: ["6 days", "8 days", "10 days", "12 days"],
                answer: 1,
                explanation: "LCM=36 (A=3, B=2). In 4 days: 4×5=20 units. Remaining = 16 units. B takes 16/2 = 8 more days."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-tsd",
    subject: "Arithmetic & Commercial Math",
    title: "Time, Speed and Distance",
    description: "Speed-distance-time, unit conversion, average & relative speed, trains, boats, and races.",
    topics: [
      {
        id: "tsd-basics",
        title: "Speed, Distance, Time & Conversions",
        subtopics: [
          {
            id: "speed",
            title: "Speed",
            concepts: [
              {
                title: "Rate of Motion",
                explanation: "Speed is the distance covered per unit time. For a constant distance, speed is inversely proportional to time.",
                formula: "Speed = Distance / Time",
                example: "A car travels 240 km in 4 hours → Speed = 240 / 4 = 60 km/h.",
                tip: "If speed ratio is a:b, time ratio for same distance is b:a."
              }
            ],
            questions: [
              {
                q: "A bus covers 315 km in 5 hours. What is its speed?",
                options: ["60 km/h", "63 km/h", "65 km/h", "70 km/h"],
                answer: 1,
                explanation: "Speed = 315 / 5 = 63 km/h."
              }
            ]
          },
          {
            id: "distance",
            title: "Distance",
            concepts: [
              {
                title: "Product of Speed and Time",
                explanation: "Distance equals speed multiplied by time. When two journeys have different speeds for the same time, distance is directly proportional to speed.",
                formula: "Distance = Speed × Time | S₁T₁ = S₂T₂ (for equal distance)",
                example: "At 45 km/h for 3 hours 20 mins (= 10/3 h), Distance = 45 × 10/3 = 150 km.",
                tip: "Always convert minutes to hours before multiplying by km/h."
              }
            ],
            questions: [
              {
                q: "How far does a cyclist travel in 2 hours 30 minutes at 16 km/h?",
                options: ["32 km", "36 km", "40 km", "44 km"],
                answer: 2,
                explanation: "2.5 hours × 16 km/h = 40 km."
              }
            ]
          },
          {
            id: "time-tsd",
            title: "Time",
            concepts: [
              {
                title: "Distance Divided by Speed",
                explanation: "Time taken is Distance / Speed. Useful when comparing late vs early arrival times.",
                formula: "Time = Distance / Speed | D = (S₁ × S₂ / |S₁ - S₂|) × ΔT",
                example: "Walking at 4 km/h instead of 5 km/h makes you 15 mins (1/4 h) late: D = (4×5/1) × 1/4 = 5 km.",
                tip: "The difference-in-time formula D = (S₁S₂ / |S₁-S₂|) × ΔT saves huge time in RRB exams!"
              }
            ],
            questions: [
              {
                q: "How long will a train take to cover 420 km at a speed of 70 km/h?",
                options: ["5 hours", "6 hours", "7 hours", "8 hours"],
                answer: 1,
                explanation: "Time = 420 / 70 = 6 hours."
              }
            ]
          },
          {
            id: "unit-conversion",
            title: "Unit Conversion",
            concepts: [
              {
                title: "km/h ↔ m/s Conversion",
                explanation: "1 km = 1000 m and 1 hour = 3600 s, so 1 km/h = 1000/3600 = 5/18 m/s.",
                formula: "km/h × (5/18) = m/s | m/s × (18/5) = km/h",
                example: "72 km/h = 72 × 5/18 = 20 m/s. 25 m/s = 25 × 18/5 = 90 km/h.",
                tip: "Remember: 18 km/h = 5 m/s, 36 = 10, 54 = 15, 72 = 20, 90 = 25."
              }
            ],
            questions: [
              {
                q: "Convert 108 km/h into m/s.",
                options: ["20 m/s", "25 m/s", "30 m/s", "35 m/s"],
                answer: 2,
                explanation: "108 × (5/18) = 6 × 5 = 30 m/s."
              }
            ]
          },
          {
            id: "average-speed",
            title: "Average Speed",
            concepts: [
              {
                title: "Total Distance / Total Time & Harmonic Mean",
                explanation: "Average speed is ALWAYS Total Distance / Total Time. Only when two EQUAL distances are covered at speeds x and y does it equal the harmonic mean.",
                formula: "Avg Speed = Total Distance / Total Time | Equal distances: 2xy / (x + y)",
                example: "Go at 40 km/h and return same route at 60 km/h: (2 × 40 × 60) / (40 + 60) = 48 km/h.",
                tip: "Never use (x + y)/2 for equal-distance round trips!"
              }
            ],
            questions: [
              {
                q: "A car travels from A to B at 30 km/h and returns from B to A at 60 km/h. Find the average speed.",
                options: ["40 km/h", "45 km/h", "48 km/h", "50 km/h"],
                answer: 0,
                explanation: "2xy / (x+y) = (2 × 30 × 60) / (30 + 60) = 3600 / 90 = 40 km/h."
              }
            ]
          }
        ]
      },
      {
        id: "tsd-applications",
        title: "Relative Speed, Trains, Boats & Races",
        subtopics: [
          {
            id: "relative-speed",
            title: "Relative Speed",
            concepts: [
              {
                title: "Opposite vs Same Direction",
                explanation: "When two objects move in opposite directions, their relative speed is the sum (S₁ + S₂). When moving in the same direction, it is the difference (|S₁ - S₂|).",
                formula: "Opposite: S_rel = S₁ + S₂ | Same direction: S_rel = |S₁ - S₂|",
                example: "Two cars 200 km apart move toward each other at 40 and 60 km/h. Meeting time = 200 / (40+60) = 2 hours.",
                tip: "Opposite = Add speeds; Same = Subtract speeds."
              }
            ],
            questions: [
              {
                q: "Two bikes start from the same point in the same direction at 50 km/h and 65 km/h. How far apart are they after 3 hours?",
                options: ["30 km", "45 km", "60 km", "15 km"],
                answer: 1,
                explanation: "Relative speed = 65 - 50 = 15 km/h. Distance = 15 × 3 = 45 km."
              }
            ]
          },
          {
            id: "trains",
            title: "Trains",
            concepts: [
              {
                title: "Crossing Poles, Platforms & Other Trains",
                explanation: "A train crossing a pole/man covers its own length (L). Crossing a platform/bridge of length P covers (L + P). Two trains crossing cover (L₁ + L₂) at relative speed.",
                formula: "Pole: t = L / S | Platform: t = (L + P) / S | Two trains: t = (L₁ + L₂) / S_rel",
                example: "A 150 m train at 54 km/h (= 15 m/s) crosses a 300 m platform in (150 + 300) / 15 = 30 seconds.",
                tip: "Always convert train speed to m/s when lengths are in meters."
              }
            ],
            questions: [
              {
                q: "A 200 m long train running at 72 km/h crosses a pole in how many seconds?",
                options: ["8 s", "10 s", "12 s", "15 s"],
                answer: 1,
                explanation: "72 km/h = 20 m/s. Time = 200 / 20 = 10 seconds."
              }
            ]
          },
          {
            id: "boats-and-streams",
            title: "Boats and Streams",
            concepts: [
              {
                title: "Upstream & Downstream Speeds",
                explanation: "Let boat speed in still water = u and stream speed = v. Downstream (with stream) speed D = u + v; Upstream (against stream) speed U = u - v.",
                formula: "D = u + v | U = u - v | u = (D + U) / 2 | v = (D - U) / 2",
                example: "Downstream = 14 km/h, Upstream = 8 km/h → Boat u = (14+8)/2 = 11 km/h, Stream v = (14-8)/2 = 3 km/h.",
                tip: "Note that upstream is against the stream, so speed decreases (u - v)."
              }
            ],
            questions: [
              {
                q: "A boat goes 18 km/h downstream and 10 km/h upstream. Find the speed of the stream.",
                options: ["2 km/h", "4 km/h", "6 km/h", "8 km/h"],
                answer: 1,
                explanation: "Stream speed v = (D - U) / 2 = (18 - 10) / 2 = 4 km/h."
              }
            ]
          },
          {
            id: "race-problems",
            title: "Race Problems",
            concepts: [
              {
                title: "Head Starts & Beating by Distance/Time",
                explanation: "'A beats B by x meters' in a D-meter race means when A finishes D meters, B has covered (D - x) meters in the same time, giving Speed(A) : Speed(B) = D : (D - x).",
                formula: "S_A / S_B = D / (D - x)",
                example: "In a 100 m race, A beats B by 20 m → Speed ratio A:B = 100:80 = 5:4.",
                tip: "If A beats B by t seconds, B covers the remaining distance x in t seconds, so Speed(B) = x / t."
              }
            ],
            questions: [
              {
                q: "In a 100 m race, A beats B by 10 m and B beats C by 10 m. By how many meters does A beat C?",
                options: ["18 m", "19 m", "20 m", "21 m"],
                answer: 1,
                explanation: "When A=100, B=90. When B=100, C=90, so when B=90, C = 90×(90/100) = 81. Thus A beats C by 100 - 81 = 19 m."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-average",
    subject: "Arithmetic & Commercial Math",
    title: "Average",
    description: "Arithmetic mean, weighted & combined averages, age, missing values, and average speed.",
    topics: [
      {
        id: "avg-all",
        title: "Average Concepts & Applications",
        subtopics: [
          {
            id: "basic-average",
            title: "Basic Average",
            concepts: [
              {
                title: "Arithmetic Mean & Consecutive Numbers",
                explanation: "Average is the sum of observations divided by their count. For any arithmetic progression (consecutive numbers, multiples), the average equals the middle term = (First + Last) / 2.",
                formula: "Average = Sum / Count | AP Average = (First + Last) / 2",
                example: "Average of 5 consecutive odd numbers is 27 → the numbers are 23, 25, 27, 29, 31.",
                tip: "If every observation increases by k, the average also increases by k."
              }
            ],
            questions: [
              {
                q: "The average of 5 consecutive even numbers is 34. Find the largest number.",
                options: ["36", "38", "40", "42"],
                answer: 1,
                explanation: "The middle (3rd) number is 34, so the numbers are 30, 32, 34, 36, 38. Largest = 38."
              }
            ]
          },
          {
            id: "weighted-average",
            title: "Weighted Average",
            concepts: [
              {
                title: "Unequal Group Sizes",
                explanation: "When groups have different frequencies/weights w₁, w₂, ..., the weighted average weights each value by its size.",
                formula: "Weighted Avg = (w₁x₁ + w₂x₂ + ...) / (w₁ + w₂ + ...)",
                example: "20 boys avg 70 marks, 30 girls avg 80 marks → (20×70 + 30×80) / 50 = 3800/50 = 76.",
                tip: "Use the deviation method around a base value (e.g., 70) to calculate even faster!"
              }
            ],
            questions: [
              {
                q: "A batsman scores 40, 50, and 60 in 3 matches, and 80 in the 4th match. What is his overall average?",
                options: ["55", "57.5", "60", "62.5"],
                answer: 1,
                explanation: "(40 + 50 + 60 + 80) / 4 = 230 / 4 = 57.5."
              }
            ]
          },
          {
            id: "combined-average",
            title: "Combined Average",
            concepts: [
              {
                title: "Merging Two Groups",
                explanation: "To combine two groups of sizes n₁, n₂ with averages A₁, A₂, compute total sum divided by total count.",
                formula: "A_combined = (n₁A₁ + n₂A₂) / (n₁ + n₂)",
                example: "Class A (30 students, avg 60) + Class B (20 students, avg 75) → (1800 + 1500)/50 = 66.",
                tip: "The combined average always lies between A₁ and A₂, closer to the larger group."
              }
            ],
            questions: [
              {
                q: "The average of 10 numbers is 20 and the average of another 15 numbers is 30. Find the combined average of all 25 numbers.",
                options: ["24", "25", "26", "28"],
                answer: 2,
                explanation: "(10×20 + 15×30) / 25 = (200 + 450) / 25 = 650 / 25 = 26."
              }
            ]
          },
          {
            id: "average-age",
            title: "Average Age",
            concepts: [
              {
                title: "Age Shift & Member Replacement",
                explanation: "After t years, the average age of a group increases by t. When a person leaves and a new person joins, the change in total age equals n × (change in average).",
                formula: "New Member = Old Member ± (n × ΔAvg)",
                example: "Avg age of 8 men increases by 2 years when a 24-year-old is replaced → New man = 24 + 8×2 = 40 years.",
                tip: "Replacement keeps count n unchanged, making ΔSum = n × ΔAvg super fast."
              }
            ],
            questions: [
              {
                q: "The average age of 5 members of a family is 24 years. After 4 years, what will be their average age?",
                options: ["26 years", "28 years", "29 years", "30 years"],
                answer: 1,
                explanation: "Every member ages by 4 years, so the average increases by 4: 24 + 4 = 28 years."
              }
            ]
          },
          {
            id: "missing-number",
            title: "Missing Number",
            concepts: [
              {
                title: "Using Total Sum = Average × Count",
                explanation: "Find the missing or excluded number by subtracting the sum of known items from the total sum.",
                formula: "Missing Value = (n × Avg_all) - ((n - 1) × Avg_rest)",
                example: "Avg of 6 numbers is 25 (Sum=150). Excluding one, avg of 5 is 22 (Sum=110). Excluded = 150 - 110 = 40.",
                tip: "For overlapping middle number: Middle = Sum(first k) + Sum(last m) - Sum(all)."
              }
            ],
            questions: [
              {
                q: "The average of 7 numbers is 30. If one number is removed, the average becomes 28. Find the removed number.",
                options: ["38", "40", "42", "44"],
                answer: 2,
                explanation: "7×30 - 6×28 = 210 - 168 = 42."
              }
            ]
          },
          {
            id: "average-speed-problems",
            title: "Average Speed Problems",
            concepts: [
              {
                title: "Weighted Time vs Equal Distance",
                explanation: "Average speed is Total Distance / Total Time. For three equal distances at speeds a, b, c, use 3abc / (ab + bc + ca).",
                formula: "3 equal distances: 3abc / (ab + bc + ca)",
                example: "Three equal stretches at 10, 20, 30 km/h: (3×10×20×30) / (200+600+300) = 18000/1100 = 16.36 km/h.",
                tip: "Check whether EQUAL DISTANCES or EQUAL TIMES are given; for equal times, average speed IS simply (a+b)/2."
              }
            ],
            questions: [
              {
                q: "A man drives for 2 hours at 40 km/h and then 2 hours at 60 km/h. What is his average speed?",
                options: ["48 km/h", "50 km/h", "52 km/h", "45 km/h"],
                answer: 1,
                explanation: "Total distance = 80 + 120 = 200 km; Total time = 4 hours → Avg speed = 200/4 = 50 km/h."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-algebra",
    subject: "Algebra, Geometry & Trigonometry",
    title: "Algebra",
    description: "Expressions, variables, linear equations, identities, factorization, and word problems.",
    topics: [
      {
        id: "alg-basics",
        title: "Expressions, Equations & Identities",
        subtopics: [
          {
            id: "algebraic-expressions",
            title: "Algebraic Expressions",
            concepts: [
              {
                title: "Terms, Coefficients & Degree",
                explanation: "An algebraic expression combines variables and constants with arithmetic operations (e.g., 3x² - 5x + 7). Like terms have the exact same variable powers and can be combined.",
                formula: "Polynomial degree = highest exponent of the variable",
                example: "In 4x³ - 2x + 9, degree = 3, coefficient of x³ is 4, constant term is 9.",
                tip: "Only like terms (e.g., 3x² and 5x²) can be added or subtracted."
              }
            ],
            questions: [
              {
                q: "Simplify: (5x + 3y) - (2x - 4y)",
                options: ["3x - y", "3x + 7y", "7x + 7y", "3x - 7y"],
                answer: 1,
                explanation: "5x - 2x = 3x; 3y - (-4y) = 7y → 3x + 7y."
              }
            ]
          },
          {
            id: "variables-and-constants",
            title: "Variables and Constants",
            concepts: [
              {
                title: "Unknowns vs Fixed Values",
                explanation: "A variable (x, y, z) represents an unknown or changing numerical value, whereas a constant has a fixed value (5, -3, π).",
                formula: "Equation: Expression₁ = Expression₂",
                example: "In y = 3x + 5, x and y are variables; 3 is a coefficient; 5 is a constant.",
                tip: "To solve for n independent variables, you need n independent equations."
              }
            ],
            questions: [
              {
                q: "If x = 3 and y = -2, find the value of 2x² + 3y.",
                options: ["10", "12", "18", "24"],
                answer: 1,
                explanation: "2(3²) + 3(-2) = 2(9) - 6 = 18 - 6 = 12."
              }
            ]
          },
          {
            id: "linear-equations",
            title: "Linear Equations",
            concepts: [
              {
                title: "One & Two Variable Linear Equations",
                explanation: "A linear equation has variable degree 1 (ax + b = 0). Two-variable systems a₁x + b₁y = c₁ and a₂x + b₂y = c₂ are solved by substitution or elimination.",
                formula: "Unique solution if a₁/a₂ ≠ b₁/b₂ | Parallel (no solution) if a₁/a₂ = b₁/b₂ ≠ c₁/c₂",
                example: "Solve x + y = 10 and x - y = 4: Add both → 2x = 14 → x = 7, y = 3.",
                tip: "For x + y = S and x - y = D, x = (S+D)/2 and y = (S-D)/2."
              }
            ],
            questions: [
              {
                q: "Solve for x: 5x - 7 = 2x + 8",
                options: ["3", "4", "5", "6"],
                answer: 2,
                explanation: "5x - 2x = 8 + 7 → 3x = 15 → x = 5."
              }
            ]
          },
          {
            id: "basic-algebraic-identities",
            title: "Basic Algebraic Identities",
            concepts: [
              {
                title: "Essential Identities & x + 1/x Shortcuts",
                explanation: "Algebraic identities hold for all values of variables and are heavily tested in RRB Group D.",
                formula: "(a±b)² = a² ± 2ab + b² | a² - b² = (a+b)(a-b) | If x + 1/x = k, then x² + 1/x² = k² - 2 and x³ + 1/x³ = k³ - 3k",
                example: "If x + 1/x = 5, then x² + 1/x² = 5² - 2 = 23.",
                tip: "Memorize x + 1/x = k → x² + 1/x² = k² - 2 and x³ + 1/x³ = k³ - 3k!"
              }
            ],
            questions: [
              {
                q: "If x + 1/x = 4, find the value of x² + 1/x².",
                options: ["12", "14", "16", "18"],
                answer: 1,
                explanation: "x² + 1/x² = k² - 2 = 4² - 2 = 14."
              }
            ]
          },
          {
            id: "factorization",
            title: "Factorization",
            concepts: [
              {
                title: "Common Factor, Splitting Middle Term & Identities",
                explanation: "Factorization expresses a polynomial as a product of simpler polynomials. For x² + bx + c, find two numbers whose sum is b and product is c.",
                formula: "x² + (p+q)x + pq = (x + p)(x + q) | a³ ± b³ = (a ± b)(a² ∓ ab + b²)",
                example: "Factorize x² + 7x + 12: 3 + 4 = 7 and 3 × 4 = 12 → (x + 3)(x + 4).",
                tip: "Always check for a common factor first before splitting the middle term."
              }
            ],
            questions: [
              {
                q: "Factorize: x² - 5x + 6",
                options: ["(x - 2)(x - 3)", "(x + 2)(x + 3)", "(x - 1)(x - 6)", "(x + 1)(x - 6)"],
                answer: 0,
                explanation: "(-2) + (-3) = -5 and (-2)×(-3) = +6 → (x - 2)(x - 3)."
              }
            ]
          },
          {
            id: "algebraic-simplification",
            title: "Simplification",
            concepts: [
              {
                title: "Canceling Common Polynomial Factors",
                explanation: "Rational algebraic expressions are simplified by factoring numerator and denominator and canceling common factors.",
                formula: "(a³ - b³) / (a² + ab + b²) = a - b",
                example: "(x² - 9) / (x + 3) = (x - 3)(x + 3) / (x + 3) = x - 3 (for x ≠ -3).",
                tip: "Look for a² - b² and a³ ± b³ structures in numeric-looking fractions."
              }
            ],
            questions: [
              {
                q: "Simplify: (x² - 16) / (x - 4) for x ≠ 4.",
                options: ["x - 4", "x + 4", "x + 8", "x - 8"],
                answer: 1,
                explanation: "(x² - 16) = (x - 4)(x + 4). Dividing by (x - 4) gives x + 4."
              }
            ]
          },
          {
            id: "algebraic-word-problems",
            title: "Algebraic Word Problems",
            concepts: [
              {
                title: "Translating Sentences into Equations",
                explanation: "Assign a variable to the unknown, translate 'is/equals' to '=', 'more than' to '+', 'times' to '×', and solve.",
                formula: "Two-digit number with tens digit t and units digit u = 10t + u",
                example: "Sum of two numbers is 45 and difference is 9 → x + y = 45, x - y = 9 → x = 27, y = 18.",
                tip: "In digit-reversal problems, (10t + u) - (10u + t) = 9(t - u), always divisible by 9!"
              }
            ],
            questions: [
              {
                q: "Three times a number added to 7 gives 28. Find the number.",
                options: ["5", "6", "7", "8"],
                answer: 2,
                explanation: "3x + 7 = 28 → 3x = 21 → x = 7."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-geometry",
    subject: "Algebra, Geometry & Trigonometry",
    title: "Geometry",
    description: "Lines, angles, triangles, congruence/similarity, quadrilaterals, polygons, and circles.",
    topics: [
      {
        id: "geo-lines-triangles",
        title: "Lines, Angles & Triangles",
        subtopics: [
          {
            id: "lines-and-angles",
            title: "Lines and Angles",
            concepts: [
              {
                title: "Parallel Lines & Transversal Properties",
                explanation: "When a transversal cuts two parallel lines: corresponding angles are equal, alternate interior angles are equal, and co-interior (allied) angles sum to 180°.",
                formula: "Linear pair = 180° | Vertically opposite angles are equal",
                example: "If two parallel lines are cut by a transversal and one interior angle is 65°, its co-interior angle = 180° - 65° = 115°.",
                tip: "Vertically opposite angles are ALWAYS equal for any two intersecting lines."
              }
            ],
            questions: [
              {
                q: "Two angles form a linear pair. If one angle is 115°, what is the other angle?",
                options: ["55°", "65°", "75°", "85°"],
                answer: 1,
                explanation: "Linear pair angles sum to 180°. Other angle = 180° - 115° = 65°."
              }
            ]
          },
          {
            id: "types-of-angles",
            title: "Types of Angles",
            concepts: [
              {
                title: "Acute, Right, Obtuse, Straight, Reflex & Complementary/Supplementary",
                explanation: "Acute (<90°), Right (90°), Obtuse (90°–180°), Straight (180°), Reflex (180°–360°). Complementary angles sum to 90°; Supplementary angles sum to 180°.",
                formula: "Complement of θ = 90° - θ | Supplement of θ = 180° - θ",
                example: "Complement of 35° is 55°; Supplement of 35° is 145°.",
                tip: "Memory aid: C comes before S → 90° comes before 180°."
              }
            ],
            questions: [
              {
                q: "Find the angle which is equal to its complement.",
                options: ["30°", "45°", "60°", "90°"],
                answer: 1,
                explanation: "x + x = 90° → 2x = 90° → x = 45°."
              }
            ]
          },
          {
            id: "triangles",
            title: "Triangles",
            concepts: [
              {
                title: "Angle Sum, Exterior Angle & Inequality Properties",
                explanation: "The sum of interior angles of a triangle is 180°. An exterior angle equals the sum of the two opposite interior angles. Sum of any two sides > third side.",
                formula: "∠A + ∠B + ∠C = 180° | Exterior ∠ = ∠A + ∠B | |a - b| < c < a + b",
                example: "If angles are in ratio 2:3:4, 9x = 180° → x = 20° → angles are 40°, 60°, 80°.",
                tip: "The largest angle is always opposite the longest side."
              }
            ],
            questions: [
              {
                q: "In a triangle, two angles are 48° and 62°. Find the third angle.",
                options: ["60°", "70°", "80°", "75°"],
                answer: 1,
                explanation: "180° - (48° + 62°) = 180° - 110° = 70°."
              }
            ]
          },
          {
            id: "types-of-triangles",
            title: "Types of Triangles",
            concepts: [
              {
                title: "By Sides & By Angles",
                explanation: "By sides: Equilateral (all 3 sides equal, each angle 60°), Isosceles (2 sides equal, base angles equal), Scalene (all sides unequal). By angles: Acute, Right (a² + b² = c²), Obtuse.",
                formula: "Pythagorean triplets: (3,4,5), (5,12,13), (8,15,17), (7,24,25)",
                example: "In an isosceles triangle with vertex angle 80°, each base angle = (180° - 80°)/2 = 50°.",
                tip: "Memorizing the 4 basic Pythagorean triplets solves right-triangle questions in 5 seconds."
              }
            ],
            questions: [
              {
                q: "Which of the following side lengths form a right-angled triangle?",
                options: ["4, 5, 6", "5, 12, 13", "6, 8, 12", "7, 10, 12"],
                answer: 1,
                explanation: "5² + 12² = 25 + 144 = 169 = 13², so (5, 12, 13) is a right triangle."
              }
            ]
          },
          {
            id: "congruence-and-similarity",
            title: "Congruence and Similarity",
            concepts: [
              {
                title: "SSS, SAS, ASA, RHS vs AA, SAS, SSS Similarity",
                explanation: "Congruent triangles have identical shape and size. Similar triangles have identical shape (equal angles) and proportional sides.",
                formula: "If ΔABC ~ ΔPQR: Area(ΔABC)/Area(ΔPQR) = (AB/PQ)²",
                example: "If two similar triangles have side ratio 2:3, their area ratio is 2²:3² = 4:9.",
                tip: "Perimeter ratio = Side ratio; Area ratio = (Side ratio)²."
              }
            ],
            questions: [
              {
                q: "Two similar triangles have corresponding sides in the ratio 3 : 5. What is the ratio of their areas?",
                options: ["3 : 5", "6 : 10", "9 : 25", "27 : 125"],
                answer: 2,
                explanation: "Ratio of areas of similar triangles = square of ratio of sides = 3² : 5² = 9 : 25."
              }
            ]
          }
        ]
      },
      {
        id: "geo-polygons-circles",
        title: "Quadrilaterals, Polygons & Circles",
        subtopics: [
          {
            id: "quadrilaterals",
            title: "Quadrilaterals",
            concepts: [
              {
                title: "Square, Rectangle, Rhombus, Parallelogram & Trapezium",
                explanation: "Sum of interior angles of any quadrilateral is 360°. In a parallelogram, opposite sides and angles are equal and diagonals bisect each other. In a rhombus, diagonals bisect at 90°.",
                formula: "Sum of angles = 360° | Rhombus: 4a² = d₁² + d₂²",
                example: "If three angles of a quadrilateral are 80°, 95°, 105°, fourth = 360° - 280° = 80°.",
                tip: "Every square is a rhombus and a rectangle, but not vice versa."
              }
            ],
            questions: [
              {
                q: "In a rhombus, the diagonals always intersect at what angle?",
                options: ["45°", "60°", "90°", "120°"],
                answer: 2,
                explanation: "Diagonals of a rhombus are perpendicular bisectors of each other (90°)."
              }
            ]
          },
          {
            id: "polygons",
            title: "Polygons",
            concepts: [
              {
                title: "Interior & Exterior Angles and Diagonals",
                explanation: "For any convex n-sided polygon, exterior angles always sum to 360°.",
                formula: "Sum of interior angles = (n - 2) × 180° | Each exterior (regular) = 360°/n | Diagonals = n(n - 3)/2",
                example: "For a regular hexagon (n=6): Each exterior = 360°/6 = 60°; Each interior = 180° - 60° = 120°.",
                tip: "Interior angle + Exterior angle = 180° at every vertex."
              }
            ],
            questions: [
              {
                q: "How many diagonals does a regular octagon (8 sides) have?",
                options: ["16", "20", "24", "28"],
                answer: 1,
                explanation: "Diagonals = n(n - 3)/2 = 8 × 5 / 2 = 20."
              }
            ]
          },
          {
            id: "circles",
            title: "Circles",
            concepts: [
              {
                title: "Chords, Arcs, Angles & Tangents",
                explanation: "Angle subtended by an arc at the center is double the angle subtended at the remaining circle. Angle in a semicircle is 90°. Radius is perpendicular to tangent at point of contact.",
                formula: "Central ∠ = 2 × Inscribed ∠ | Tangents from external point are equal in length",
                example: "If an arc subtends 110° at the center, it subtends 55° at the circumference.",
                tip: "Opposite angles of a cyclic quadrilateral sum to 180°."
              }
            ],
            questions: [
              {
                q: "What is the angle inscribed in a semicircle?",
                options: ["45°", "60°", "90°", "180°"],
                answer: 2,
                explanation: "An angle in a semicircle is always a right angle (90°)."
              }
            ]
          },
          {
            id: "properties-of-geometrical-figures",
            title: "Properties of Geometrical Figures",
            concepts: [
              {
                title: "Symmetry, Centers of Triangle & Cyclic Figures",
                explanation: "Centroid divides each median in 2:1 ratio. Incenter is equidistant from all three sides. Circumcenter is equidistant from all three vertices.",
                formula: "Right triangle circumradius R = Hypotenuse / 2 | Equilateral triangle: h = (√3/2)a",
                example: "In a right triangle with sides 6, 8, 10, circumradius R = 10/2 = 5 cm.",
                tip: "In an equilateral triangle, centroid, incenter, circumcenter, and orthocenter all coincide."
              }
            ],
            questions: [
              {
                q: "In a right-angled triangle with hypotenuse 14 cm, what is the circumradius?",
                options: ["5 cm", "7 cm", "10 cm", "14 cm"],
                answer: 1,
                explanation: "Circumradius of a right triangle = Hypotenuse / 2 = 14 / 2 = 7 cm."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-mensuration",
    subject: "Algebra, Geometry & Trigonometry",
    title: "Mensuration",
    description: "2D perimeter & area (squares, triangles, circles, quadrilaterals) and 3D surface area & volume.",
    topics: [
      {
        id: "mens-2d",
        title: "2D Mensuration (Perimeter & Area)",
        subtopics: [
          {
            id: "perimeter",
            title: "Perimeter",
            concepts: [
              {
                title: "Boundary Length of 2D Shapes",
                explanation: "Perimeter is the total length of the outer boundary of a closed 2D figure, measured in linear units (cm, m).",
                formula: "Rectangle: 2(l + b) | Square: 4a | Circle (Circumference): 2πr",
                example: "A wire of length 44 cm bent into a circle gives radius: 2 × (22/7) × r = 44 → r = 7 cm.",
                tip: "When a wire is re-bent from one shape to another, Perimeter stays constant."
              }
            ],
            questions: [
              {
                q: "Find the perimeter of a rectangle with length 14 cm and breadth 9 cm.",
                options: ["23 cm", "46 cm", "126 cm", "42 cm"],
                answer: 1,
                explanation: "Perimeter = 2(14 + 9) = 2 × 23 = 46 cm."
              }
            ]
          },
          {
            id: "area-basics",
            title: "Area",
            concepts: [
              {
                title: "2D Surface Space",
                explanation: "Area measures the region enclosed inside a 2D boundary, expressed in square units (cm², m²). 1 hectare = 10,000 m².",
                formula: "1 m² = 10,000 cm² | 1 hectare = 10,000 m²",
                example: "Number of tiles = Area of floor / Area of 1 tile.",
                tip: "Always convert all dimensions to the same unit before multiplying."
              }
            ],
            questions: [
              {
                q: "How many 20 cm × 20 cm tiles are needed to pave a 4 m × 3 m floor?",
                options: ["200", "250", "300", "350"],
                answer: 2,
                explanation: "Floor = 400 × 300 = 120,000 cm². Tile = 400 cm². Tiles = 120,000 / 400 = 300."
              }
            ]
          },
          {
            id: "square-and-rectangle",
            title: "Square and Rectangle",
            concepts: [
              {
                title: "Area, Diagonal & Path Formulas",
                explanation: "For a square of side a: Area = a² = d²/2, Diagonal = a√2. For a rectangle (l × b): Area = l × b, Diagonal = √(l² + b²).",
                formula: "Square Area = a² = d²/2 | Rectangle Diagonal = √(l² + b²)",
                example: "If diagonal of a square is 10 cm, Area = 10² / 2 = 50 cm².",
                tip: "Area = d²/2 lets you find a square's area directly from its diagonal without finding the side."
              }
            ],
            questions: [
              {
                q: "The diagonal of a square is 12 cm. Find its area.",
                options: ["36 cm²", "72 cm²", "144 cm²", "48 cm²"],
                answer: 1,
                explanation: "Area = d² / 2 = 144 / 2 = 72 cm²."
              }
            ]
          },
          {
            id: "mens-triangle",
            title: "Triangle",
            concepts: [
              {
                title: "Base-Height, Heron's & Equilateral Formulas",
                explanation: "Use 1/2 × base × height when height is known; Heron's formula when all 3 sides are known.",
                formula: "Area = 1/2 × b × h | Heron: √[s(s-a)(s-b)(s-c)] | Equilateral: (√3/4)a²",
                example: "Equilateral triangle of side 4 cm: Area = (√3/4) × 16 = 4√3 cm².",
                tip: "For right triangles, Area = 1/2 × (product of legs)."
              }
            ],
            questions: [
              {
                q: "Find the area of a triangle with base 16 cm and height 9 cm.",
                options: ["64 cm²", "72 cm²", "80 cm²", "144 cm²"],
                answer: 1,
                explanation: "Area = 1/2 × 16 × 9 = 72 cm²."
              }
            ]
          },
          {
            id: "mens-circle",
            title: "Circle",
            concepts: [
              {
                title: "Area, Circumference & Sector",
                explanation: "With π ≈ 22/7, radius 7 gives Circumference = 44 and Area = 154. Scaling radius by k scales circumference by k and area by k².",
                formula: "Area = πr² | Circumference = 2πr | Semicircle Perimeter = πr + 2r",
                example: "If r = 14 cm (twice 7), Area = 154 × 2² = 616 cm².",
                tip: "Remember r=7 → C=44, A=154; r=14 → C=88, A=616. Instant RRB shortcut!"
              }
            ],
            questions: [
              {
                q: "Find the area of a circle whose circumference is 44 cm (use π = 22/7).",
                options: ["154 cm²", "144 cm²", "308 cm²", "616 cm²"],
                answer: 0,
                explanation: "2 × (22/7) × r = 44 → r = 7 cm → Area = (22/7) × 7 × 7 = 154 cm²."
              }
            ]
          },
          {
            id: "parallelogram",
            title: "Parallelogram",
            concepts: [
              {
                title: "Base × Corresponding Height",
                explanation: "Area of a parallelogram equals the product of any base and the perpendicular height to that base.",
                formula: "Area = Base × Height | Perimeter = 2(a + b)",
                example: "Base = 15 cm, height = 8 cm → Area = 15 × 8 = 120 cm².",
                tip: "Use the height perpendicular to the chosen base, not the slanted side!"
              }
            ],
            questions: [
              {
                q: "A parallelogram has base 18 cm and corresponding height 7 cm. Find its area.",
                options: ["108 cm²", "126 cm²", "144 cm²", "63 cm²"],
                answer: 1,
                explanation: "Area = 18 × 7 = 126 cm²."
              }
            ]
          },
          {
            id: "trapezium",
            title: "Trapezium",
            concepts: [
              {
                title: "Parallel Sides & Height",
                explanation: "A trapezium has one pair of parallel sides (a and b) separated by perpendicular distance h.",
                formula: "Area = 1/2 × (a + b) × h",
                example: "Parallel sides 10 cm and 14 cm, height 6 cm → Area = 1/2 × 24 × 6 = 72 cm².",
                tip: "Think of it as (Average of parallel sides) × height."
              }
            ],
            questions: [
              {
                q: "Find the area of a trapezium with parallel sides 12 cm and 18 cm and height 5 cm.",
                options: ["60 cm²", "75 cm²", "90 cm²", "150 cm²"],
                answer: 1,
                explanation: "Area = 1/2 × (12 + 18) × 5 = 15 × 5 = 75 cm²."
              }
            ]
          }
        ]
      },
      {
        id: "mens-3d",
        title: "3D Mensuration (Surface Area & Volume)",
        subtopics: [
          {
            id: "cube",
            title: "Cube",
            concepts: [
              {
                title: "Volume, Surface Area & Space Diagonal",
                explanation: "A cube has 6 identical square faces of side a, 12 equal edges, and 8 vertices.",
                formula: "Volume = a³ | LSA = 4a² | TSA = 6a² | Diagonal = a√3",
                example: "Side = 5 cm → Volume = 125 cm³, TSA = 6 × 25 = 150 cm².",
                tip: "Space diagonal of a cube is a√3 (face diagonal is a√2)."
              }
            ],
            questions: [
              {
                q: "If the total surface area of a cube is 96 cm², find its volume.",
                options: ["32 cm³", "48 cm³", "64 cm³", "128 cm³"],
                answer: 2,
                explanation: "6a² = 96 → a² = 16 → a = 4 cm. Volume = 4³ = 64 cm³."
              }
            ]
          },
          {
            id: "cuboid",
            title: "Cuboid",
            concepts: [
              {
                title: "Rectangular Box Formulas",
                explanation: "A cuboid has length l, breadth b, and height h.",
                formula: "Volume = lbh | LSA (4 walls) = 2(l + b)h | TSA = 2(lb + bh + hl) | Diagonal = √(l² + b² + h²)",
                example: "Room 5m × 4m × 3m: Area of 4 walls = 2(5+4)×3 = 54 m².",
                tip: "Longest rod that can fit inside a room = space diagonal √(l² + b² + h²)."
              }
            ],
            questions: [
              {
                q: "Find the volume of a cuboid of dimensions 8 cm × 5 cm × 4 cm.",
                options: ["120 cm³", "140 cm³", "160 cm³", "180 cm³"],
                answer: 2,
                explanation: "Volume = 8 × 5 × 4 = 160 cm³."
              }
            ]
          },
          {
            id: "cylinder",
            title: "Cylinder",
            concepts: [
              {
                title: "Right Circular Cylinder",
                explanation: "A cylinder has circular base of radius r and height h.",
                formula: "Volume = πr²h | CSA = 2πrh | TSA = 2πr(r + h)",
                example: "r = 7 cm, h = 10 cm → Volume = (22/7)×49×10 = 1540 cm³.",
                tip: "CSA is simply Base Circumference × Height."
              }
            ],
            questions: [
              {
                q: "Find the curved surface area of a cylinder of radius 7 cm and height 10 cm (π = 22/7).",
                options: ["220 cm²", "440 cm²", "660 cm²", "1540 cm²"],
                answer: 1,
                explanation: "CSA = 2 × (22/7) × 7 × 10 = 440 cm²."
              }
            ]
          },
          {
            id: "cone",
            title: "Cone",
            concepts: [
              {
                title: "Slant Height, Volume & Surface Area",
                explanation: "A cone's volume is 1/3 that of a cylinder with the same base and height. Slant height l = √(r² + h²).",
                formula: "Volume = (1/3)πr²h | CSA = πrl | TSA = πr(r + l) | l² = r² + h²",
                example: "r = 3, h = 4 → l = 5. CSA = π × 3 × 5 = 15π.",
                tip: "(r, h, l) forms a right triangle, so Pythagorean triplets apply directly!"
              }
            ],
            questions: [
              {
                q: "A cone has radius 6 cm and height 8 cm. What is its slant height?",
                options: ["9 cm", "10 cm", "12 cm", "14 cm"],
                answer: 1,
                explanation: "l = √(6² + 8²) = √(36 + 64) = √100 = 10 cm."
              }
            ]
          },
          {
            id: "sphere",
            title: "Sphere",
            concepts: [
              {
                title: "Volume & Total Surface Area",
                explanation: "A sphere is completely symmetric in 3D, defined solely by its radius r.",
                formula: "Volume = (4/3)πr³ | Surface Area = 4πr²",
                example: "If radius doubles, Surface Area becomes 4× and Volume becomes 8×.",
                tip: "When a sphere is melted and recast into smaller spheres, Total Volume remains conserved."
              }
            ],
            questions: [
              {
                q: "If the radius of a sphere is 7 cm, find its surface area (π = 22/7).",
                options: ["154 cm²", "308 cm²", "616 cm²", "1232 cm²"],
                answer: 2,
                explanation: "Surface area = 4 × (22/7) × 7 × 7 = 4 × 154 = 616 cm²."
              }
            ]
          },
          {
            id: "hemisphere",
            title: "Hemisphere",
            concepts: [
              {
                title: "Half-Sphere & Flat Circular Top",
                explanation: "A solid hemisphere has a curved surface (2πr²) plus a flat circular base (πr²), making its TSA 3πr².",
                formula: "Volume = (2/3)πr³ | CSA = 2πr² | TSA = 3πr²",
                example: "For r = 7 cm, CSA = 2×154 = 308 cm²; TSA = 3×154 = 462 cm².",
                tip: "Don't confuse CSA (2πr²) with TSA (3πr²) for a solid hemisphere!"
              }
            ],
            questions: [
              {
                q: "What is the total surface area of a solid hemisphere of radius 7 cm (π = 22/7)?",
                options: ["308 cm²", "462 cm²", "616 cm²", "154 cm²"],
                answer: 1,
                explanation: "TSA = 3πr² = 3 × (22/7) × 49 = 3 × 154 = 462 cm²."
              }
            ]
          },
          {
            id: "surface-area-and-volume",
            title: "Surface Area and Volume",
            concepts: [
              {
                title: "Recasting & Combination of Solids",
                explanation: "When one 3D solid is melted and recast into another, Volume₁ = Volume₂. When solids are joined, total volume adds, while TSA only includes exposed surfaces.",
                formula: "Number of small solids = Volume(Large) / Volume(Small)",
                example: "A cube of side 6 cm melted into cubes of side 2 cm: 6³ / 2³ = 216 / 8 = 27 cubes.",
                tip: "Always cancel π before multiplying when equating volumes of spheres, cones, or cylinders!"
              }
            ],
            questions: [
              {
                q: "How many cubes of side 3 cm can be made by melting a cube of side 9 cm?",
                options: ["9", "18", "27", "81"],
                answer: 2,
                explanation: "Number of cubes = 9³ / 3³ = (9/3)³ = 3³ = 27."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-trigonometry",
    subject: "Algebra, Geometry & Trigonometry",
    title: "Trigonometry Basics",
    description: "Trigonometric ratios, sin/cos/tan, standard angle values, fundamental identities, and heights & distances.",
    topics: [
      {
        id: "trig-core",
        title: "Ratios, Standard Angles, Identities & Heights",
        subtopics: [
          {
            id: "trigonometric-ratios",
            title: "Trigonometric Ratios",
            concepts: [
              {
                title: "Six Ratios in a Right Triangle",
                explanation: "For an acute angle θ in a right triangle with Opposite (P), Adjacent (B), and Hypotenuse (H), six ratios relate side lengths.",
                formula: "sin θ = P/H | cos θ = B/H | tan θ = P/B | cosec θ = H/P | sec θ = H/B | cot θ = B/P",
                example: "In a 3-4-5 triangle with P=3, B=4, H=5: sin θ = 3/5, cos θ = 4/5, tan θ = 3/4.",
                tip: "Remember SOH-CAH-TOA or 'Pandit Badri Prasad / Har Har Bole'."
              }
            ],
            questions: [
              {
                q: "If sin θ = 5/13, find the value of cos θ (θ acute).",
                options: ["5/12", "12/13", "13/12", "8/13"],
                answer: 1,
                explanation: "P=5, H=13 → B = √(13² - 5²) = 12. So cos θ = B/H = 12/13."
              }
            ]
          },
          {
            id: "sin-cos-tan",
            title: "sin, cos and tan",
            concepts: [
              {
                title: "Reciprocal & Quotient Relations",
                explanation: "tan θ is the ratio of sin θ to cos θ. Complementary angle pairs satisfy sin(90° - θ) = cos θ and tan(90° - θ) = cot θ.",
                formula: "tan θ = sin θ / cos θ | sin θ · cosec θ = 1 | cos θ · sec θ = 1 | tan θ · cot θ = 1",
                example: "tan 25° × tan 65° = tan 25° × cot 25° = 1.",
                tip: "Whenever A + B = 90°, sin A = cos B and tan A · tan B = 1."
              }
            ],
            questions: [
              {
                q: "What is the value of tan 30° × tan 60°?",
                options: ["0", "1/2", "1", "√3"],
                answer: 2,
                explanation: "30° + 60° = 90°, so tan 30° × tan 60° = (1/√3) × √3 = 1."
              }
            ]
          },
          {
            id: "standard-angle-values",
            title: "Standard Angle Values",
            concepts: [
              {
                title: "Values at 0°, 30°, 45°, 60°, 90°",
                explanation: "Memorize sin θ = √0/2, √1/2, √2/2, √3/2, √4/2 for 0°, 30°, 45°, 60°, 90°. Reverse the order for cos θ.",
                formula: "sin 30° = 1/2, sin 45° = 1/√2, sin 60° = √3/2 | tan 30° = 1/√3, tan 45° = 1, tan 60° = √3",
                example: "sin²30° + cos²30° = (1/2)² + (√3/2)² = 1/4 + 3/4 = 1.",
                tip: "tan 90° is undefined (∞) because cos 90° = 0."
              }
            ],
            questions: [
              {
                q: "Evaluate: sin 60° cos 30° + sin 30° cos 60°",
                options: ["0", "1/2", "1", "√3/2"],
                answer: 2,
                explanation: "(√3/2)(√3/2) + (1/2)(1/2) = 3/4 + 1/4 = 1 (also equals sin(60°+30°) = sin 90° = 1)."
              }
            ]
          },
          {
            id: "basic-identities",
            title: "Basic Identities",
            concepts: [
              {
                title: "Three Pythagorean Trigonometric Identities",
                explanation: "Derived directly from P² + B² = H² by dividing by H², B², and P² respectively.",
                formula: "sin²θ + cos²θ = 1 | 1 + tan²θ = sec²θ | 1 + cot²θ = cosec²θ",
                example: "If sec θ + tan θ = 4, then sec θ - tan θ = 1/4 (since sec²θ - tan²θ = 1).",
                tip: "If sec θ + tan θ = k, then sec θ - tan θ = 1/k — a favorite RRB shortcut!"
              }
            ],
            questions: [
              {
                q: "What is the value of 5 sin²θ + 5 cos²θ?",
                options: ["1", "5", "10", "25"],
                answer: 1,
                explanation: "5(sin²θ + cos²θ) = 5(1) = 5."
              }
            ]
          },
          {
            id: "height-and-distance",
            title: "Height",
            concepts: [
              {
                title: "Angles of Elevation & Depression (Height & Distance)",
                explanation: "Angle of elevation is measured upward from the horizontal line of sight; angle of depression is measured downward. Use tan θ = Height / Base.",
                formula: "tan θ = Height / Distance | 30°-60°-90° sides: 1 : √3 : 2 | 45°-45°-90° sides: 1 : 1 : √2",
                example: "A tower casts a shadow of 20 m when sun's elevation is 45°. Height = 20 × tan 45° = 20 m.",
                tip: "At 45°, Height ALWAYS equals Base/Shadow length!"
              }
            ],
            questions: [
              {
                q: "A pole of height 10√3 m casts a shadow of 10 m. Find the angle of elevation of the sun.",
                options: ["30°", "45°", "60°", "90°"],
                answer: 2,
                explanation: "tan θ = Height / Shadow = 10√3 / 10 = √3 → θ = 60°."
              }
            ]
          }
        ]
      }
    ]
  }
];
