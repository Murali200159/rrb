export const mathChaptersPart1 = [
  {
    id: "math-number-system",
    subject: "Arithmetic & Number Systems",
    title: "Number System",
    description: "Core properties of numbers, divisibility, factors, remainders, BODMAS, and powers.",
    topics: [
      {
        id: "ns-types",
        title: "Types & Classification of Numbers",
        subtopics: [
          {
            id: "natural-numbers",
            title: "Natural Numbers",
            concepts: [
              {
                title: "Definition & Counting Property",
                explanation: "Natural numbers are positive counting numbers starting from 1 and extending infinitely: 1, 2, 3, 4, ... Denoted by N. They are closed under addition and multiplication, meaning adding or multiplying two natural numbers always yields a natural number.",
                formula: "N = {1, 2, 3, 4, ...} | Sum of first n natural numbers = n(n + 1) / 2",
                example: "Find the sum of the first 25 natural numbers: 25 × 26 / 2 = 325.",
                tip: "Zero (0) is NOT a natural number. The smallest natural number is 1."
              },
              {
                title: "Sum of Squares & Cubes of Natural Numbers",
                explanation: "RRB Group D frequently asks for the sum of squares or cubes of consecutive natural numbers starting from 1.",
                formula: "Sum of squares = n(n + 1)(2n + 1) / 6 | Sum of cubes = [n(n + 1) / 2]²",
                example: "Sum of squares 1² + 2² + ... + 5² = 5 × 6 × 11 / 6 = 55.",
                tip: "Always check whether the series starts from 1; if it starts from k, subtract the sum up to (k - 1)."
              }
            ],
            questions: [
              {
                q: "What is the sum of the first 20 natural numbers?",
                options: ["190", "200", "210", "220"],
                answer: 2,
                explanation: "Using n(n + 1)/2 = 20 × 21 / 2 = 210."
              },
              {
                q: "Which of the following is the smallest natural number?",
                options: ["0", "1", "-1", "2"],
                answer: 1,
                explanation: "Natural numbers begin from 1. Zero is a whole number, not a natural number."
              }
            ]
          },
          {
            id: "whole-numbers",
            title: "Whole Numbers",
            concepts: [
              {
                title: "Zero & Whole Number Set",
                explanation: "Whole numbers include all natural numbers together with 0: W = {0, 1, 2, 3, ...}. Every natural number is a whole number, but 0 is a whole number that is not a natural number.",
                formula: "W = {0} ∪ N | Additive identity = 0 | Multiplicative identity = 1",
                example: "Count of whole numbers between 10 and 20 (exclusive): 11 to 19 = 9 numbers.",
                tip: "Division by 0 is undefined. 0 divided by any non-zero number is 0."
              }
            ],
            questions: [
              {
                q: "How many whole numbers are there between 32 and 53?",
                options: ["20", "21", "22", "19"],
                answer: 0,
                explanation: "Numbers strictly between 32 and 53 are 33 to 52: 52 - 33 + 1 = 20."
              }
            ]
          },
          {
            id: "integers",
            title: "Integers",
            concepts: [
              {
                title: "Positive, Negative & Zero",
                explanation: "Integers (Z) consist of all positive whole numbers, negative whole numbers, and zero: {..., -3, -2, -1, 0, 1, 2, 3, ...}. Zero is neither positive nor negative.",
                formula: "(-a) × (-b) = +ab | (-a) × (+b) = -ab | |x| = x if x ≥ 0, else -x",
                example: "Evaluate (-12) × (-5) + (-8) = 60 - 8 = 52.",
                tip: "On a number line, any number to the left is smaller than a number to the right (so -10 < -2)."
              }
            ],
            questions: [
              {
                q: "What is the value of (-15) × 4 + (-10) × (-3)?",
                options: ["-90", "-30", "30", "90"],
                answer: 1,
                explanation: "(-15)×4 = -60 and (-10)×(-3) = +30. Sum = -60 + 30 = -30."
              }
            ]
          },
          {
            id: "rational-irrational-numbers",
            title: "Rational and Irrational Numbers",
            concepts: [
              {
                title: "Rational Numbers (p/q form)",
                explanation: "A rational number can be expressed as p/q where p and q are integers and q ≠ 0. Its decimal expansion is either terminating (e.g., 0.25) or non-terminating repeating (e.g., 0.333...).",
                formula: "0.abc... (repeating) = conversion using powers of 10 | e.g., 0.3̄ = 3/9 = 1/3",
                example: "Convert 0.454545... to a fraction: Let x = 0.45̄, 100x = 45.45̄ → 99x = 45 → x = 45/99 = 5/11.",
                tip: "A fraction p/q in lowest form has a terminating decimal only if q has prime factors 2 and/or 5."
              },
              {
                title: "Irrational Numbers",
                explanation: "Irrational numbers cannot be written in p/q form. Their decimal expansion is non-terminating and non-repeating. Examples: √2, √3, √5, π.",
                formula: "Sum or product of a non-zero rational and an irrational number is always irrational.",
                example: "2 + √3 is irrational; π is irrational while 22/7 is a rational approximation.",
                tip: "22/7 is rational, whereas π is irrational — a classic RRB Group D trap question!"
              }
            ],
            questions: [
              {
                q: "Which of the following is an irrational number?",
                options: ["22/7", "0.333...", "√16", "√7"],
                answer: 3,
                explanation: "22/7 and 0.333... (=1/3) are rational, √16 = 4 is rational, while √7 is non-terminating non-repeating (irrational)."
              },
              {
                q: "Express 0.666... as a fraction in simplest form.",
                options: ["3/5", "2/3", "6/10", "1/6"],
                answer: 1,
                explanation: "0.6̄ = 6/9 = 2/3."
              }
            ]
          },
          {
            id: "prime-composite-numbers",
            title: "Prime and Composite Numbers",
            concepts: [
              {
                title: "Prime, Composite & Co-Prime Numbers",
                explanation: "A prime number has exactly two distinct factors: 1 and itself (e.g., 2, 3, 5, 7, 11). A composite number has more than two factors (e.g., 4, 6, 8, 9). Two numbers are co-prime if their HCF is 1 (e.g., 8 and 15).",
                formula: "1 is neither prime nor composite | 2 is the only even prime number | Primes between 1-100 = 25",
                example: "Check if 137 is prime: √137 ≈ 11.7. Check divisibility by primes ≤ 11 (2, 3, 5, 7, 11). None divide 137, so 137 is prime.",
                tip: "Memorize prime counts: 1–50 has 15 primes; 1–100 has 25 primes."
              }
            ],
            questions: [
              {
                q: "How many prime numbers are there between 1 and 50?",
                options: ["14", "15", "16", "17"],
                answer: 1,
                explanation: "There are 15 prime numbers between 1 and 50: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47."
              },
              {
                q: "Which of the following pairs is co-prime?",
                options: ["(12, 18)", "(15, 25)", "(14, 27)", "(21, 35)"],
                answer: 2,
                explanation: "HCF(14, 27) = 1, so they are co-prime."
              }
            ]
          },
          {
            id: "even-odd-numbers",
            title: "Even and Odd Numbers",
            concepts: [
              {
                title: "Parity Rules",
                explanation: "Even numbers are divisible by 2 (form 2n: 0, 2, 4, ...). Odd numbers leave remainder 1 when divided by 2 (form 2n + 1: 1, 3, 5, ...).",
                formula: "Even ± Even = Even | Odd ± Odd = Even | Even ± Odd = Odd | Odd × Odd = Odd",
                example: "Sum of first 10 odd natural numbers = n² = 10² = 100. Sum of first 10 even natural numbers = n(n+1) = 110.",
                tip: "0 is an even integer because 0 / 2 = 0 with remainder 0."
              }
            ],
            questions: [
              {
                q: "What is the sum of the first 12 odd natural numbers?",
                options: ["120", "144", "156", "132"],
                answer: 1,
                explanation: "Sum of first n odd natural numbers = n² = 12² = 144."
              }
            ]
          }
        ]
      },
      {
        id: "ns-rules-operations",
        title: "Divisibility, Factors, Remainders & Operations",
        subtopics: [
          {
            id: "divisibility-rules",
            title: "Divisibility Rules",
            concepts: [
              {
                title: "Rules for 2, 3, 4, 5, 6, 8, 9, 10, 11",
                explanation: "Divisibility rules let you test factors quickly without full division. Key rules: 3 & 9 depend on digit sum; 4 & 8 depend on last 2 and 3 digits; 11 depends on alternating sum of digits.",
                formula: "11: |(Sum of odd-positioned digits) - (Sum of even-positioned digits)| is 0 or multiple of 11",
                example: "Is 7284 divisible by 11? Odd places: 7+8=15; Even places: 2+4=6; Difference = 9 (not divisible by 11). For 7282: |15 - 4| = 11 → divisible by 11.",
                tip: "For composite divisors like 12, 15, 72, break into co-prime factors (72 = 8 × 9) and test both."
              }
            ],
            questions: [
              {
                q: "If the number 48327*8 is divisible by 11, what is the missing digit *?",
                options: ["1", "2", "3", "5"],
                answer: 0,
                explanation: "Odd positions sum: 4+3+7+8 = 22. Even positions sum: 8+2+* = 10+*. Difference = 22 - (10+*) = 12 - *. For divisibility by 11, 12 - * = 11 → * = 1."
              }
            ]
          },
          {
            id: "factors-multiples",
            title: "Factors and Multiples",
            concepts: [
              {
                title: "Number & Sum of Factors",
                explanation: "A factor divides a number exactly. A multiple is obtained by multiplying a number by an integer. Using prime factorization N = pᵃ × qᵇ × rᶜ, you can count total factors instantly.",
                formula: "Total factors = (a + 1)(b + 1)(c + 1)",
                example: "Factors of 72 = 2³ × 3². Total factors = (3+1)(2+1) = 4 × 3 = 12.",
                tip: "For even factors of N = 2ᵃ × qᵇ, multiply a × (b + 1) instead of (a + 1)."
              }
            ],
            questions: [
              {
                q: "How many total positive factors does 120 have?",
                options: ["12", "14", "16", "18"],
                answer: 2,
                explanation: "120 = 2³ × 3¹ × 5¹. Total factors = (3+1)(1+1)(1+1) = 4 × 2 × 2 = 16."
              }
            ]
          },
          {
            id: "hcf-lcm-ns",
            title: "HCF and LCM",
            concepts: [
              {
                title: "Core Concept in Number System",
                explanation: "HCF (Highest Common Factor) is the greatest number that divides all given numbers. LCM (Least Common Multiple) is the smallest number divisible by all given numbers.",
                formula: "HCF(a, b) × LCM(a, b) = a × b (for two numbers)",
                example: "For 12 and 18: HCF = 6, LCM = 36. Check: 6 × 36 = 216 = 12 × 18.",
                tip: "HCF is always a factor of LCM."
              }
            ],
            questions: [
              {
                q: "If HCF of two numbers is 8 and their LCM is 96, and one number is 24, find the other number.",
                options: ["28", "32", "36", "40"],
                answer: 1,
                explanation: "Other number = (HCF × LCM) / 24 = (8 × 96) / 24 = 32."
              }
            ]
          },
          {
            id: "remainder-theorem-basics",
            title: "Remainder Theorem Basics",
            concepts: [
              {
                title: "Division Algorithm & Negative Remainders",
                explanation: "By the division algorithm, Dividend = Divisor × Quotient + Remainder (0 ≤ R < Divisor). Using negative remainders simplifies large power remainders.",
                formula: "(a × b) mod d = [(a mod d) × (b mod d)] mod d",
                example: "Find remainder when 17²⁰ is divided by 18: 17 ≡ -1 (mod 18), so (-1)²⁰ = +1. Remainder = 1.",
                tip: "If your final remainder is negative (e.g., -1 mod 18), add the divisor: 18 - 1 = 17."
              }
            ],
            questions: [
              {
                q: "What is the remainder when 25²⁵ is divided by 26?",
                options: ["1", "24", "25", "0"],
                answer: 2,
                explanation: "25 ≡ -1 (mod 26). (-1)²⁵ = -1 ≡ 25 (mod 26)."
              }
            ]
          },
          {
            id: "bodmas",
            title: "BODMAS",
            concepts: [
              {
                title: "Order of Mathematical Operations",
                explanation: "BODMAS dictates the exact sequence for evaluating expressions: Brackets ((), {}, []), Orders (powers/roots), Division, Multiplication, Addition, Subtraction. Division & Multiplication are evaluated left-to-right.",
                formula: "V-BODMAS: Vinculum (bar) → Brackets → Of → Division → Multiplication → Addition → Subtraction",
                example: "Evaluate 12 + 6 ÷ 3 × 2 - 4: 12 + (2 × 2) - 4 = 12 + 4 - 4 = 12.",
                tip: "'Of' has higher priority than regular multiplication or division (e.g., 12 ÷ 3 of 2 = 12 ÷ 6 = 2)."
              }
            ],
            questions: [
              {
                q: "Simplify: 24 ÷ 4 × 2 + 8 - 3",
                options: ["17", "8", "15", "19"],
                answer: 0,
                explanation: "24 ÷ 4 = 6; 6 × 2 = 12; 12 + 8 - 3 = 17."
              }
            ]
          },
          {
            id: "simplification",
            title: "Simplification",
            concepts: [
              {
                title: "Algebraic & Surd Simplification",
                explanation: "Simplification problems combine fractions, decimals, square roots, and algebraic identities like a² - b² = (a+b)(a-b) to avoid lengthy arithmetic.",
                formula: "(a + b)² + (a - b)² = 2(a² + b²) | (a + b)² - (a - b)² = 4ab",
                example: "(85² - 15²) / 70 = (85 + 15)(85 - 15) / 70 = 100 × 70 / 70 = 100.",
                tip: "Look for patterns like a² - b² or (a+b)² before multiplying large numbers."
              }
            ],
            questions: [
              {
                q: "Evaluate: (67² - 33²) / 34",
                options: ["100", "34", "67", "134"],
                answer: 0,
                explanation: "(67 + 33)(67 - 33) / 34 = 100 × 34 / 34 = 100."
              }
            ]
          },
          {
            id: "square-cube-numbers",
            title: "Square and Cube Numbers",
            concepts: [
              {
                title: "Perfect Squares, Cubes & Unit Digit Patterns",
                explanation: "A perfect square never ends in 2, 3, 7, or 8. Memorizing squares up to 30 and cubes up to 15 speeds up Group D calculations dramatically.",
                formula: "(a + b)² = a² + 2ab + b² | √(a × b) = √a × √b",
                example: "Find √2025: Ends in 5 → unit digit 5; 20 = 4 × 5 → tens digit 4 → √2025 = 45.",
                tip: "A number ending in 2, 3, 7, or 8 can NEVER be a perfect square."
              }
            ],
            questions: [
              {
                q: "Which of the following CANNOT be a perfect square?",
                options: ["1024", "2401", "3248", "4225"],
                answer: 2,
                explanation: "3248 ends in 8, and no perfect square ends in 2, 3, 7, or 8."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-decimals-fractions",
    subject: "Arithmetic & Number Systems",
    title: "Decimals and Fractions",
    description: "Types of fractions, decimal representations, conversions, and arithmetic operations.",
    topics: [
      {
        id: "df-fractions",
        title: "Fractions & Their Types",
        subtopics: [
          {
            id: "types-of-fractions",
            title: "Types of Fractions",
            concepts: [
              {
                title: "Like, Unlike, Unit & Decimal Fractions",
                explanation: "A fraction represents part of a whole (Numerator / Denominator, q ≠ 0). Like fractions share the same denominator (2/7, 5/7); unlike fractions have different denominators (2/3, 3/5); unit fractions have numerator 1 (1/4, 1/9).",
                formula: "Fraction = Numerator / Denominator",
                example: "To compare 3/4 and 5/6, cross-multiply: 3×6 = 18 vs 5×4 = 20 → 5/6 > 3/4.",
                tip: "Cross-multiplication is the fastest way to compare two fractions in RRB exams."
              }
            ],
            questions: [
              {
                q: "Which of the following is the largest fraction?",
                options: ["3/5", "7/10", "11/15", "2/3"],
                answer: 2,
                explanation: "Convert to denominator 30: 18/30, 21/30, 22/30, 20/30. Largest is 22/30 = 11/15."
              }
            ]
          },
          {
            id: "proper-improper-fractions",
            title: "Proper and Improper Fractions",
            concepts: [
              {
                title: "Comparing Numerator & Denominator",
                explanation: "In a proper fraction, Numerator < Denominator (value < 1, e.g., 3/7). In an improper fraction, Numerator ≥ Denominator (value ≥ 1, e.g., 9/4).",
                formula: "Proper: N < D (< 1) | Improper: N ≥ D (≥ 1)",
                example: "5/8 is proper; 11/8 is improper.",
                tip: "Every improper fraction can be rewritten as a mixed fraction."
              }
            ],
            questions: [
              {
                q: "Which of the following is an improper fraction?",
                options: ["4/9", "7/12", "13/8", "5/6"],
                answer: 2,
                explanation: "13/8 has numerator (13) > denominator (8), making it improper."
              }
            ]
          },
          {
            id: "mixed-fractions",
            title: "Mixed Fractions",
            concepts: [
              {
                title: "Whole Number + Proper Fraction",
                explanation: "A mixed fraction combines a whole number and a proper fraction, written as a b/c = a + b/c.",
                formula: "a b/c = (a × c + b) / c",
                example: "Convert 3 4/5 to improper: (3 × 5 + 4) / 5 = 19/5.",
                tip: "When adding mixed fractions, add whole parts and fractional parts separately to save time."
              }
            ],
            questions: [
              {
                q: "Evaluate: 2 1/3 + 3 1/6",
                options: ["5 1/2", "5 2/3", "6 1/2", "5 1/3"],
                answer: 0,
                explanation: "(2 + 3) + (1/3 + 1/6) = 5 + 3/6 = 5 1/2."
              }
            ]
          },
          {
            id: "equivalent-fractions",
            title: "Equivalent Fractions",
            concepts: [
              {
                title: "Scaling Numerator and Denominator",
                explanation: "Multiplying or dividing both numerator and denominator by the same non-zero integer produces an equivalent fraction with the same value.",
                formula: "a/b = (a × k) / (b × k) for k ≠ 0",
                example: "2/5 = 4/10 = 6/15 = 12/30.",
                tip: "To find a missing term in a/b = x/d, use x = (a × d) / b."
              }
            ],
            questions: [
              {
                q: "Find x if 5/8 = x/56.",
                options: ["30", "35", "40", "45"],
                answer: 1,
                explanation: "56 / 8 = 7, so x = 5 × 7 = 35."
              }
            ]
          },
          {
            id: "simplification-of-fractions",
            title: "Simplification of Fractions",
            concepts: [
              {
                title: "Reducing to Lowest Terms",
                explanation: "Divide both numerator and denominator by their HCF until they become co-prime (HCF = 1).",
                formula: "Lowest form = (N ÷ HCF) / (D ÷ HCF)",
                example: "Simplify 48/72: HCF(48, 72) = 24 → 48/24 = 2, 72/24 = 3 → 2/3.",
                tip: "Cancel common factors like 2, 3, 5, 10 step-by-step if HCF isn't obvious."
              }
            ],
            questions: [
              {
                q: "Reduce 84/126 to its simplest form.",
                options: ["2/3", "4/6", "7/9", "3/4"],
                answer: 0,
                explanation: "HCF(84, 126) = 42. 84÷42 = 2 and 126÷42 = 3, giving 2/3."
              }
            ]
          }
        ]
      },
      {
        id: "df-decimals",
        title: "Decimals & Conversions",
        subtopics: [
          {
            id: "decimal-numbers",
            title: "Decimal Numbers",
            concepts: [
              {
                title: "Place Value After the Decimal Point",
                explanation: "Digits to the right of the decimal point represent tenths (1/10), hundredths (1/100), thousandths (1/1000), etc. Trailing zeros after the decimal point do not change value (0.5 = 0.50).",
                formula: "0.abc = a/10 + b/100 + c/1000",
                example: "In 14.375, the place value of 7 is 7/100 = 0.07.",
                tip: "Always align decimal points vertically when adding or subtracting."
              }
            ],
            questions: [
              {
                q: "What is the place value of 6 in 23.468?",
                options: ["6/10", "6/100", "6/1000", "60"],
                answer: 1,
                explanation: "6 is in the second position after the decimal point (hundredths place) = 6/100."
              }
            ]
          },
          {
            id: "conversion-fractions-decimals",
            title: "Conversion Between Fractions and Decimals",
            concepts: [
              {
                title: "Fraction ↔ Decimal & Recurring Decimals",
                explanation: "To convert a fraction to a decimal, divide numerator by denominator. To convert a terminating decimal to a fraction, place digits over 10ⁿ and simplify. For recurring decimals, use 9s in the denominator.",
                formula: "0.ab̄ = (ab - a) / 90 | 0.ā = a / 9 | 0.ab̅ = ab / 99",
                example: "Convert 0.125 to fraction: 125/1000 = 1/8. Convert 0.27̄ = (27 - 2)/90 = 25/90 = 5/18.",
                tip: "Memorize key equivalents: 1/8 = 0.125, 3/8 = 0.375, 1/6 = 0.166..., 1/3 = 0.333..."
              }
            ],
            questions: [
              {
                q: "Convert 0.375 into a fraction in lowest terms.",
                options: ["3/8", "5/8", "3/4", "7/16"],
                answer: 0,
                explanation: "0.375 = 375/1000 = 3/8."
              }
            ]
          },
          {
            id: "operations-fractions-decimals",
            title: "Operations on Fractions and Decimals",
            concepts: [
              {
                title: "Addition, Subtraction, Multiplication & Division",
                explanation: "For fraction addition/subtraction, take LCM of denominators. For multiplication, multiply numerators and denominators. For division, multiply by the reciprocal. For decimal multiplication, multiply as integers and count total decimal places.",
                formula: "(a/b) ÷ (c/d) = (a/b) × (d/c)",
                example: "0.04 × 0.005 = 20 with 2 + 3 = 5 decimal places = 0.00020 = 0.0002.",
                tip: "When dividing decimals (e.g., 0.36 ÷ 0.06), shift decimal point equally in both: 36 ÷ 6 = 6."
              }
            ],
            questions: [
              {
                q: "Evaluate: 0.48 ÷ 0.012",
                options: ["4", "40", "0.4", "400"],
                answer: 1,
                explanation: "Multiply both by 1000: 480 ÷ 12 = 40."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-lcm-hcf",
    subject: "Arithmetic & Number Systems",
    title: "LCM and HCF",
    description: "Methods to compute LCM & HCF for integers and fractions, plus exam word problems.",
    topics: [
      {
        id: "lcm-hcf-methods",
        title: "Computation Methods & Fractions",
        subtopics: [
          {
            id: "prime-factorization-method",
            title: "Prime Factorization Method",
            concepts: [
              {
                title: "Lowest & Highest Powers of Common Primes",
                explanation: "Express each number as a product of prime powers. HCF is the product of common primes with their lowest exponents. LCM is the product of all primes appearing in any number with their highest exponents.",
                formula: "HCF = Π p^(min power) | LCM = Π p^(max power)",
                example: "24 = 2³ × 3¹, 36 = 2² × 3². HCF = 2² × 3¹ = 12; LCM = 2³ × 3² = 72.",
                tip: "If two numbers share no common prime factor, their HCF is 1."
              }
            ],
            questions: [
              {
                q: "Find the LCM of 18, 24, and 36.",
                options: ["48", "72", "108", "144"],
                answer: 1,
                explanation: "18=2×3², 24=2³×3, 36=2²×3². LCM = 2³ × 3² = 72."
              }
            ]
          },
          {
            id: "division-method",
            title: "Division Method",
            concepts: [
              {
                title: "Euclid's Long Division for HCF & Ladder Method for LCM",
                explanation: "For large numbers, divide the larger by the smaller; replace the divisor with the remainder repeatedly until remainder is 0. The last non-zero divisor is the HCF.",
                formula: "Euclid's algorithm: HCF(a, b) = HCF(b, a mod b)",
                example: "HCF(144, 104): 144 = 104×1 + 40; 104 = 40×2 + 24; 40 = 24×1 + 16; 24 = 16×1 + 8; 16 = 8×2 + 0 → HCF = 8.",
                tip: "Division method is ideal when numbers are 3-4 digits long and prime factoring is slow."
              }
            ],
            questions: [
              {
                q: "Find the HCF of 136 and 204 using the division method.",
                options: ["17", "34", "68", "102"],
                answer: 2,
                explanation: "204 ÷ 136 leaves remainder 68; 136 ÷ 68 = 2 remainder 0. Thus HCF = 68."
              }
            ]
          },
          {
            id: "hcf-of-fractions",
            title: "HCF of Fractions",
            concepts: [
              {
                title: "HCF of Numerators / LCM of Denominators",
                explanation: "Always reduce all fractions to their lowest terms first, then apply the fraction HCF formula.",
                formula: "HCF(a/b, c/d) = HCF(a, c) / LCM(b, d)",
                example: "HCF of 2/3 and 4/9 = HCF(2, 4) / LCM(3, 9) = 2/9.",
                tip: "Never forget to simplify each fraction before applying the formula!"
              }
            ],
            questions: [
              {
                q: "Find the HCF of 3/4, 6/7, and 9/8.",
                options: ["3/56", "18/56", "3/28", "9/56"],
                answer: 0,
                explanation: "HCF(3, 6, 9) = 3; LCM(4, 7, 8) = 56. HCF = 3/56."
              }
            ]
          },
          {
            id: "lcm-of-fractions",
            title: "LCM of Fractions",
            concepts: [
              {
                title: "LCM of Numerators / HCF of Denominators",
                explanation: "First simplify each fraction to its lowest form, then divide LCM of numerators by HCF of denominators.",
                formula: "LCM(a/b, c/d) = LCM(a, c) / HCF(b, d)",
                example: "LCM of 2/3 and 4/9 = LCM(2, 4) / HCF(3, 9) = 4/3.",
                tip: "Easy memory trick: Whatever you need (LCM or HCF) goes in the Numerator!"
              }
            ],
            questions: [
              {
                q: "Find the LCM of 2/5, 3/10, and 6/25.",
                options: ["6/5", "6/25", "12/5", "1/5"],
                answer: 0,
                explanation: "LCM(2, 3, 6) = 6; HCF(5, 10, 25) = 5. Answer = 6/5."
              }
            ]
          },
          {
            id: "lcm-hcf-word-problems",
            title: "Word Problems",
            concepts: [
              {
                title: "Bells, Traffic Lights, Tiling & Remainder Patterns",
                explanation: "Use LCM when events repeat together (bells tolling, runners meeting) or finding the smallest number leaving remainders. Use HCF when dividing quantities into largest equal groups or tiling a floor.",
                formula: "Smallest number leaving remainder r when divided by a, b, c = LCM(a, b, c) + r",
                example: "Three bells ring every 12, 15, 18 mins. LCM(12, 15, 18) = 180 mins = 3 hours. They ring together every 3 hours.",
                tip: "Words like 'greatest', 'largest', 'maximum' usually signal HCF; 'least', 'smallest', 'together again' signal LCM."
              }
            ],
            questions: [
              {
                q: "Find the smallest number which when divided by 12, 15, and 20 leaves a remainder of 5 in each case.",
                options: ["60", "65", "55", "125"],
                answer: 1,
                explanation: "LCM(12, 15, 20) = 60. Required number = 60 + 5 = 65."
              }
            ]
          },
          {
            id: "relationship-hcf-lcm",
            title: "Relationship Between HCF and LCM",
            concepts: [
              {
                title: "Product Property & Co-Prime Representation",
                explanation: "For two positive integers A and B with HCF = h, we can write A = hx and B = hy where x and y are co-prime. Then LCM = hxy and A × B = HCF × LCM.",
                formula: "A × B = HCF × LCM | LCM = HCF × x × y (x, y co-prime)",
                example: "If HCF = 5 and sum = 35, then 5(x + y) = 35 → x + y = 7. Co-prime pairs: (1,6), (2,5), (3,4).",
                tip: "This property holds strictly for TWO numbers, not three!"
              }
            ],
            questions: [
              {
                q: "The HCF and LCM of two numbers are 12 and 144 respectively. If one number is 36, find the other.",
                options: ["42", "48", "54", "60"],
                answer: 1,
                explanation: "Other number = (12 × 144) / 36 = 48."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-ratio-proportion",
    subject: "Arithmetic & Commercial Math",
    title: "Ratio and Proportion",
    description: "Ratios, proportions, direct & inverse variation, partnership, and age problems.",
    topics: [
      {
        id: "rp-basics",
        title: "Ratio & Proportion Fundamentals",
        subtopics: [
          {
            id: "basic-ratio",
            title: "Basic Ratio",
            concepts: [
              {
                title: "Comparing Two Quantities of Same Unit",
                explanation: "A ratio a : b compares two quantities of the same kind and unit by division (a/b, b ≠ 0). 'a' is the antecedent and 'b' is the consequent.",
                formula: "a : b = a / b | Merging: If A:B and B:C are given, make B equal in both",
                example: "If A:B = 2:3 and B:C = 4:5, then A:B:C = (2×4) : (3×4) : (3×5) = 8 : 12 : 15.",
                tip: "Always convert quantities to the same unit (e.g., paise to rupees, minutes to hours) before forming a ratio."
              }
            ],
            questions: [
              {
                q: "If A : B = 3 : 4 and B : C = 8 : 9, find A : C.",
                options: ["1 : 2", "2 : 3", "3 : 4", "4 : 9"],
                answer: 1,
                explanation: "A/C = (A/B) × (B/C) = (3/4) × (8/9) = 2/3, so A : C = 2 : 3."
              }
            ]
          },
          {
            id: "equivalent-ratios",
            title: "Equivalent Ratios",
            concepts: [
              {
                title: "Scaling Ratios Uniformly",
                explanation: "Multiplying or dividing both terms of a ratio by the same non-zero number yields an equivalent ratio.",
                formula: "a : b = ka : kb (k ≠ 0)",
                example: "3 : 5 is equivalent to 6 : 10, 15 : 25, and 30 : 50.",
                tip: "To divide a total T in ratio a : b, parts are T × a/(a+b) and T × b/(a+b)."
              }
            ],
            questions: [
              {
                q: "Divide ₹1,200 between A and B in the ratio 3 : 5. What is B's share?",
                options: ["₹450", "₹600", "₹750", "₹800"],
                answer: 2,
                explanation: "B's share = 1200 × 5 / (3 + 5) = 1200 × 5 / 8 = ₹750."
              }
            ]
          },
          {
            id: "simplification-of-ratios",
            title: "Simplification of Ratios",
            concepts: [
              {
                title: "Fractional & Decimal Ratios to Integers",
                explanation: "To simplify a fractional ratio like 1/2 : 1/3 : 1/4, multiply all terms by the LCM of denominators (12) to get 6 : 4 : 3.",
                formula: "Divide by HCF for integer ratios; multiply by LCM of denominators for fractional ratios.",
                example: "Simplify 1/3 : 1/4 : 1/6 → LCM(3,4,6) = 12 → 4 : 3 : 2.",
                tip: "If 2A = 3B = 4C, divide by LCM(2,3,4)=12 to get A:B:C = 6:4:3."
              }
            ],
            questions: [
              {
                q: "If 2A = 3B = 5C, find A : B : C.",
                options: ["15 : 10 : 6", "2 : 3 : 5", "5 : 3 : 2", "10 : 15 : 6"],
                answer: 0,
                explanation: "LCM(2, 3, 5) = 30. A:B:C = 30/2 : 30/3 : 30/5 = 15 : 10 : 6."
              }
            ]
          },
          {
            id: "proportion",
            title: "Proportion",
            concepts: [
              {
                title: "Equality of Two Ratios & Mean/Third/Fourth Proportional",
                explanation: "Four numbers a, b, c, d are in proportion (a : b :: c : d) if a × d = b × c (product of extremes = product of means).",
                formula: "Fourth proportional = (b×c)/a | Third proportional to a,b = b²/a | Mean proportional = √(ab)",
                example: "Mean proportional between 4 and 9 = √(4 × 9) = 6.",
                tip: "Mean proportional is √(ab), NOT (a+b)/2."
              }
            ],
            questions: [
              {
                q: "Find the fourth proportional to 4, 9, and 12.",
                options: ["18", "24", "27", "36"],
                answer: 2,
                explanation: "4 × x = 9 × 12 → x = 108 / 4 = 27."
              }
            ]
          },
          {
            id: "direct-proportion",
            title: "Direct Proportion",
            concepts: [
              {
                title: "Constant Ratio x / y = k",
                explanation: "Two quantities are directly proportional if increasing one increases the other at the same rate (e.g., more items = higher cost).",
                formula: "x₁ / y₁ = x₂ / y₂",
                example: "If 8 pens cost ₹96, 15 pens cost (96/8) × 15 = ₹180.",
                tip: "Always check if both quantities move in the same direction."
              }
            ],
            questions: [
              {
                q: "If 12 notebooks cost ₹300, how much will 18 notebooks cost?",
                options: ["₹400", "₹420", "₹450", "₹480"],
                answer: 2,
                explanation: "Cost per notebook = 300/12 = ₹25. Cost of 18 = 18 × 25 = ₹450."
              }
            ]
          },
          {
            id: "inverse-proportion",
            title: "Inverse Proportion",
            concepts: [
              {
                title: "Constant Product x × y = k",
                explanation: "Two quantities are inversely proportional if increasing one decreases the other proportionally (e.g., more workers = fewer days; higher speed = less time).",
                formula: "x₁ × y₁ = x₂ × y₂",
                example: "12 workers finish a job in 10 days. 15 workers will finish it in (12 × 10) / 15 = 8 days.",
                tip: "Speed & time (for fixed distance) and workers & days (for fixed work) are classic inverse proportions."
              }
            ],
            questions: [
              {
                q: "16 men can build a wall in 15 days. How many days will 20 men take?",
                options: ["10", "12", "14", "18"],
                answer: 1,
                explanation: "16 × 15 = 20 × d → d = 240 / 20 = 12 days."
              }
            ]
          },
          {
            id: "compound-ratio",
            title: "Compound Ratio",
            concepts: [
              {
                title: "Multiplying Ratios Term-by-Term",
                explanation: "The compound ratio of (a : b) and (c : d) is (a × c) : (b × d). Special cases: Duplicate ratio (a² : b²), Sub-duplicate (√a : √b), Triplicate (a³ : b³).",
                formula: "Compound of (a:b), (c:d), (e:f) = (a×c×e) : (b×d×f)",
                example: "Compound ratio of 2:3, 4:5, and 5:6 is (2×4×5) : (3×5×6) = 40 : 90 = 4 : 9.",
                tip: "Cancel common factors between left and right products before multiplying."
              }
            ],
            questions: [
              {
                q: "Find the compound ratio of 3 : 4, 8 : 9, and 5 : 2.",
                options: ["5 : 3", "3 : 5", "10 : 3", "5 : 6"],
                answer: 0,
                explanation: "(3 × 8 × 5) : (4 × 9 × 2) = 120 : 72 = 5 : 3."
              }
            ]
          }
        ]
      },
      {
        id: "rp-applications",
        title: "Applied Ratio Problems",
        subtopics: [
          {
            id: "partnership-problems",
            title: "Partnership Problems",
            concepts: [
              {
                title: "Profit Sharing = Investment × Time",
                explanation: "In a partnership, profit is distributed in the ratio of (Capital Invested × Time Period of Investment). If time periods are equal, profit ratio equals investment ratio.",
                formula: "P₁ : P₂ = (C₁ × T₁) : (C₂ × T₂)",
                example: "A invests ₹5,000 for 12 months; B invests ₹6,000 for 8 months. Profit ratio = (5000×12) : (6000×8) = 60 : 48 = 5 : 4.",
                tip: "Convert all time durations into the same unit (months or years)."
              }
            ],
            questions: [
              {
                q: "A starts a business with ₹4,000 and B joins after 4 months with ₹6,000. At the end of 1 year, what is their profit ratio?",
                options: ["1 : 1", "2 : 3", "4 : 3", "3 : 2"],
                answer: 0,
                explanation: "A invests for 12 months (4000×12 = 48000); B invests for 8 months (6000×8 = 48000). Ratio = 1 : 1."
              }
            ]
          },
          {
            id: "age-based-ratio-problems",
            title: "Age-Based Ratio Problems",
            concepts: [
              {
                title: "Constant Age Difference Principle",
                explanation: "The difference between two people's ages NEVER changes over time. Equalizing the ratio difference makes age problems solvable mentally without algebra.",
                formula: "Present age = x; After t years = x + t; t years ago = x - t",
                example: "Ratio of A:B is 3:5 (diff 2). After 6 years it becomes 2:3 (diff 1 → scale to 4:6, diff 2). 1 unit = 6 years → A = 18, B = 30.",
                tip: "Always check whether the question asks for present age, past age, or future age."
              }
            ],
            questions: [
              {
                q: "The ratio of present ages of Ram and Shyam is 4 : 5. After 5 years, the ratio becomes 5 : 6. What is Ram's present age?",
                options: ["16 years", "20 years", "24 years", "25 years"],
                answer: 1,
                explanation: "Both ratio terms increase by 1 unit in 5 years, so 1 unit = 5 years. Ram's present age = 4 × 5 = 20 years."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-percentage",
    subject: "Arithmetic & Commercial Math",
    title: "Percentage",
    description: "Percentage conversions, increase/decrease, successive changes, population, and exam problems.",
    topics: [
      {
        id: "pct-fundamentals",
        title: "Percentage Foundations & Conversions",
        subtopics: [
          {
            id: "percentage-basics",
            title: "Percentage Basics",
            concepts: [
              {
                title: "Per Hundred Meaning",
                explanation: "Percent means 'per 100' (x% = x/100). To find x% of y, compute (x/100) × y. Note that x% of y is always equal to y% of x.",
                formula: "x% of y = (x × y) / 100 = y% of x",
                example: "16% of 25 = 25% of 16 = 1/4 × 16 = 4.",
                tip: "Swapping x% of y to y% of x often turns a messy calculation into a trivial mental one."
              }
            ],
            questions: [
              {
                q: "What is 15% of 240?",
                options: ["32", "36", "40", "42"],
                answer: 1,
                explanation: "10% of 240 = 24; 5% = 12; Total = 24 + 12 = 36."
              }
            ]
          },
          {
            id: "fraction-to-percentage",
            title: "Fraction to Percentage",
            concepts: [
              {
                title: "Standard Fraction-Percent Table",
                explanation: "Multiply any fraction by 100 to convert it to a percentage. Memorizing standard equivalents saves huge time in RRB Group D.",
                formula: "1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.67%, 1/8=12.5%, 1/9=11.11%, 1/10=10%",
                example: "Convert 3/8 to percentage: 3 × 12.5% = 37.5%.",
                tip: "To convert % back to fraction, divide by 100 (e.g., 25% = 25/100 = 1/4)."
              }
            ],
            questions: [
              {
                q: "What percentage is equivalent to the fraction 5/8?",
                options: ["52.5%", "60%", "62.5%", "65%"],
                answer: 2,
                explanation: "1/8 = 12.5%, so 5/8 = 5 × 12.5% = 62.5%."
              }
            ]
          },
          {
            id: "decimal-to-percentage",
            title: "Decimal to Percentage",
            concepts: [
              {
                title: "Shifting the Decimal Point",
                explanation: "Multiply a decimal by 100 (shift decimal point 2 places right) to get percentage. Divide by 100 (shift 2 places left) to convert percentage to decimal.",
                formula: "Decimal × 100 = Percentage%",
                example: "0.045 = 4.5%; 1.25 = 125%.",
                tip: "Be careful with small decimals like 0.005 = 0.5%, not 5%."
              }
            ],
            questions: [
              {
                q: "Express 0.085 as a percentage.",
                options: ["0.85%", "8.5%", "85%", "0.085%"],
                answer: 1,
                explanation: "0.085 × 100 = 8.5%."
              }
            ]
          }
        ]
      },
      {
        id: "pct-applications",
        title: "Percentage Changes & Word Problems",
        subtopics: [
          {
            id: "percentage-increase",
            title: "Percentage Increase",
            concepts: [
              {
                title: "Increase Over Original Value",
                explanation: "Percentage increase compares the absolute increase to the original (base) value.",
                formula: "% Increase = [(New - Original) / Original] × 100 | New Value = Original × (1 + r/100)",
                example: "Salary rises from ₹20,000 to ₹24,000. % Increase = (4000 / 20000) × 100 = 20%.",
                tip: "The denominator is ALWAYS the original/initial value, not the new value."
              }
            ],
            questions: [
              {
                q: "A number is increased from 80 to 100. What is the percentage increase?",
                options: ["20%", "25%", "30%", "15%"],
                answer: 1,
                explanation: "Increase = 20. % Increase = (20/80) × 100 = 25%."
              }
            ]
          },
          {
            id: "percentage-decrease",
            title: "Percentage Decrease",
            concepts: [
              {
                title: "Decrease & Consumption Adjustment",
                explanation: "Percentage decrease measures reduction relative to the initial value. If price rises by R%, consumption must decrease by [R / (100 + R)] × 100% to keep expenditure constant.",
                formula: "% Decrease = [(Original - New) / Original] × 100",
                example: "Price of sugar rises by 25%. Reduction in consumption = (25 / 125) × 100 = 20%.",
                tip: "Remember the pair: +25% (1/4) is offset by -20% (1/5); +20% (1/5) is offset by -16.67% (1/6)."
              }
            ],
            questions: [
              {
                q: "If A's income is 25% more than B's, by what percent is B's income less than A's?",
                options: ["20%", "25%", "16.67%", "15%"],
                answer: 0,
                explanation: "Less % = [25 / (100 + 25)] × 100 = (25/125) × 100 = 20%."
              }
            ]
          },
          {
            id: "successive-percentage-changes",
            title: "Successive Percentage Changes",
            concepts: [
              {
                title: "Net Effect of Two Sequential Changes",
                explanation: "When a value changes by a% and then by b% (where decreases are negative), the net change is not simply a + b.",
                formula: "Net % Change = a + b + (a × b) / 100",
                example: "A price increases by 20% and then decreases by 20%: Net = 20 - 20 + (20 × -20)/100 = -4% (4% decrease).",
                tip: "Equal increase and decrease of x% ALWAYS results in a net decrease of (x²/100)%."
              }
            ],
            questions: [
              {
                q: "A number is first increased by 10% and then increased by 20%. What is the net percentage increase?",
                options: ["30%", "32%", "28%", "35%"],
                answer: 1,
                explanation: "Net % = 10 + 20 + (10 × 20)/100 = 30 + 2 = 32%."
              }
            ]
          },
          {
            id: "population-problems",
            title: "Population Problems",
            concepts: [
              {
                title: "Compound Growth & Depreciation",
                explanation: "Population growth (or machine depreciation) follows compounding over n years at rate R% per year.",
                formula: "After n years = P(1 ± R/100)ⁿ | n years ago = P / (1 ± R/100)ⁿ",
                example: "Town population = 10,000, grows 10% per year. After 2 years = 10000 × 1.1 × 1.1 = 12,100.",
                tip: "Use '+' for growth/appreciation and '-' for decline/depreciation."
              }
            ],
            questions: [
              {
                q: "The population of a village is 8,000. It increases by 5% annually. What will it be after 2 years?",
                options: ["8,800", "8,820", "8,400", "9,000"],
                answer: 1,
                explanation: "8000 × (21/20) × (21/20) = 8000 × 441 / 400 = 8,820."
              }
            ]
          },
          {
            id: "exam-based-percentage-problems",
            title: "Exam-Based Percentage Problems",
            concepts: [
              {
                title: "Passing Marks & Venn-Diagram Pass/Fail",
                explanation: "In pass-mark problems, equate the passing mark expressions from two students. In two-subject pass/fail problems, use n(A ∪ B) = n(A) + n(B) - n(A ∩ B).",
                formula: "Maximum Marks = (Difference in Marks) / (Difference in %) × 100",
                example: "A student scores 30% and fails by 20 marks; another scores 40% and gets 20 marks above pass. 10% = 40 marks → Max marks = 400.",
                tip: "Passing marks = 30% of 400 + 20 = 120 + 20 = 140."
              }
            ],
            questions: [
              {
                q: "A student needs 35% to pass. He gets 120 marks and fails by 20 marks. Find the maximum marks.",
                options: ["350", "400", "450", "500"],
                answer: 1,
                explanation: "Pass marks = 120 + 20 = 140. Since 35% = 140, Max marks = (140/35) × 100 = 400."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-profit-loss",
    subject: "Arithmetic & Commercial Math",
    title: "Profit and Loss",
    description: "CP, SP, MP, profit/loss %, discounts, successive discounts, and false weight problems.",
    topics: [
      {
        id: "pl-core",
        title: "Cost, Selling & Marked Price",
        subtopics: [
          {
            id: "cost-price",
            title: "Cost Price",
            concepts: [
              {
                title: "Total Cost Including Overheads",
                explanation: "Cost Price (CP) is the price at which an article is purchased, including overhead expenses such as transport, repair, or packaging.",
                formula: "CP = (SP × 100) / (100 + Profit%) | CP = (SP × 100) / (100 - Loss%)",
                example: "Sold for ₹550 at 10% profit → CP = (550 × 100) / 110 = ₹500.",
                tip: "Always add repair/transport charges to purchase price before calculating profit %."
              }
            ],
            questions: [
              {
                q: "An article is sold for ₹660 at a profit of 10%. What is its Cost Price?",
                options: ["₹580", "₹600", "₹620", "₹640"],
                answer: 1,
                explanation: "CP = (660 × 100) / 110 = ₹600."
              }
            ]
          },
          {
            id: "selling-price",
            title: "Selling Price",
            concepts: [
              {
                title: "Computing SP from CP or MP",
                explanation: "Selling Price (SP) is the price at which an item is actually sold to the customer.",
                formula: "SP = CP × (100 + P%) / 100 | SP = MP × (100 - D%) / 100",
                example: "CP = ₹800, Profit = 15% → SP = 800 × 1.15 = ₹920.",
                tip: "SP bridges CP (via profit/loss) and MP (via discount)."
              }
            ],
            questions: [
              {
                q: "A shopkeeper buys a watch for ₹1,200 and sells it at a 20% loss. Find the Selling Price.",
                options: ["₹900", "₹960", "₹1,000", "₹1,040"],
                answer: 1,
                explanation: "SP = 1200 × (100 - 20) / 100 = 1200 × 0.80 = ₹960."
              }
            ]
          },
          {
            id: "marked-price",
            title: "Marked Price",
            concepts: [
              {
                title: "List Price & Markup",
                explanation: "Marked Price (MP) or List Price is the price printed on the tag. Discounts are always calculated on MP, never on CP.",
                formula: "CP / MP = (100 - Discount%) / (100 + Profit%)",
                example: "To earn 20% profit after giving 10% discount on MP, CP/MP = 90/120 = 3/4 → MP is 33.33% above CP.",
                tip: "Memorize the golden ratio: CP : MP = (100 - D%) : (100 + P%)."
              }
            ],
            questions: [
              {
                q: "An item is sold for ₹720 after a 10% discount. What was the Marked Price?",
                options: ["₹780", "₹792", "₹800", "₹820"],
                answer: 2,
                explanation: "90% of MP = 720 → MP = (720 / 90) × 100 = ₹800."
              }
            ]
          },
          {
            id: "profit-percentage",
            title: "Profit Percentage",
            concepts: [
              {
                title: "Profit Relative to CP",
                explanation: "Profit occurs when SP > CP. Profit percentage is always calculated on Cost Price unless stated otherwise.",
                formula: "Profit = SP - CP | Profit% = (Profit / CP) × 100",
                example: "CP = ₹400, SP = ₹500 → Profit = ₹100 → Profit% = (100/400) × 100 = 25%.",
                tip: "If CP of x articles equals SP of y articles, Profit% = [(x - y) / y] × 100."
              }
            ],
            questions: [
              {
                q: "If the Cost Price of 15 pens equals the Selling Price of 12 pens, find the profit percentage.",
                options: ["20%", "25%", "30%", "15%"],
                answer: 1,
                explanation: "Profit% = [(15 - 12) / 12] × 100 = (3/12) × 100 = 25%."
              }
            ]
          },
          {
            id: "loss-percentage",
            title: "Loss Percentage",
            concepts: [
              {
                title: "Loss Relative to CP",
                explanation: "Loss occurs when CP > SP. Like profit%, loss% is always calculated on CP.",
                formula: "Loss = CP - SP | Loss% = (Loss / CP) × 100",
                example: "CP = ₹500, SP = ₹425 → Loss = ₹75 → Loss% = (75/500) × 100 = 15%.",
                tip: "If two items are sold at the same SP, one at x% profit and one at x% loss, there is ALWAYS a net loss of (x²/100)%."
              }
            ],
            questions: [
              {
                q: "A man sells two cycles at ₹1,500 each, gaining 20% on one and losing 20% on the other. Find his overall % profit or loss.",
                options: ["No profit no loss", "4% profit", "4% loss", "2% loss"],
                answer: 2,
                explanation: "Same SP with equal % gain and loss → Net Loss% = x²/100 = 20²/100 = 4% loss."
              }
            ]
          }
        ]
      },
      {
        id: "pl-discounts-advanced",
        title: "Discounts, False Weights & Word Problems",
        subtopics: [
          {
            id: "discount",
            title: "Discount",
            concepts: [
              {
                title: "Discount on Marked Price",
                explanation: "Discount is the reduction offered on the Marked Price.",
                formula: "Discount = MP - SP | Discount% = (Discount / MP) × 100",
                example: "MP = ₹1,000, SP = ₹850 → Discount = ₹150 → Discount% = (150/1000) × 100 = 15%.",
                tip: "Profit/Loss is on CP; Discount is always on MP."
              }
            ],
            questions: [
              {
                q: "A shirt marked at ₹800 is sold for ₹680. What is the discount percentage?",
                options: ["12%", "15%", "18%", "20%"],
                answer: 1,
                explanation: "Discount = 800 - 680 = 120. Discount% = (120/800) × 100 = 15%."
              }
            ]
          },
          {
            id: "successive-discounts",
            title: "Successive Discounts",
            concepts: [
              {
                title: "Single Equivalent Discount",
                explanation: "Two successive discounts of d₁% and d₂% do not add up to (d₁ + d₂)%, because the second discount applies to the already-reduced price.",
                formula: "Single Equivalent Discount = d₁ + d₂ - (d₁ × d₂) / 100",
                example: "Successive discounts of 20% and 10%: 20 + 10 - (20×10)/100 = 30 - 2 = 28%.",
                tip: "Order of successive discounts does not change the final SP."
              }
            ],
            questions: [
              {
                q: "Find the single discount equivalent to two successive discounts of 25% and 20%.",
                options: ["45%", "40%", "35%", "42%"],
                answer: 1,
                explanation: "Equivalent discount = 25 + 20 - (25×20)/100 = 45 - 5 = 40%."
              }
            ]
          },
          {
            id: "false-weight-problems",
            title: "False Weight Problems",
            concepts: [
              {
                title: "Dishonest Dealer Formula",
                explanation: "When a trader claims to sell at Cost Price but uses a lighter weight (say 800 g instead of 1000 g), he earns profit on the actual weight delivered.",
                formula: "Profit% = [(True Weight - False Weight) / False Weight] × 100",
                example: "Uses 800 g instead of 1 kg (1000 g): Profit% = [(1000 - 800)/800] × 100 = 25%.",
                tip: "Divide by the False Weight (what actually leaves the shop), not 1000 g!"
              }
            ],
            questions: [
              {
                q: "A dishonest shopkeeper sells goods at CP but uses a 900 g weight instead of 1 kg. Find his profit %.",
                options: ["10%", "11.11%", "9%", "12%"],
                answer: 1,
                explanation: "Profit% = [(1000 - 900)/900] × 100 = 100/9 % = 11.11%."
              }
            ]
          },
          {
            id: "profit-loss-word-problems",
            title: "Profit and Loss Word Problems",
            concepts: [
              {
                title: "Multi-Stage & Break-Even Scenarios",
                explanation: "Combine CP, SP, MP, and successive transactions cleanly by setting CP = 100 units when no absolute rupee value is needed.",
                formula: "Assume CP = 100 → Apply % changes step-by-step",
                example: "A sells to B at 20% profit; B sells to C at 25% profit. If CP for A = 100, B pays 120, C pays 120 × 1.25 = 150.",
                tip: "Assuming CP = 100 avoids fractions and makes multi-step RRB problems fast."
              }
            ],
            questions: [
              {
                q: "A sells a watch to B at 20% profit, and B sells it to C at 10% loss. If C pays ₹540, what did A pay?",
                options: ["₹450", "₹500", "₹520", "₹480"],
                answer: 1,
                explanation: "Let A's CP = x. x × 1.2 × 0.9 = 540 → 1.08x = 540 → x = ₹500."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "math-si-ci",
    subject: "Arithmetic & Commercial Math",
    title: "Simple Interest and Compound Interest",
    description: "Principal, rate, time, SI/CI formulas, half-yearly compounding, SI-CI difference, and installments.",
    topics: [
      {
        id: "si-core",
        title: "Simple Interest Fundamentals",
        subtopics: [
          {
            id: "principal",
            title: "Principal",
            concepts: [
              {
                title: "Borrowed or Invested Sum",
                explanation: "Principal (P) is the initial sum of money borrowed, lent, or invested. In Simple Interest, the principal remains fixed for the entire loan duration.",
                formula: "P = (SI × 100) / (R × T) | P = Amount / (1 + RT/100)",
                example: "If SI = ₹600 at 5% p.a. for 3 years, P = (600 × 100) / (5 × 3) = ₹4,000.",
                tip: "Think of Principal as 100% when using percentage shortcuts."
              }
            ],
            questions: [
              {
                q: "What principal will earn ₹900 as simple interest in 3 years at 6% per annum?",
                options: ["₹4,500", "₹5,000", "₹5,400", "₹6,000"],
                answer: 1,
                explanation: "P = (900 × 100) / (6 × 3) = 90000 / 18 = ₹5,000."
              }
            ]
          },
          {
            id: "rate-of-interest",
            title: "Rate of Interest",
            concepts: [
              {
                title: "Annual Percentage Charged",
                explanation: "Rate (R) is the interest charged per ₹100 per year (% per annum).",
                formula: "R = (SI × 100) / (P × T)",
                example: "A sum doubles in 8 years at SI → SI = P → R = 100 / 8 = 12.5% p.a.",
                tip: "If a sum becomes n times in T years at SI, R = [(n - 1) × 100] / T."
              }
            ],
            questions: [
              {
                q: "At what rate of simple interest will a sum double itself in 10 years?",
                options: ["5%", "8%", "10%", "12%"],
                answer: 2,
                explanation: "Doubling means SI = P. R = [(2 - 1) × 100] / 10 = 10% p.a."
              }
            ]
          },
          {
            id: "time-si-ci",
            title: "Time",
            concepts: [
              {
                title: "Converting Days & Months to Years",
                explanation: "Time (T) in interest formulas must match the rate's unit (usually years). Convert months by dividing by 12, and days by dividing by 365.",
                formula: "T = (SI × 100) / (P × R) | 73 days = 73/365 = 1/5 year",
                example: "146 days = 146/365 = 2/5 year; 8 months = 8/12 = 2/3 year.",
                tip: "RRB loves multiples of 73 days (73, 146, 219, 292) because 365 = 73 × 5!"
              }
            ],
            questions: [
              {
                q: "In how many years will ₹2,000 earn ₹400 simple interest at 5% per annum?",
                options: ["3 years", "4 years", "5 years", "6 years"],
                answer: 1,
                explanation: "T = (400 × 100) / (2000 × 5) = 4 years."
              }
            ]
          },
          {
            id: "simple-interest-formula",
            title: "Simple Interest Formula",
            concepts: [
              {
                title: "Linear Interest Calculation",
                explanation: "Simple Interest grows linearly every year by (R% of P). Every year earns the exact same interest.",
                formula: "SI = (P × R × T) / 100",
                example: "P = ₹5,000, R = 8%, T = 3 years → SI = (5000 × 8 × 3) / 100 = ₹1,200.",
                tip: "Total SI% = R × T%. So 8% for 3 years = 24% of Principal."
              }
            ],
            questions: [
              {
                q: "Find the simple interest on ₹3,500 at 6% p.a. for 4 years.",
                options: ["₹740", "₹800", "₹840", "₹900"],
                answer: 2,
                explanation: "SI = (3500 × 6 × 4) / 100 = ₹840."
              }
            ]
          },
          {
            id: "amount-calculation",
            title: "Amount Calculation",
            concepts: [
              {
                title: "Principal Plus Interest",
                explanation: "Amount (A) is the total sum repaid or received at the end of the period.",
                formula: "A = P + SI = P(1 + RT/100)",
                example: "P = ₹4,000, SI = ₹800 → Amount = ₹4,800.",
                tip: "Amount - Principal always equals Total Interest."
              }
            ],
            questions: [
              {
                q: "What will ₹6,000 amount to in 2 years at 10% p.a. simple interest?",
                options: ["₹7,000", "₹7,200", "₹7,260", "₹6,600"],
                answer: 1,
                explanation: "SI = (6000 × 10 × 2)/100 = ₹1,200. Amount = 6000 + 1200 = ₹7,200."
              }
            ]
          }
        ]
      },
      {
        id: "ci-advanced",
        title: "Compound Interest & Installments",
        subtopics: [
          {
            id: "compound-interest",
            title: "Compound Interest",
            concepts: [
              {
                title: "Interest on Interest",
                explanation: "In Compound Interest, the interest earned in each period is added to the principal for the next period, causing exponential growth.",
                formula: "A = P(1 + R/100)ⁿ | CI = A - P",
                example: "P = ₹10,000, R = 10%, T = 2 yrs → A = 10000 × (1.1)² = ₹12,100 → CI = ₹2,100.",
                tip: "For 2 years, effective CI% = 2R + R²/100 (e.g., 10% → 21%)."
              }
            ],
            questions: [
              {
                q: "Find the compound interest on ₹5,000 at 10% p.a. for 2 years, compounded annually.",
                options: ["₹1,000", "₹1,050", "₹1,100", "₹1,150"],
                answer: 1,
                explanation: "Effective rate for 2 years at 10% = 21%. CI = 21% of 5000 = ₹1,050."
              }
            ]
          },
          {
            id: "annual-half-yearly-compounding",
            title: "Annual and Half-Yearly Compounding",
            concepts: [
              {
                title: "Adjusting Rate and Time Periods",
                explanation: "When compounded half-yearly, interest is added twice a year: halve the annual rate (R/2) and double the number of years (2T). For quarterly, use R/4 and 4T.",
                formula: "Half-yearly: A = P(1 + R/200)^(2T) | Quarterly: A = P(1 + R/400)^(4T)",
                example: "P = ₹1,000, R = 20% p.a., T = 1 year, half-yearly: R_half = 10%, n = 2 → A = 1000 × (1.1)² = ₹1,210.",
                tip: "Always adjust BOTH R and n before applying the CI formula."
              }
            ],
            questions: [
              {
                q: "Find the amount on ₹4,000 at 10% p.a. for 1 year, compounded half-yearly.",
                options: ["₹4,400", "₹4,410", "₹4,420", "₹4,200"],
                answer: 1,
                explanation: "Half-yearly rate = 5%, n = 2. A = 4000 × (21/20)² = 4000 × 441 / 400 = ₹4,410."
              }
            ]
          },
          {
            id: "difference-si-ci",
            title: "Difference Between SI and CI",
            concepts: [
              {
                title: "2-Year and 3-Year Difference Formulas",
                explanation: "For 1 year (annual compounding), CI = SI. For 2 years, CI exceeds SI by the interest earned on the first year's interest.",
                formula: "2 years: CI - SI = P(R/100)² | 3 years: CI - SI = P(R/100)² × (3 + R/100)",
                example: "P = ₹10,000, R = 10%, T = 2 yrs → CI - SI = 10000 × (10/100)² = ₹100.",
                tip: "The 2-year formula D = P(R/100)² is one of the highest-frequency RRB Group D formulas."
              }
            ],
            questions: [
              {
                q: "If the difference between CI and SI on a sum for 2 years at 5% p.a. is ₹25, find the sum.",
                options: ["₹8,000", "₹10,000", "₹12,000", "₹15,000"],
                answer: 1,
                explanation: "25 = P × (5/100)² = P / 400 → P = 25 × 400 = ₹10,000."
              }
            ]
          },
          {
            id: "installment-problems",
            title: "Installment Problems",
            concepts: [
              {
                title: "Equal Annual Installments (SI & CI)",
                explanation: "Under CI, each installment x paid after k years has present value x / (1 + R/100)ᵏ, and the sum of present values equals the loan P.",
                formula: "CI 2 equal installments: P = x/(1+R/100) + x/(1+R/100)²",
                example: "Loan of ₹2,100 at 10% CI in 2 equal annual installments: x/(1.1) + x/(1.21) = 2100 → 2.1x/1.21 = 2100 → x = ₹1,210.",
                tip: "Ratio shortcut for 2 CI installments at r = a/b: P = b(b+a) + b², each installment = (b+a)²."
              }
            ],
            questions: [
              {
                q: "A sum of ₹2,100 is borrowed at 10% p.a. compound interest and paid back in 2 equal annual installments. Find each installment.",
                options: ["₹1,100", "₹1,200", "₹1,210", "₹1,250"],
                answer: 2,
                explanation: "x/1.1 + x/1.21 = 2100 → (1.1x + x)/1.21 = 2100 → 2.1x = 2100 × 1.21 → x = ₹1,210."
              }
            ]
          }
        ]
      }
    ]
  }
];
