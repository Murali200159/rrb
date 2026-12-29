export const scienceChapters = [
  {
    id: "sci-physics",
    subject: "Physics",
    title: "Motion, Force, Work, Light & Electricity",
    description: "NCERT Class 9–10 Physics: Units, Newton's laws, gravitation, optics, and circuits.",
    topics: [
      {
        id: "phy-mechanics",
        title: "Mechanics, Gravitation & Energy",
        subtopics: [
          {
            id: "units-motion-laws",
            title: "Units, Motion & Newton's Laws",
            concepts: [
              {
                title: "SI Units & Equations of Motion",
                explanation: "7 SI base units (m, kg, s, A, K, mol, cd). Uniform acceleration follows three kinematic equations. Newton's 1st law defines inertia; 2nd gives F = ma; 3rd gives action-reaction.",
                formula: "v = u + at | s = ut + ½at² | v² = u² + 2as | F = ma (Unit: Newton)",
                example: "A 5 kg mass accelerated at 4 m/s² experiences Force = 5 × 4 = 20 N.",
                tip: "SI unit of Momentum is kg·m/s; Impulse = Force × time = change in momentum."
              }
            ],
            questions: [
              {
                q: "What is the SI unit of Force?",
                options: ["Joule", "Watt", "Newton", "Pascal"],
                answer: 2,
                explanation: "Force = mass × acceleration, measured in Newton (N) = kg·m/s²."
              }
            ]
          },
          {
            id: "work-energy-power",
            title: "Work, Energy, Power & Gravitation",
            concepts: [
              {
                title: "Mechanical Energy & Acceleration Due to Gravity",
                explanation: "Work W = F·d·cosθ (Unit: Joule). Kinetic Energy = ½mv², Potential Energy = mgh. Power = Work/Time (Unit: Watt; 1 HP = 746 W). g on Earth ≈ 9.8 m/s²; on Moon = g/6.",
                formula: "KE = ½mv² | PE = mgh | 1 kWh = 3.6 × 10⁶ J | 1 HP = 746 W",
                example: "A 2 kg object at height 5 m (g=10) has PE = 2 × 10 × 5 = 100 J.",
                tip: "Mass remains constant everywhere; Weight (W = mg) changes with gravity (1/6th on Moon)."
              }
            ],
            questions: [
              {
                q: "1 Horsepower (HP) is equal to how many Watts?",
                options: ["546 W", "646 W", "746 W", "846 W"],
                answer: 2,
                explanation: "1 HP = 746 Watts."
              }
            ]
          }
        ]
      },
      {
        id: "phy-optics-electricity",
        title: "Light, Sound & Electricity",
        subtopics: [
          {
            id: "light-mirrors-lenses",
            title: "Light, Mirrors, Lenses & Human Eye",
            concepts: [
              {
                title: "Reflection, Refraction & Vision Defects",
                explanation: "Concave mirror forms real/magnified images (headlights, dentists); Convex mirror always forms virtual, diminished images (rear-view). Myopia (nearsightedness) is corrected by Concave lens; Hypermetropia by Convex lens.",
                formula: "Mirror: 1/f = 1/v + 1/u | Lens: 1/f = 1/v - 1/u | Power P = 1/f(m) in Dioptre",
                example: "A lens of focal length 0.5 m has Power = 1 / 0.5 = +2 D (convex).",
                tip: "Speed of light in vacuum = 3 × 10⁸ m/s; Blue sky is due to Rayleigh scattering."
              }
            ],
            questions: [
              {
                q: "Which lens is used to correct Myopia (short-sightedness)?",
                options: ["Convex lens", "Concave lens", "Cylindrical lens", "Bifocal lens"],
                answer: 1,
                explanation: "Myopia is corrected using a diverging (concave) lens."
              }
            ]
          },
          {
            id: "electricity-magnetism",
            title: "Electricity & Magnetism",
            concepts: [
              {
                title: "Ohm's Law, Resistance & Heating Effect",
                explanation: "V = I × R (Ohm's Law). Series resistance adds (R = R₁ + R₂); Parallel reduces (1/R = 1/R₁ + 1/R₂). Fuse wire has high resistance and low melting point.",
                formula: "V = IR | P = VI = I²R = V²/R | H = I²Rt",
                example: "Two 6 Ω resistors in parallel give R_eq = (6×6)/(6+6) = 3 Ω.",
                tip: "Ammeter is connected in Series; Voltmeter is connected in Parallel."
              }
            ],
            questions: [
              {
                q: "What is the SI unit of electrical resistance?",
                options: ["Ampere", "Volt", "Ohm", "Coulomb"],
                answer: 2,
                explanation: "Electrical resistance is measured in Ohms (Ω)."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "sci-chemistry",
    subject: "Chemistry",
    title: "Matter, Atoms, Periodic Table & Reactions",
    description: "NCERT Class 9–10 Chemistry: Atomic structure, acids-bases-salts, metals, and carbon compounds.",
    topics: [
      {
        id: "chem-fundamentals",
        title: "Atomic Structure, Periodic Table & Acids/Bases",
        subtopics: [
          {
            id: "atoms-molecules",
            title: "Atoms, Molecules & Chemical Reactions",
            concepts: [
              {
                title: "Subatomic Particles & Isotopes/Isobars",
                explanation: "Proton (+1, mass 1, Goldstein), Electron (-1, J.J. Thomson), Neutron (0, Chadwick). Atomic number Z = protons; Mass number A = protons + neutrons. Isotopes have same Z, different A; Isobars have same A, different Z.",
                formula: "A = Z + n | Avogadro's number = 6.022 × 10²³",
                example: "Carbon-12 and Carbon-14 are isotopes (both Z=6).",
                tip: "Oxidation = Loss of electrons (OIL); Reduction = Gain of electrons (RIG)."
              }
            ],
            questions: [
              {
                q: "Who discovered the neutron?",
                options: ["J.J. Thomson", "Rutherford", "James Chadwick", "Niels Bohr"],
                answer: 2,
                explanation: "James Chadwick discovered the neutron in 1932."
              }
            ]
          },
          {
            id: "acids-bases-salts",
            title: "Acids, Bases, Salts & pH Scale",
            concepts: [
              {
                title: "pH Scale & Common Chemical Compounds",
                explanation: "pH < 7 is acidic (turns blue litmus red), pH = 7 is neutral, pH > 7 is basic (turns red litmus blue). Gastric juice pH ≈ 1.2, Blood pH ≈ 7.4.",
                formula: "Baking Soda: NaHCO₃ | Washing Soda: Na₂CO₃·10H₂O | Bleaching Powder: CaOCl₂ | Plaster of Paris: CaSO₄·½H₂O",
                example: "Antacids use mild bases like Mg(OH)₂ (Milk of Magnesia) to neutralize stomach HCl.",
                tip: "Aqua Regia is a 3:1 mixture of concentrated HCl and HNO₃ that dissolves gold."
              }
            ],
            questions: [
              {
                q: "What is the chemical formula of Baking Soda?",
                options: ["Na₂CO₃", "NaHCO₃", "NaOH", "CaOCl₂"],
                answer: 1,
                explanation: "Baking soda is Sodium Bicarbonate (NaHCO₃)."
              }
            ]
          },
          {
            id: "periodic-table-metals",
            title: "Periodic Table, Metals & Non-Metals",
            concepts: [
              {
                title: "Modern Periodic Law & Alloys",
                explanation: "Moseley's Modern Periodic Table arranges elements by Atomic Number (18 groups, 7 periods). Mercury is the only liquid metal; Bromine is the only liquid non-metal.",
                formula: "Brass = Cu + Zn | Bronze = Cu + Sn | Solder = Pb + Sn | Stainless Steel = Fe + Cr + Ni + C",
                example: "Group 17 = Halogens; Group 18 = Noble Gases (He, Ne, Ar, Kr, Xe, Rn).",
                tip: "Sodium and Potassium are stored in kerosene because they react violently with water/air."
              }
            ],
            questions: [
              {
                q: "Which metal is liquid at room temperature?",
                options: ["Gallium", "Sodium", "Mercury", "Lead"],
                answer: 2,
                explanation: "Mercury (Hg) is the only metal that is liquid at standard room temperature."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "sci-biology",
    subject: "Biology (Life Sciences)",
    title: "Cell, Human Body Systems, Nutrition & Diseases",
    description: "NCERT Class 9–10 Biology: Cell organelles, human physiology, vitamins, and plant/animal kingdoms.",
    topics: [
      {
        id: "bio-cell-systems",
        title: "Cell Biology & Human Physiology",
        subtopics: [
          {
            id: "cell-organelles",
            title: "Cell Structure & Organelles",
            concepts: [
              {
                title: "Prokaryotic vs Eukaryotic & Key Organelles",
                explanation: "Cell discovered by Robert Hooke (1665). Mitochondria = Powerhouse (ATP); Ribosome = Protein factory; Lysosome = Suicidal bag; Chloroplast = Photosynthesis (plants only).",
                formula: "Plant cell has Cell Wall (cellulose) + Plastids; Animal cell lacks both",
                example: "ATP (Adenosine Triphosphate) is the energy currency synthesized in mitochondria.",
                tip: "Red Blood Cells (RBCs) in mammals lack a nucleus at maturity."
              }
            ],
            questions: [
              {
                q: "Which organelle is known as the 'Powerhouse of the Cell'?",
                options: ["Ribosome", "Golgi body", "Mitochondria", "Lysosome"],
                answer: 2,
                explanation: "Mitochondria generate ATP via cellular respiration."
              }
            ]
          },
          {
            id: "human-body-systems",
            title: "Human Digestive, Circulatory & Nervous Systems",
            concepts: [
              {
                title: "Heart, Blood Groups, Enzymes & Brain",
                explanation: "Human heart has 4 chambers. Universal Donor = O-; Universal Recipient = AB+. Salivary amylase digests starch; Pepsin digests protein in stomach. Cerebellum controls balance.",
                formula: "Normal BP = 120/80 mmHg | RBC lifespan = 120 days",
                example: "Bile is produced by the Liver and stored in the Gallbladder to emulsify fats.",
                tip: "Insulin (beta cells of Pancreas) lowers blood sugar; deficiency causes Diabetes."
              }
            ],
            questions: [
              {
                q: "Which blood group is known as the Universal Donor?",
                options: ["AB+", "O-", "A+", "B-"],
                answer: 1,
                explanation: "O- lacks A, B, and Rh antigens, making it safe for any recipient."
              }
            ]
          },
          {
            id: "vitamins-diseases",
            title: "Vitamins & Human Diseases",
            concepts: [
              {
                title: "Deficiency Diseases & Pathogens",
                explanation: "Fat-soluble vitamins: A, D, E, K. Water-soluble: B-complex, C. Vitamin A (Night blindness), B1 (Beriberi), C (Scurvy), D (Rickets), K (Blood clotting).",
                formula: "Bacterial: TB, Cholera, Typhoid | Viral: Polio, Dengue, AIDS | Protozoan: Malaria (Plasmodium)",
                example: "Iron deficiency causes Anemia; Iodine deficiency causes Goitre.",
                tip: "Vitamin C (Ascorbic acid) is destroyed by heating and is absent in milk."
              }
            ],
            questions: [
              {
                q: "Deficiency of which vitamin causes Scurvy (bleeding gums)?",
                options: ["Vitamin A", "Vitamin B1", "Vitamin C", "Vitamin D"],
                answer: 2,
                explanation: "Vitamin C (Ascorbic acid) deficiency causes Scurvy."
              }
            ]
          }
        ]
      }
    ]
  }
];
