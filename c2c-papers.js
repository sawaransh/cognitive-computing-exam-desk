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
    "links": [],
    "contextPage": 1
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
    "links": [],
    "contextPage": 1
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
    "links": [],
    "contextPage": 1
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
    "links": [],
    "contextPage": 1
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
    "links": [],
    "contextPage": 1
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
    "links": [],
    "contextPage": 2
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
    "links": [],
    "contextPage": 2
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
    "links": [],
    "contextPage": 2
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
    "links": [],
    "contextPage": 2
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
    "links": [],
    "contextPage": 2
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
    "links": [],
    "contextPage": 3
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
    "links": [],
    "contextPage": 3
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
    "links": [],
    "contextPage": 3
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
    "links": []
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
    "links": []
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
    "links": []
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
    "links": []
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
    "links": []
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
    "links": []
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
    "links": []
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
    "links": [],
    "contextPage": 5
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
    "links": [],
    "contextPage": 5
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
    "links": [],
    "contextPage": 5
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
    "links": [],
    "contextPage": 5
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
    "links": [],
    "contextPage": 5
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
    "links": [],
    "contextPage": 6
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
    "links": [],
    "contextPage": 6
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
    "links": [],
    "contextPage": 6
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
    "links": [],
    "contextPage": 6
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
    "links": [],
    "contextPage": 6
  }
];
const questions = paperEntries.map((entry,order)=>({
  ...entry, order, id:entry.paper+'-'+entry.number,
  paper:papers.find(p=>p.id === entry.paper), lastPage:entry.lastPage || entry.page,
  data:'', refs:[]
}));
const solutions = {};
const traceFactories = {};
const slideReferences = {};
const questionLectureSlides = Object.fromEntries(questions.map(q=>[q.id,q.links.map(([deck,page])=>{
  const key = deck+'-'+page;
  slideReferences[key] = [deck,page,lectureCatalog.find(item=>item.id === deck).title];
  return key;
})]));
