const papers = [
  {
    "id": "c2c-dec25",
    "code": "UTD004",
    "name": "EST · December 2025",
    "date": "9 December 2025",
    "max": 50,
    "pages": 8,
    "file": "UTD004_EST_O_DEC25.pdf",
    "rule": "The cover lists 50 marks and 35 MCQs. The supplied scan shows Q1–Q30 (40 marks) and the setup for the final cash-flow case.",
    "group": "Regular exams",
    "priority": "Regular EST"
  }
];
const paperEntries = [
  {
    "paper": "c2c-dec25",
    "number": "1",
    "marks": 1,
    "page": 2,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Pass rate at institute T",
    "prompt": "What percentage of candidates passed the Exam from institute T out of the total number of candidates enrolled from the same institute?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 1,
    "answer": "<p><strong>C. 75%</strong></p><ol><li>Enrolled from T = 8% of 8,550 = 684. Passed from T = 9% of 5,700 = 513.</li><li>Divide the two counts: 513/684 × 100 = 75%.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "2",
    "marks": 1,
    "page": 2,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Highest institute pass rate",
    "prompt": "Which institute has the highest percentage of candidates passed to the candidates enrolled?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 1,
    "answer": "<p><strong>B. Institute R</strong></p><ol><li>Pass rate for each institute is (share of passes ÷ share of enrolments) × (5,700/8,550). Compare pass-share/enrolment-share since the last factor is common.</li><li>For Q, R, V and T the ratios are 17/15, 13/10, 15/12 and 9/8 respectively. R has the largest ratio, giving 86.67%.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "3",
    "marks": 1,
    "page": 2,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Compare passing totals across institutes",
    "prompt": "The number of candidates passed from institutes S and P together exceeds the number of candidates enrolled from institutes T and R together by:",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 1,
    "answer": "<p><strong>C. 399 candidates</strong></p><ol><li>Passed from S + P = (16% + 18%) × 5,700 = 1,938.</li><li>Enrolled from T + R = (8% + 10%) × 8,550 = 1,539. Difference = 1,938 − 1,539 = 399.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "4",
    "marks": 1,
    "page": 2,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Combined pass rate for Q and R",
    "prompt": "What is the percentage of candidates passed to the candidates enrolled for institutes Q and R together?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 1,
    "answer": "<p><strong>B. 80%</strong></p><ol><li>Passed from Q + R = (17% + 13%) × 5,700 = 1,710.</li><li>Enrolled from Q + R = (15% + 10%) × 8,550 = 2,137.5 using the chart percentages. Rate = 1,710/2,137.5 = 80%.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "5",
    "marks": 1,
    "page": 2,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Pass-to-enrolment ratio for P",
    "prompt": "What is the ratio of candidates passed to the candidates enrolled from institute P?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 1,
    "answer": "<p><strong>C. 6 : 11</strong></p><ol><li>Passed from P = 18% × 5,700 = 1,026. Enrolled from P = 22% × 8,550 = 1,881.</li><li>Reduce 1,026 : 1,881 by dividing both terms by 171.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "6",
    "marks": 1,
    "page": 3,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "FDI investment ratio",
    "prompt": "What was the ratio of investment in 1997 over the investment in 1992 ?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 2,
    "answer": "<p><strong>A. 5.50</strong></p><ol><li>Read the 1997 and 1992 values as 31.36 and 5.70. Divide 31.36 by 5.70 to get 5.5018, or 5.50 to two decimals.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "7",
    "marks": 1,
    "page": 3,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Absolute FDI difference",
    "prompt": "What was absolute difference in the FDI to India in between 1996 and 1997 ?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 2,
    "answer": "<p><strong>B. 7.13</strong></p><ol><li>Read 31.36 for 1997 and 24.23 for 1996. The absolute difference is |31.36 − 24.23| = 7.13.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "8",
    "marks": 1,
    "page": 3,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Proportional OPEC investment",
    "prompt": "If India FDI from OPEC countries was proportionately the same in 1992 and 1997 as the total FDI from all over the world and if the FDI in 1992 from the OPEC countries was Euro 2 million. What was the amount of FDI from the OPEC countries in 1997 ?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 2,
    "answer": "<p><strong>A. €11 million</strong></p><ol><li>The OPEC share stays the same, so its investment changes by the total-FDI multiplier.</li><li>Multiply €2 million by 31.36/5.70 to get approximately €11.00 million.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "9",
    "marks": 1,
    "page": 3,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Highest year-on-year FDI growth",
    "prompt": "Which year exhibited the highest growth in FDI in India over the period shown ?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 2,
    "answer": "<p><strong>D. 1996</strong></p><ol><li>Subtract each previous year’s FDI from the current year’s. From 1993 through 1997, the changes are +4.45, +2.01, −1.94, +14.01 and +7.13.</li><li>The largest rise was 1995 → 1996. It was also the largest percentage increase (14.01/10.22 ≈ 137.1%).</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "10",
    "marks": 1,
    "page": 3,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Total FDI",
    "prompt": "What was India's total FDI for the period shown in the figure ?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 2,
    "answer": "<p><strong>A. 93.82</strong></p><ol><li>Add the six bars: 5.70 + 10.15 + 12.16 + 10.22 + 24.23 + 31.36 = 93.82.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "11",
    "marks": 1,
    "page": 4,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Years with exports above imports",
    "prompt": "In how many of the given years were the exports more than the imports for Company A?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 3,
    "answer": "<p><strong>B. Three years</strong></p><ol><li>Exports exceed imports when E/I > 1. Company A’s ratios from 1995 to 2000 are 1.75, 1.50, 1.75, 0.75, 0.75 and 1.00.</li><li>Count 1995, 1996 and 1997. In 2000 exports equal imports.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "12",
    "marks": 1,
    "page": 4,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Effect of higher imports",
    "prompt": "If the imports of Company A in 1997 were increased by 40 percent, what would be the ratio of exports to the increased imports?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 3,
    "answer": "<p><strong>B. 1.25</strong></p><ol><li>In 1997, Company A has E = 1.75I. A 40% increase gives new imports of 1.40I.</li><li>Holding exports fixed, E/new imports = 1.75I/1.40I = 1.25.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "13",
    "marks": 1,
    "page": 4,
    "topics": [
      "Data interpretation"
    ],
    "subtopic": "Largest export–import difference",
    "prompt": "In which year(s) was the difference between imports and exports of Company B the maximum?",
    "links": [
      [
        "c2c-case-study",
        5
      ]
    ],
    "contextPage": 3,
    "answer": "<p><strong>D. Cannot be determined</strong></p><ol><li>The graph gives E/I, so it determines only the difference as a proportion of imports.</li><li>The absolute difference is |E − I| = I × |E/I − 1|. Annual import values are required to compare the money differences.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "14",
    "marks": 1,
    "page": 4,
    "topics": [
      "Number sequences"
    ],
    "subtopic": "Find the missing terms",
    "prompt": "Select the missing numbers in the following sequence 3, 6, 24, 30, 63, 72, ?, ?, 195, 210",
    "links": [],
    "answer": "<p><strong>B. 120, 132</strong></p><ol><li>Take odd positions: 3, 24, 63, ?, 195. The successive differences grow by 18: 21, 39, 57, 75. Therefore 63 + 57 = 120.</li><li>Take even positions: 6, 30, 72, ?, 210. The differences are 24, 42, 60, 78, so 72 + 60 = 132.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "15",
    "marks": 1,
    "page": 4,
    "topics": [
      "Number sequences"
    ],
    "subtopic": "Find the next term",
    "prompt": "Look at this series: 22, 21, 23, 22, 24, 23, ... What number should come next?",
    "links": [],
    "answer": "<p><strong>C. 25</strong></p><ol><li>The steps alternate −1, +2: 22 → 21 → 23 → 22 → 24 → 23. The next step is +2, giving 25.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "16",
    "marks": 1,
    "page": 4,
    "topics": [
      "Logical reasoning"
    ],
    "subtopic": "Decode a word from a sentence",
    "prompt": "In a certain code language, 'po ki top ma' means 'Usha is playing cards'; 'Kop ja ki ma' means 'Asha is playing tennis'; `ki top sop ho' means 'they are playing football'; and 'po sur kop' means 'cards and tennis'. Which word in this language means 'Asha'?",
    "links": [],
    "answer": "<p><strong>A. ja</strong></p><ol><li>The first two sentences share “is playing,” so ki and ma encode those two words in some order.</li><li>The phrase “cards and tennis” includes kop, and kop is the term shared with the Asha sentence for “tennis.” That leaves ja for Asha.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "17",
    "marks": 1,
    "page": 4,
    "topics": [
      "Logical reasoning"
    ],
    "subtopic": "Ship displacement",
    "prompt": "After drifting 40 km north, 28 km northwest, 36 km west, 52 km south and 29 km southeast, in which direction is the ship from its starting position?",
    "links": [],
    "answer": "<p><strong>A. South-West</strong></p><ol><li>Take east and north as positive. Divide the two diagonal runs into equal components using cos 45° = sin 45° = 1/√2.</li><li>East–west displacement = −28/√2 − 36 + 29/√2 ≈ −35.29 km (west). North–south displacement = 40 + 28/√2 − 52 − 29/√2 ≈ −12.71 km (south).</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "18",
    "marks": 1,
    "page": 5,
    "topics": [
      "Logical reasoning"
    ],
    "subtopic": "Row arrangement facing south",
    "prompt": "Five friends A, B, C, D and E are standing in a row facing south but not necessarily in the same order. Only B is between A and E, C is immediate right to E and, D is immediate left to A. On the basis of above information, which of the following statements is definitely true?",
    "links": [],
    "answer": "<p><strong>D. D is third to the left of E</strong></p><ol><li>Write positions from the friends’ right toward their left: C, E, B, A, D. This puts C immediately to E’s right, B between E and A, and D immediately to A’s left.</li><li>The reversed A–B–E arrangement cannot fit both C and D into distinct adjacent positions. Counting left from E gives B first, A second, D third.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "19",
    "marks": 1,
    "page": 5,
    "topics": [
      "Logical reasoning"
    ],
    "subtopic": "Three-generation family relationships",
    "prompt": "There are seven members, P, Q., R, S, T, U and V in a family. There is no single parent. There are three generations in a family. S's only brother's mother's mother's only brother is Q. U is the only son-in-law of T. Gender of P and V is same. V is unmarried. Gender of R and S is same. How is T related to Q's niece?",
    "links": [],
    "answer": "<p><strong>A. Mother</strong></p><ol><li>Q is the brother of S’s maternal grandmother. In the three-generation family, Q’s niece is the maternal grandmother’s daughter, S’s mother. U is that daughter’s husband and T’s son-in-law.</li><li>If T were the maternal grandfather, the three unassigned roles would be grandmother, mother and S’s brother. V is unmarried, so V would have to be the brother. P has the same gender as V and could fill neither remaining role. Thus T is the maternal grandmother and is the niece’s mother.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "20",
    "marks": 1,
    "page": 5,
    "topics": [
      "Logical reasoning"
    ],
    "subtopic": "Identify a married couple",
    "prompt": "In a family of six persons A, B, C, D, E and F there are two married couples. D is grandmother of A and mother of B. C is wife of B and mother of F. F is the granddaughter of E. Who among the following is one of the couples?",
    "links": [],
    "answer": "<p><strong>B. D and E</strong></p><ol><li>B and C are married, and their child F is E’s granddaughter. D is B’s mother.</li><li>A and F are in the youngest generation, so the other married pair in this six-person family is D and E.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "21",
    "marks": 2,
    "page": 6,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Variable cost per litre",
    "prompt": "What is the total variable cost per litre for the new paint?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 5,
    "answer": "<p><strong>C. ₹400 per litre</strong></p><ol><li>Additional variable cost = ₹10,000/100 = ₹100 per litre. Add this to the baseline production cost of ₹300 per litre.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "22",
    "marks": 2,
    "page": 6,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Fixed-cost recovery per litre",
    "prompt": "How much fixed cost recovery per litre is required to recover the R&D expenditure?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ],
      [
        "c2c-case-study",
        8
      ]
    ],
    "contextPage": 5,
    "answer": "<p><strong>B. ₹200 per litre</strong></p><ol><li>Allocate the R&D expenditure over the target volume. ₹1,00,00,000/50,000 = ₹200 per litre.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "23",
    "marks": 2,
    "page": 6,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Value-based price ceiling",
    "prompt": "Based on value-based pricing (2x multiplier), what is the maximum price that can be charged?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 5,
    "answer": "<p><strong>C. ₹700 per litre</strong></p><ol><li>Use the case’s willingness-to-pay multiplier of 2× on ₹350 per litre. The resulting value-based ceiling is ₹700.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "24",
    "marks": 2,
    "page": 6,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Competitor-equivalent price",
    "prompt": "Using the competitor-equivalent logic, what is the approximate benchmark price for the new paint?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 5,
    "answer": "<p><strong>D. ₹1,100 per litre</strong></p><ol><li>Equivalent durability takes three applications of ordinary paint: 3 × ₹350 = ₹1,050.</li><li>Add the labour for the two additional applications: 2 × ₹25 = ₹50. The benchmark is ₹1,100.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "25",
    "marks": 2,
    "page": 6,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Recommended paint price",
    "prompt": "What is the recommended price per litre for the new paint based on the final analysis?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 5,
    "answer": "<p><strong>C. ₹675 per litre</strong></p><ol><li>The cost floor is ₹400 variable cost + ₹200 R&D recovery = ₹600. The value ceiling in the case is ₹700.</li><li>The recommendation provided by the case is ₹675, leaving ₹75 per litre after the stated cost recovery.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "26",
    "marks": 2,
    "page": 7,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Monthly equipment depreciation",
    "prompt": "What is the monthly depreciation cost for weight-training machines?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 6,
    "answer": "<p><strong>B. ₹5,000 per month</strong></p><ol><li>Weight-training equipment costs 24 × ₹40,000 = ₹9,60,000. Its useful life is 16 × 12 = 192 months.</li><li>Monthly depreciation on the case’s straight-line, zero-salvage assumptions is ₹9,60,000/192 = ₹5,000.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "27",
    "marks": 2,
    "page": 7,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Monthly operating expenditure",
    "prompt": "What is the total monthly operating expenditure of the gym?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 6,
    "answer": "<p><strong>B. ₹1,20,000 per month</strong></p><ol><li>Add the monthly depreciation for treadmills and cycles (₹1,200), weight-training equipment (₹5,000), and dumbbells and plates (₹500).</li><li>Add other running costs of ₹1,13,300. Total = ₹6,700 + ₹1,13,300 = ₹1,20,000.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "28",
    "marks": 2,
    "page": 7,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Expected subscriptions",
    "prompt": "Based on the survey, how many students are expected to subscribe?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 6,
    "answer": "<p><strong>C. 80 students</strong></p><ol><li>Use the survey estimate stated under Expected Subscriptions. This is the volume used to calculate the cost-based fee.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "29",
    "marks": 2,
    "page": 8,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Cost-based subscription fee",
    "prompt": "What is the cost-based monthly subscription fee?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 6,
    "answer": "<p><strong>B. ₹1,500 per month</strong></p><ol><li>Divide total monthly costs by expected subscribers: ₹1,20,000/80 = ₹1,500 per subscriber. This is the break-even fee at the estimated volume.</li></ol>"
  },
  {
    "paper": "c2c-dec25",
    "number": "30",
    "marks": 2,
    "page": 8,
    "topics": [
      "Pricing case studies"
    ],
    "subtopic": "Recommended subscription price",
    "prompt": "What is the final recommended subscription price per month, considering value and competitor comparisons?",
    "links": [
      [
        "c2c-market-capitalisation",
        11
      ],
      [
        "c2c-market-capitalisation",
        12
      ]
    ],
    "contextPage": 6,
    "answer": "<p><strong>C. ₹2,000 per month</strong></p><ol><li>The case gives a break-even fee of ₹1,500 and a value ceiling of ₹4,000 − ₹1,000 = ₹3,000.</li><li>The competitor charges ₹1,800. Add the low end of the ₹200–₹300 premium for the improved features: ₹1,800 + ₹200 = ₹2,000.</li></ol>"
  }
];
const questions = paperEntries.map((entry,order)=>({
  ...entry, order, id:entry.paper+'-'+entry.number,
  paper:papers.find(p=>p.id === entry.paper), lastPage:entry.lastPage || entry.page,
  data:'', refs:[]
}));
const solutions = Object.fromEntries(questions.map(q=>[q.id,q.answer]));
const traceFactories = {};
const slideReferences = {};
const questionLectureSlides = Object.fromEntries(questions.map(q=>[q.id,q.links.map(([deck,page])=>{
  const key = deck+'-'+page;
  slideReferences[key] = [deck,page,lectureCatalog.find(item=>item.id === deck).title];
  return key;
})]));
