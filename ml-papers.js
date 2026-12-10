const papers = [
  {
    "id": "ml-dec25",
    "code": "UML501",
    "name": "EST · December 2025",
    "date": "20 December 2025",
    "max": 60,
    "pages": 2,
    "file": "UML501_EST_O_DEC25.pdf",
    "rule": "Attempt any four questions in sequence. The scan prints Q3 twice. The first Q3 is indexed as Q2 and the second keeps Q3.",
    "group": "Regular EST",
    "priority": "Regular EST"
  },
  {
    "id": "ml-dec24",
    "code": "UML501",
    "name": "EST · December 2024",
    "date": "12 December 2024",
    "max": 50,
    "pages": 2,
    "file": "UML501.PDF",
    "rule": "Attempt any five questions in sequence. A scientific calculator is allowed.",
    "group": "Regular EST",
    "priority": "Regular EST"
  },
  {
    "id": "ml-jul26",
    "code": "UML501",
    "name": "Summer EST · July 2026",
    "date": "19 July 2026",
    "max": 40,
    "pages": 2,
    "file": "UML501_SUM_EST_E_July2026.pdf",
    "rule": "Attempt any four questions in sequence. Calculators are allowed.",
    "group": "Summer semester",
    "priority": "Summer EST"
  },
  {
    "id": "ml-jul25",
    "code": "UML501",
    "name": "Summer EST · July 2025",
    "date": "20 July 2025",
    "max": 40,
    "pages": 2,
    "file": "UML501_SUM_EST_E_July2025.pdf",
    "rule": "Attempt any five questions in sequence. State any assumptions.",
    "group": "Summer semester",
    "priority": "Summer EST"
  }
];
const paperEntries = [
  {
    "paper": "ml-dec25",
    "number": "1(a)",
    "marks": 10,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "AdaBoost weight updates and resampling",
    "prompt": "Correct the audited labels, identify misclassifications, compute the weak learner weight and updated sample weights, then use the given random numbers to resample.",
    "links": [
      [
        "ml-04-05",
        4
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "1(b)",
    "marks": 5,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Model evaluation"
    ],
    "subtopic": "Bias and variance trade-offs",
    "prompt": "State how regularization, a larger K, more hidden units, dropout and removal of non-support vectors affect bias and variance.",
    "links": [
      [
        "ml-04-07",
        6
      ],
      [
        "ml-07-03",
        29
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "2(a)",
    "marks": 8,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "SVM margin and slack",
    "prompt": "Use the given weights, bias and test point to find the margin, assess separation and report the slack and the point’s position. This is the first block printed as Q3.",
    "links": [
      [
        "ml-04-08",
        9
      ],
      [
        "ml-04-08",
        16
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "2(b)",
    "marks": 7,
    "page": 1,
    "lastPage": 2,
    "topics": [
      "Association Rule Learning"
    ],
    "subtopic": "Support, confidence and lift from a contingency table",
    "prompt": "Use the hamburger and hot dog sales table to evaluate both association rules and illustrate why lift can matter more than confidence. This is the first block printed as Q3.",
    "links": [
      [
        "ml-06-01",
        10
      ],
      [
        "ml-06-01",
        13
      ],
      [
        "ml-06-01",
        17
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "3(a)",
    "marks": 10,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Artificial Neural Networks"
    ],
    "subtopic": "One forward and backward pass",
    "prompt": "Use the supplied sigmoid network, target and learning rate to show one iteration of forward propagation and backpropagation.",
    "links": [
      [
        "ml-07-02",
        21
      ],
      [
        "ml-07-03",
        3
      ],
      [
        "ml-07-04",
        1
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "3(b)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Data Preprocessing"
    ],
    "subtopic": "Cross-validation and bootstrap",
    "prompt": "Explain K-fold cross-validation and bootstrap sampling with an example of each.",
    "links": [
      [
        "ml-02-04",
        10
      ],
      [
        "ml-02-04",
        13
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "4(a)",
    "marks": 10,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Clustering"
    ],
    "subtopic": "DBSCAN neighbourhoods and clusters",
    "prompt": "For points A–H with Eps 2.5 and MinPts 3, show intermediate calculations, classify core, border and noise points, and state the clusters.",
    "links": [
      [
        "ml-05-04",
        9
      ],
      [
        "ml-05-04",
        25
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "4(b)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Classification"
    ],
    "subtopic": "Multiclass speech-emotion metrics",
    "prompt": "Construct the confusion matrix from the given counts and constraints, calculate the requested precision and recall measures, and justify which class performs worst.",
    "links": [
      [
        "ml-04-10",
        15
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "5(a)",
    "marks": 8,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Classification"
    ],
    "subtopic": "Regularized logistic regression update",
    "prompt": "Compute both probabilities, derive the L2-regularized gradients with an unpenalized intercept, then update all three coefficients once.",
    "links": [
      [
        "ml-04-01",
        21
      ],
      [
        "ml-04-01",
        28
      ]
    ]
  },
  {
    "paper": "ml-dec25",
    "number": "5(b)",
    "marks": 7,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Data Preprocessing"
    ],
    "subtopic": "Filter, wrapper and embedded selection",
    "prompt": "Compare the three feature-selection approaches.",
    "links": [
      [
        "ml-02-03",
        12
      ],
      [
        "ml-02-03",
        13
      ],
      [
        "ml-02-03",
        14
      ],
      [
        "ml-02-03",
        15
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "1",
    "marks": 10,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Association Rule Learning"
    ],
    "subtopic": "Apriori itemsets and strong rules",
    "prompt": "Define support, confidence and lift. Generate and prune candidates at 40% support, then derive all rules meeting 75% confidence.",
    "links": [
      [
        "ml-06-01",
        10
      ],
      [
        "ml-06-01",
        13
      ],
      [
        "ml-06-01",
        17
      ],
      [
        "ml-06-02",
        8
      ],
      [
        "ml-06-02",
        23
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "2(i)",
    "marks": 2.5,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "Quadratic-kernel SVM with very large C",
    "prompt": "Sketch the expected boundary on the given noisy dataset for very large C and justify it.",
    "links": [
      [
        "ml-04-08",
        15
      ],
      [
        "ml-04-09",
        9
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "2(ii)",
    "marks": 2.5,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "Quadratic-kernel SVM with very small C",
    "prompt": "Sketch and justify the expected boundary as C approaches zero.",
    "links": [
      [
        "ml-04-08",
        15
      ],
      [
        "ml-04-09",
        9
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "2(iii)",
    "marks": 2.5,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "SVM generalization with noisy observations",
    "prompt": "Compare the two penalty settings and explain which is more likely to generalize on the noisy data.",
    "links": [
      [
        "ml-04-08",
        15
      ],
      [
        "ml-04-08",
        16
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "2(iv)",
    "marks": 2.5,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "Point that leaves an SVM boundary unchanged",
    "prompt": "Draw a new point that would leave the large-C boundary unchanged and explain why.",
    "links": [
      [
        "ml-04-08",
        9
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "3(a)",
    "marks": 6,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Data Preprocessing"
    ],
    "subtopic": "Principal component from six points",
    "prompt": "Compute the principal component of the supplied two-dimensional observations using PCA.",
    "links": [
      [
        "ml-02-03",
        18
      ],
      [
        "ml-02-03",
        26
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "3(b)",
    "marks": 4,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Data Preprocessing"
    ],
    "subtopic": "K-fold cross-validation",
    "prompt": "Explain K-fold cross-validation using a suitable example.",
    "links": [
      [
        "ml-02-04",
        10
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "4(i)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Regression"
    ],
    "subtopic": "Matrix least-squares cost",
    "prompt": "Derive the multiple-regression cost function from E = Y − Xβ.",
    "links": [
      [
        "ml-03-01",
        20
      ],
      [
        "ml-03-01",
        21
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "4(ii)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Regression"
    ],
    "subtopic": "Optimal multiple-regression coefficients",
    "prompt": "Derive the normal equations and the least-squares coefficient expression.",
    "links": [
      [
        "ml-03-01",
        22
      ],
      [
        "ml-03-01",
        23
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "5",
    "marks": 10,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Classification"
    ],
    "subtopic": "Binary CART tree for car profitability",
    "prompt": "Compare the prescribed binary splits and calculate the root and level-one features. Draw the labelled intermediate trees.",
    "links": [
      [
        "ml-04-04",
        6
      ],
      [
        "ml-04-04",
        14
      ],
      [
        "ml-04-04",
        29
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "6(a)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Clustering"
    ],
    "subtopic": "Single-linkage clustering",
    "prompt": "Apply single linkage to five one-dimensional points, show the merge order and draw the dendrogram.",
    "links": [
      [
        "ml-05-03",
        6
      ],
      [
        "ml-05-03",
        16
      ]
    ]
  },
  {
    "paper": "ml-dec24",
    "number": "6(b)",
    "marks": 5,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Artificial Neural Networks"
    ],
    "subtopic": "Feed-forward outputs for binary inputs",
    "prompt": "Use the weights and printed activation to calculate both network outputs for all four binary patterns.",
    "links": [
      [
        "ml-07-01",
        7
      ],
      [
        "ml-07-02",
        16
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "1(a)",
    "marks": 6,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "KNN classification and choice of K",
    "prompt": "Write KNN pseudocode and compare low and high K values in a table.",
    "links": [
      [
        "ml-04-07",
        5
      ],
      [
        "ml-04-07",
        6
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "1(b)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Model evaluation"
    ],
    "subtopic": "Bias, variance and ensembles",
    "prompt": "Define bias and variance, explain the trade-off and describe how ensemble learning helps.",
    "links": [
      [
        "ml-04-05",
        4
      ],
      [
        "ml-04-05",
        10
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "2",
    "marks": 10,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Data Preprocessing"
    ],
    "subtopic": "TF, IDF and TF-IDF",
    "prompt": "Compute TF, IDF and TF-IDF across the three sample documents in a single table.",
    "links": [
      [
        "ml-02-02",
        26
      ],
      [
        "ml-02-02",
        27
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "3(a)",
    "marks": 6,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "Logistic sigmoid derivative",
    "prompt": "Use the chain rule to derive the partial derivative with respect to θ₁ in terms of the hypothesis and x₁.",
    "links": [
      [
        "ml-04-01",
        10
      ],
      [
        "ml-04-01",
        22
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "3(b)",
    "marks": 4,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Classification"
    ],
    "subtopic": "Bagging versus boosting",
    "prompt": "Compare the ensemble approaches in a table with at least four differences.",
    "links": [
      [
        "ml-04-05",
        6
      ],
      [
        "ml-04-05",
        10
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "4(a)",
    "marks": 6,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Artificial Neural Networks"
    ],
    "subtopic": "Sigmoid outputs and squared error",
    "prompt": "Use the diagram to compute the two output activations and total SSE for targets 0.6 and 0.1.",
    "links": [
      [
        "ml-07-02",
        16
      ],
      [
        "ml-07-03",
        13
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "4(b)",
    "marks": 4,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Artificial Neural Networks"
    ],
    "subtopic": "Perceptron versus multilayer perceptron",
    "prompt": "Compare architecture, boundaries, activations, learning capability and typical applications.",
    "links": [
      [
        "ml-07-01",
        22
      ],
      [
        "ml-07-02",
        4
      ],
      [
        "ml-07-02",
        15
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "5(a)",
    "marks": 4,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Data Preprocessing"
    ],
    "subtopic": "Min-max and mean normalization",
    "prompt": "Explain the purpose of transformation and work through numerical examples of min-max and mean normalization.",
    "links": [
      [
        "ml-02-02",
        7
      ],
      [
        "ml-02-02",
        8
      ]
    ]
  },
  {
    "paper": "ml-jul26",
    "number": "5(b)",
    "marks": 6,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Artificial Neural Networks"
    ],
    "subtopic": "Sigmoid and tanh versus a linear activation",
    "prompt": "Give each function and output range, then explain why hidden layers use nonlinear activations.",
    "links": [
      [
        "ml-07-02",
        6
      ],
      [
        "ml-07-02",
        7
      ],
      [
        "ml-07-02",
        8
      ]
    ]
  },
  {
    "paper": "ml-jul25",
    "number": "1(a)",
    "marks": 2,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Association Rule Learning"
    ],
    "subtopic": "Support and confidence definitions",
    "prompt": "Explain support and confidence with an example.",
    "links": [
      [
        "ml-06-01",
        10
      ],
      [
        "ml-06-01",
        13
      ]
    ]
  },
  {
    "paper": "ml-jul25",
    "number": "1(b)",
    "marks": 6,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Association Rule Learning"
    ],
    "subtopic": "Naïve frequent itemsets and rules",
    "prompt": "For the nine transactions, enumerate frequent itemsets using support count 3. List rules, flag those with confidence at least 50%, and sort them by confidence.",
    "links": [
      [
        "ml-06-01",
        18
      ],
      [
        "ml-06-01",
        20
      ],
      [
        "ml-06-01",
        22
      ]
    ]
  },
  {
    "paper": "ml-jul25",
    "number": "2",
    "marks": 8,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Classification"
    ],
    "subtopic": "Information-gain tree for transport mode",
    "prompt": "Build the decision tree, derive rules and classify the new record with the supplied attributes.",
    "links": [
      [
        "ml-04-02",
        10
      ],
      [
        "ml-04-02",
        13
      ],
      [
        "ml-04-02",
        30
      ]
    ]
  },
  {
    "paper": "ml-jul25",
    "number": "3(a)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Clustering"
    ],
    "subtopic": "K-means and choosing K",
    "prompt": "Explain the K-means iteration with an example and show one method to choose K.",
    "links": [
      [
        "ml-05-02",
        5
      ],
      [
        "ml-05-02",
        12
      ]
    ]
  },
  {
    "paper": "ml-jul25",
    "number": "3(b)",
    "marks": 4,
    "page": 1,
    "lastPage": 1,
    "topics": [
      "Clustering"
    ],
    "subtopic": "Complete-linkage clustering",
    "prompt": "Cluster the five records using the given distance matrix and draw the dendrogram with its merge order.",
    "links": [
      [
        "ml-05-03",
        7
      ],
      [
        "ml-05-03",
        16
      ]
    ]
  },
  {
    "paper": "ml-jul25",
    "number": "4",
    "marks": 8,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Classification"
    ],
    "subtopic": "Hospital readmission logistic regression",
    "prompt": "Compute the requested readmission probability, the minimum medication count for 90% probability, and training accuracy.",
    "links": [
      [
        "ml-04-01",
        10
      ],
      [
        "ml-04-01",
        12
      ],
      [
        "ml-04-10",
        6
      ]
    ]
  },
  {
    "paper": "ml-jul25",
    "number": "5",
    "marks": 8,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Regression"
    ],
    "subtopic": "Gradient descent for ridge regression",
    "prompt": "Explain regularization and derive the ridge gradient updates for multiple linear regression, including coefficient shrinkage.",
    "links": [
      [
        "ml-03-02",
        19
      ],
      [
        "ml-04-01",
        27
      ]
    ]
  },
  {
    "paper": "ml-jul25",
    "number": "6",
    "marks": 8,
    "page": 2,
    "lastPage": 2,
    "topics": [
      "Artificial Neural Networks"
    ],
    "subtopic": "Forward pass and updates for W7 and W8",
    "prompt": "Calculate the hidden and output activations, total output error, and updated weights W7 and W8 from the supplied network diagram.",
    "links": [
      [
        "ml-07-02",
        21
      ],
      [
        "ml-07-03",
        14
      ],
      [
        "ml-07-04",
        1
      ]
    ]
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
