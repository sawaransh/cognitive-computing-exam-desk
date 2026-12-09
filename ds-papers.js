const papers = [
  {
    "id": "ds-dec25",
    "code": "UCS548",
    "name": "EST · December 2025",
    "date": "15 December 2025",
    "max": 40,
    "pages": 4,
    "file": "UCS548_EST_O_DEC25.pdf",
    "rule": "Attempt any five of six questions. Answer all parts of a question together and justify assumptions.",
    "group": "Regular exams",
    "priority": "Regular EST"
  },
  {
    "id": "ds-est",
    "code": "UCS548",
    "name": "EST · December 2024",
    "date": "14 December 2024",
    "max": 40,
    "pages": 2,
    "file": "UCS548.PDF",
    "rule": "Attempt any five of six questions. Answer all parts of a question together and justify assumptions.",
    "group": "Regular exams",
    "priority": "Regular EST"
  }
];
const paperEntries = [
  {
    "paper": "ds-dec25",
    "number": "1(i)",
    "marks": 5,
    "page": 1,
    "topics": [
      "Regression"
    ],
    "subtopic": "Least-squares fit on Iris",
    "prompt": "Use Iris samples 1–10 in Table 1 to fit Petal.Length from Sepal.Length by least squares.",
    "links": [
      [
        "ds-6",
        1
      ]
    ]
  },
  {
    "paper": "ds-dec25",
    "number": "1(ii)",
    "marks": 3,
    "page": 1,
    "topics": [
      "Model evaluation"
    ],
    "subtopic": "Regression prediction errors",
    "prompt": "Predict Petal.Length for samples 11–15 using Q1(i). Calculate mean error, MAE, MSE and RMSE.",
    "links": [
      [
        "ds-6",
        1
      ]
    ]
  },
  {
    "paper": "ds-dec25",
    "number": "2(i)",
    "marks": 1,
    "page": 1,
    "topics": [
      "Model evaluation"
    ],
    "subtopic": "Choose an evaluation metric",
    "prompt": "Compare your fitted regression with the analyst’s model (intercept −6.714600, slope 1.760743) using samples 12–15. Select a performance metric to compare the models.",
    "links": [
      [
        "ds-6",
        1
      ]
    ]
  },
  {
    "paper": "ds-dec25",
    "number": "2(ii)",
    "marks": 2,
    "page": 1,
    "topics": [
      "Model evaluation"
    ],
    "subtopic": "Justify the evaluation metric",
    "prompt": "Compare your fitted regression with the analyst’s model (intercept −6.714600, slope 1.760743) using samples 12–15. Explain why the selected metric is suitable.",
    "links": [
      [
        "ds-6",
        1
      ]
    ]
  },
  {
    "paper": "ds-dec25",
    "number": "2(iii)",
    "marks": 5,
    "page": 1,
    "topics": [
      "Model evaluation"
    ],
    "subtopic": "Calculate both model scores",
    "prompt": "Compare your fitted regression with the analyst’s model (intercept −6.714600, slope 1.760743) using samples 12–15. Calculate the chosen metric for both regression models.",
    "links": [
      [
        "ds-6",
        1
      ]
    ]
  },
  {
    "paper": "ds-dec25",
    "number": "3(a)",
    "marks": 3,
    "page": 2,
    "topics": [
      "R programming"
    ],
    "subtopic": "Apply-family console output",
    "prompt": "Use the FinT Bank dataset to give the outputs for grouped sums with tapply, column means with lapply, and amount × frequency with mapply.",
    "links": [
      [
        "ds-note-2",
        1
      ]
    ]
  },
  {
    "paper": "ds-dec25",
    "number": "3(b)",
    "marks": 5,
    "page": 2,
    "topics": [
      "Data visualization"
    ],
    "subtopic": "Reshape and plot monthly energy use",
    "prompt": "Complete Figure 2 using base R reshape and ggplot2 to compare the three sectors across 12 months. The dataset and target figure are on page 2, with the code template on page 3.",
    "links": [
      [
        "ds-note-4",
        1
      ]
    ],
    "lastPage": 3
  },
  {
    "paper": "ds-dec25",
    "number": "4(i)",
    "marks": 1,
    "page": 3,
    "topics": [
      "Data preprocessing"
    ],
    "subtopic": "Select a missing-value technique",
    "prompt": "Choose among binning, regression and clustering. Use the Iris dataset in Table 1 on page 1.",
    "links": [
      [
        "ds-4",
        1
      ]
    ],
    "contextPage": 1
  },
  {
    "paper": "ds-dec25",
    "number": "4(ii)",
    "marks": 2,
    "page": 3,
    "topics": [
      "Data preprocessing"
    ],
    "subtopic": "Justify the missing-value technique",
    "prompt": "Explain why your selected method fits the dataset. Use the Iris dataset in Table 1 on page 1.",
    "links": [
      [
        "ds-4",
        1
      ]
    ],
    "contextPage": 1
  },
  {
    "paper": "ds-dec25",
    "number": "4(iii)",
    "marks": 2,
    "page": 3,
    "topics": [
      "Data preprocessing"
    ],
    "subtopic": "Specify the method’s inputs",
    "prompt": "Give the rule for choosing the bin size, cluster membership or regression predictors, as applicable. Use the Iris dataset in Table 1 on page 1.",
    "links": [
      [
        "ds-4",
        1
      ]
    ],
    "contextPage": 1
  },
  {
    "paper": "ds-dec25",
    "number": "4(iv)",
    "marks": 3,
    "page": 3,
    "topics": [
      "Data preprocessing"
    ],
    "subtopic": "Impute the two missing values",
    "prompt": "Use your selected technique to estimate Petal.Width for samples 9 and 12. Use the Iris dataset in Table 1 on page 1.",
    "links": [
      [
        "ds-4",
        1
      ]
    ],
    "contextPage": 1
  },
  {
    "paper": "ds-dec25",
    "number": "5",
    "marks": 8,
    "page": 4,
    "topics": [
      "Data cleaning"
    ],
    "subtopic": "Complete the R cleaning script",
    "prompt": "Use the input and expected output to correct lines 3 and 4 and complete the missing steps for handling blanks and NA, removing empty columns, dropping incomplete and duplicate rows, and detecting outliers.",
    "links": [
      [
        "ds-5",
        1
      ]
    ]
  },
  {
    "paper": "ds-dec25",
    "number": "6",
    "marks": 8,
    "page": 4,
    "topics": [
      "Big data"
    ],
    "subtopic": "Lambda versus Kappa architecture",
    "prompt": "Compare design, processing and complexity. Give a real-world use case for each architecture and justify the choice.",
    "links": [
      [
        "ds-7",
        1
      ]
    ]
  },
  {
    "paper": "ds-est",
    "number": "1",
    "marks": 8,
    "page": 1,
    "topics": [
      "Regression"
    ],
    "subtopic": "Box plots, least squares and prediction error",
    "prompt": "Explain how a box plot detects outliers. Using Table 1, fit UCS548 scores from UCS410 scores, standardize X using z-scores, predict the two missing scores and calculate the four requested error measures.",
    "links": [
      [
        "ds-4",
        1
      ],
      [
        "ds-6",
        1
      ]
    ]
  },
  {
    "paper": "ds-est",
    "number": "2",
    "marks": 8,
    "page": 1,
    "topics": [
      "Model evaluation"
    ],
    "subtopic": "Compare two flight punctuality classifiers",
    "prompt": "Use the table to build both confusion matrices, compare F1 and accuracy, and explain Type I and Type II errors in this scenario.",
    "links": [
      [
        "ds-6",
        1
      ]
    ]
  },
  {
    "paper": "ds-est",
    "number": "3",
    "marks": 8,
    "page": 1,
    "topics": [
      "Data visualization"
    ],
    "subtopic": "Choose and code four energy plots",
    "prompt": "Use ggplot2 to compare total use by month, relate temperature to total use, show the distribution of total use and track residential use. The data and prompt continue onto page 2.",
    "links": [
      [
        "ds-note-4",
        1
      ]
    ],
    "lastPage": 2
  },
  {
    "paper": "ds-est",
    "number": "4(a)",
    "marks": 5,
    "page": 2,
    "topics": [
      "Data cleaning"
    ],
    "subtopic": "Clean and subset a car dataset",
    "prompt": "Read the mtcar data, select hp, cyl, disp and gear, handle missing horsepower with the mean, apply a median filter and find the best horsepower among four-cylinder cars.",
    "links": [
      [
        "ds-5",
        1
      ]
    ]
  },
  {
    "paper": "ds-est",
    "number": "4(b)",
    "marks": 3,
    "page": 2,
    "topics": [
      "Data science foundations"
    ],
    "subtopic": "Identify the problem type",
    "prompt": "Classify each scenario as classification, clustering, regression or optimization and justify your choices.",
    "links": [
      [
        "ds-1",
        1
      ]
    ]
  },
  {
    "paper": "ds-est",
    "number": "5",
    "marks": 8,
    "page": 2,
    "topics": [
      "Data cleaning"
    ],
    "subtopic": "Clean a data frame in R",
    "prompt": "Rename columns, standardize missing values, drop empty columns and incomplete rows, remove duplicates and detect and remove outliers using a box plot.",
    "links": [
      [
        "ds-5",
        1
      ]
    ]
  },
  {
    "paper": "ds-est",
    "number": "6(a)",
    "marks": 4,
    "page": 2,
    "topics": [
      "R programming"
    ],
    "subtopic": "Compute grouped matrix column means",
    "prompt": "Generate a 12 × 5 integer matrix and a three-group factor, then use an apply-family function to return group-wise means for every column.",
    "links": [
      [
        "ds-note-2",
        1
      ]
    ]
  },
  {
    "paper": "ds-est",
    "number": "6(b)",
    "marks": 4,
    "page": 2,
    "topics": [
      "Model evaluation"
    ],
    "subtopic": "Covariance of two exam scores",
    "prompt": "Compute covariance between UCS410 and UCS548 scores using complete rows from Table 1. Interpret the sign in the context of the question.",
    "links": [
      [
        "ds-6",
        1
      ]
    ],
    "contextPage": 1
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
