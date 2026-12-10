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
        "ml-02-04",
        13
      ],
      [
        "ml-04-05",
        10
      ]
    ],
    "trace": [
      {
        "title": "Correct labels and identify errors",
        "description": "Flip the three audited labels. The error weight becomes 0.25.",
        "headers": [
          "ID",
          "Corrected y",
          "h₁(x)",
          "Wrong?",
          "Initial"
        ],
        "rows": [
          [
            1,
            1,
            1,
            "No",
            "0.05"
          ],
          [
            2,
            1,
            -1,
            "Yes",
            "0.1"
          ],
          [
            3,
            1,
            -1,
            "Yes",
            "0.1"
          ],
          [
            4,
            1,
            1,
            "No",
            "0.15"
          ],
          [
            5,
            1,
            1,
            "No",
            "0.05"
          ],
          [
            6,
            1,
            -1,
            "Yes",
            "0.05"
          ],
          [
            7,
            -1,
            -1,
            "No",
            "0.1"
          ],
          [
            8,
            1,
            1,
            "No",
            "0.2"
          ],
          [
            9,
            1,
            1,
            "No",
            "0.1"
          ],
          [
            10,
            -1,
            -1,
            "No",
            "0.1"
          ]
        ],
        "lists": []
      },
      {
        "title": "Apply the learner weight",
        "description": "Multiply each initial weight by exp(−α₁yᵢh₁(xᵢ)).",
        "headers": [
          "ID",
          "Corrected y",
          "h₁(x)",
          "Wrong?",
          "Initial",
          "Unnormalized"
        ],
        "rows": [
          [
            1,
            1,
            1,
            "No",
            "0.05",
            "0.028868"
          ],
          [
            2,
            1,
            -1,
            "Yes",
            "0.1",
            "0.173205"
          ],
          [
            3,
            1,
            -1,
            "Yes",
            "0.1",
            "0.173205"
          ],
          [
            4,
            1,
            1,
            "No",
            "0.15",
            "0.086603"
          ],
          [
            5,
            1,
            1,
            "No",
            "0.05",
            "0.028868"
          ],
          [
            6,
            1,
            -1,
            "Yes",
            "0.05",
            "0.086603"
          ],
          [
            7,
            -1,
            -1,
            "No",
            "0.1",
            "0.057735"
          ],
          [
            8,
            1,
            1,
            "No",
            "0.2",
            "0.11547"
          ],
          [
            9,
            1,
            1,
            "No",
            "0.1",
            "0.057735"
          ],
          [
            10,
            -1,
            -1,
            "No",
            "0.1",
            "0.057735"
          ]
        ],
        "lists": []
      },
      {
        "title": "Normalize and accumulate",
        "description": "Divide by Z, then add the normalized weights in ID order.",
        "headers": [
          "ID",
          "Corrected y",
          "h₁(x)",
          "Wrong?",
          "Initial",
          "Unnormalized",
          "Normalized",
          "CDF"
        ],
        "rows": [
          [
            1,
            1,
            1,
            "No",
            "0.05",
            "0.028868",
            "0.033333",
            "0.033333"
          ],
          [
            2,
            1,
            -1,
            "Yes",
            "0.1",
            "0.173205",
            "0.2",
            "0.233333"
          ],
          [
            3,
            1,
            -1,
            "Yes",
            "0.1",
            "0.173205",
            "0.2",
            "0.433333"
          ],
          [
            4,
            1,
            1,
            "No",
            "0.15",
            "0.086603",
            "0.1",
            "0.533333"
          ],
          [
            5,
            1,
            1,
            "No",
            "0.05",
            "0.028868",
            "0.033333",
            "0.566667"
          ],
          [
            6,
            1,
            -1,
            "Yes",
            "0.05",
            "0.086603",
            "0.1",
            "0.666667"
          ],
          [
            7,
            -1,
            -1,
            "No",
            "0.1",
            "0.057735",
            "0.066667",
            "0.733333"
          ],
          [
            8,
            1,
            1,
            "No",
            "0.2",
            "0.11547",
            "0.133333",
            "0.866667"
          ],
          [
            9,
            1,
            1,
            "No",
            "0.1",
            "0.057735",
            "0.066667",
            "0.933333"
          ],
          [
            10,
            -1,
            -1,
            "No",
            "0.1",
            "0.057735",
            "0.066667",
            "1"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 1",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 2",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 3",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.2",
            2,
            "[0.033333, 0.233333)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 4",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.2",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.35",
            3,
            "[0.233333, 0.433333)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 5",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.2",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.35",
            3,
            "[0.233333, 0.433333)"
          ],
          [
            "0.55",
            5,
            "[0.533333, 0.566667)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 6",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.2",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.35",
            3,
            "[0.233333, 0.433333)"
          ],
          [
            "0.55",
            5,
            "[0.533333, 0.566667)"
          ],
          [
            "0.6",
            6,
            "[0.566667, 0.666667)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 7",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.2",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.35",
            3,
            "[0.233333, 0.433333)"
          ],
          [
            "0.55",
            5,
            "[0.533333, 0.566667)"
          ],
          [
            "0.6",
            6,
            "[0.566667, 0.666667)"
          ],
          [
            "0.7",
            7,
            "[0.666667, 0.733333)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 8",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.2",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.35",
            3,
            "[0.233333, 0.433333)"
          ],
          [
            "0.55",
            5,
            "[0.533333, 0.566667)"
          ],
          [
            "0.6",
            6,
            "[0.566667, 0.666667)"
          ],
          [
            "0.7",
            7,
            "[0.666667, 0.733333)"
          ],
          [
            "0.8",
            8,
            "[0.733333, 0.866667)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 9",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.2",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.35",
            3,
            "[0.233333, 0.433333)"
          ],
          [
            "0.55",
            5,
            "[0.533333, 0.566667)"
          ],
          [
            "0.6",
            6,
            "[0.566667, 0.666667)"
          ],
          [
            "0.7",
            7,
            "[0.666667, 0.733333)"
          ],
          [
            "0.8",
            8,
            "[0.733333, 0.866667)"
          ],
          [
            "0.9",
            9,
            "[0.866667, 0.933333)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Resample with draw 10",
        "description": "Select the half-open CDF interval containing the draw.",
        "headers": [
          "Draw",
          "Selected ID",
          "CDF interval"
        ],
        "rows": [
          [
            "0.02",
            1,
            "[0, 0.033333)"
          ],
          [
            "0.1",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.2",
            2,
            "[0.033333, 0.233333)"
          ],
          [
            "0.35",
            3,
            "[0.233333, 0.433333)"
          ],
          [
            "0.55",
            5,
            "[0.533333, 0.566667)"
          ],
          [
            "0.6",
            6,
            "[0.566667, 0.666667)"
          ],
          [
            "0.7",
            7,
            "[0.666667, 0.733333)"
          ],
          [
            "0.8",
            8,
            "[0.733333, 0.866667)"
          ],
          [
            "0.9",
            9,
            "[0.866667, 0.933333)"
          ],
          [
            "0.99",
            10,
            "[0.933333, 1)"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<ol><li>Flip labels 3, 5 and 9. The mismatches are samples 2, 3 and 6, with total weight 0.10+0.10+0.05 = 0.25.</li><li>The weak learner vote is α₁ = (1/2)ln[(1−0.25)/0.25] = (1/2)ln 3 ≈ 0.549306.</li><li>Compute w′ᵢ = wᵢ exp(−α₁yᵢh₁(xᵢ)). Correct classifications receive multiplier 1/√3, mistakes √3. The sum Z ≈ 0.866025. Divide every w′ by Z, giving factors 2/3 and 2 on the original weights, respectively.</li><li>Accumulate normalized weights in sample-ID order and select the interval [previous CDF, current CDF) containing each draw.</li></ol><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">ID</th><th scope=\"col\">Corrected y</th><th scope=\"col\">h₁(x)</th><th scope=\"col\">Wrong?</th><th scope=\"col\">Initial</th><th scope=\"col\">Unnormalized</th><th scope=\"col\">Normalized</th><th scope=\"col\">CDF</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>1</td><td>No</td><td>0.05</td><td>0.028868</td><td>0.033333</td><td>0.033333</td></tr><tr><td>2</td><td>1</td><td>-1</td><td>Yes</td><td>0.1</td><td>0.173205</td><td>0.2</td><td>0.233333</td></tr><tr><td>3</td><td>1</td><td>-1</td><td>Yes</td><td>0.1</td><td>0.173205</td><td>0.2</td><td>0.433333</td></tr><tr><td>4</td><td>1</td><td>1</td><td>No</td><td>0.15</td><td>0.086603</td><td>0.1</td><td>0.533333</td></tr><tr><td>5</td><td>1</td><td>1</td><td>No</td><td>0.05</td><td>0.028868</td><td>0.033333</td><td>0.566667</td></tr><tr><td>6</td><td>1</td><td>-1</td><td>Yes</td><td>0.05</td><td>0.086603</td><td>0.1</td><td>0.666667</td></tr><tr><td>7</td><td>-1</td><td>-1</td><td>No</td><td>0.1</td><td>0.057735</td><td>0.066667</td><td>0.733333</td></tr><tr><td>8</td><td>1</td><td>1</td><td>No</td><td>0.2</td><td>0.11547</td><td>0.133333</td><td>0.866667</td></tr><tr><td>9</td><td>1</td><td>1</td><td>No</td><td>0.1</td><td>0.057735</td><td>0.066667</td><td>0.933333</td></tr><tr><td>10</td><td>-1</td><td>-1</td><td>No</td><td>0.1</td><td>0.057735</td><td>0.066667</td><td>1</td></tr></tbody></table></div><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Draw</th><th scope=\"col\">Selected ID</th><th scope=\"col\">CDF interval</th></tr></thead><tbody><tr><td>0.02</td><td>1</td><td>[0, 0.033333)</td></tr><tr><td>0.1</td><td>2</td><td>[0.033333, 0.233333)</td></tr><tr><td>0.2</td><td>2</td><td>[0.033333, 0.233333)</td></tr><tr><td>0.35</td><td>3</td><td>[0.233333, 0.433333)</td></tr><tr><td>0.55</td><td>5</td><td>[0.533333, 0.566667)</td></tr><tr><td>0.6</td><td>6</td><td>[0.566667, 0.666667)</td></tr><tr><td>0.7</td><td>7</td><td>[0.666667, 0.733333)</td></tr><tr><td>0.8</td><td>8</td><td>[0.733333, 0.866667)</td></tr><tr><td>0.9</td><td>9</td><td>[0.866667, 0.933333)</td></tr><tr><td>0.99</td><td>10</td><td>[0.933333, 1)</td></tr></tbody></table></div><p>Use the full-precision cumulative weights for the intervals. For example, 0.60 falls between 0.566667 and 0.666667, so it selects sample 6.</p>"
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
    ],
    "answer": "<p>These are the usual qualitative effects with other settings and the data-generating process held fixed.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Change</th><th scope=\"col\">Bias</th><th scope=\"col\">Variance</th><th scope=\"col\">Why</th></tr></thead><tbody><tr><td>Stronger regularization</td><td>Increases</td><td>Decreases</td><td>Constrains the coefficient space.</td></tr><tr><td>Increase K in KNN</td><td>Increases</td><td>Decreases</td><td>A larger neighbourhood smooths local variation.</td></tr><tr><td>Add hidden units</td><td>Decreases</td><td>Increases</td><td>Extra capacity can model finer details and fit noise.</td></tr><tr><td>Train with dropout</td><td>Increases</td><td>Decreases</td><td>Dropout regularizes the learned functions.</td></tr><tr><td>Remove non-support vectors from a fitted SVM</td><td>No change</td><td>No change</td><td>Zero-dual-weight points do not enter the decision function, with the fitted problem and settings fixed.</td></tr></tbody></table></div>"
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
    ],
    "answer": "<ol><li>f(x) = wᵀx+b = 0.5(4)−1.5(2)+2.5(1)−2 = −0.5. Predicted class is −1.</li><li>The weight norm is √(0.25+2.25+6.25)=√8.75≈2.9580. The signed distance to the decision plane is −0.5/√8.75≈<strong>−0.1690</strong>. The canonical margin half-width is 1/√8.75≈0.3381 and the total width is 0.6761.</li><li>Since |f(x)|=0.5&lt;1, the point lies inside the margin on the predicted negative side. A true label is needed to determine slack unambiguously.</li><li>Using y=−1, functional margin y f(x)=0.5, so ξ=max(0,1−0.5)=<strong>0.5</strong>. If y=+1, the point is misclassified and ξ=1.5.</li></ol>"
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
    ],
    "answer": "<ol><li>Hotdogs yes → Hamburgers yes: support = 2,000/5,000 = <strong>40%</strong>. Confidence = 2,000/3,000 = <strong>66.67%</strong>. Both exceed 25% support and 50% confidence, so it is a strong rule.</li><li>Hotdogs no → Hamburgers yes: support = 500/5,000 = 10%; confidence = 500/2,000 = 25%. The marginal hamburger rate is 2,500/5,000 = 50%. Lift = 0.25/0.50 = <strong>0.5</strong>.</li><li>Lift compares confidence with the baseline consequent rate. If 95% of baskets contain milk and 90% of bread baskets contain milk, “bread → milk” has high confidence but lift 0.90/0.95 ≈ 0.947, below independence.</li></ol>"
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
    ],
    "trace": [
      {
        "title": "Hidden forward pass",
        "description": "Apply sigmoid to both weighted sums.",
        "headers": [
          "Neuron",
          "Weighted sum",
          "Activation"
        ],
        "rows": [
          [
            "h₁",
            0.5,
            "0.622459"
          ],
          [
            "h₂",
            2.2,
            "0.90025"
          ]
        ],
        "lists": []
      },
      {
        "title": "Output and loss",
        "description": "zₒ=0.096713, o=0.524159, E=0.038044.",
        "headers": [],
        "rows": [],
        "lists": []
      },
      {
        "title": "Backpropagate the deltas",
        "description": "δₒ=-0.068799, δₕ₁=-0.00485, δₕ₂=0.000618. Use the original weights.",
        "headers": [],
        "rows": [],
        "lists": []
      },
      {
        "title": "Update six weights",
        "description": "Subtract 0.1 times each gradient.",
        "headers": [
          "Weight",
          "Old",
          "Gradient",
          "New"
        ],
        "rows": [
          [
            "w₁h₁",
            "0.5",
            "-0.009701",
            "0.50097"
          ],
          [
            "w₂h₁",
            "-0.5",
            "-0.00485",
            "-0.499515"
          ],
          [
            "w₁h₂",
            "1",
            "0.001236",
            "0.999876"
          ],
          [
            "w₂h₂",
            "0.2",
            "0.000618",
            "0.199938"
          ],
          [
            "wₕ₁o",
            "0.3",
            "-0.042825",
            "0.304282"
          ],
          [
            "wₕ₂o",
            "-0.1",
            "-0.061936",
            "-0.093806"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<ol><li>Assume zero biases because none are specified, and use E = ½(o−t)². Hidden weighted sums are zₕ₁=0.5(2)−0.5(1)=0.5 and zₕ₂=1(2)+0.2(1)=2.2. Activations: h₁=0.622459, h₂=0.90025.</li><li>Output sum zₒ=0.3h₁−0.1h₂=0.096713; o=σ(zₒ)=0.524159. E=0.038044.</li><li>Output delta δₒ=(o−0.8)o(1−o)=-0.068799. Use old output weights for the hidden deltas: δₕ₁=δₒ(0.3)h₁(1−h₁)=-0.00485 and δₕ₂=δₒ(−0.1)h₂(1−h₂)=0.000618.</li><li>For each edge, gradient = receiving delta × sending activation. Update w ← w−0.1 ∂E/∂w simultaneously.</li></ol><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Weight</th><th scope=\"col\">Old</th><th scope=\"col\">Gradient</th><th scope=\"col\">New</th></tr></thead><tbody><tr><td>w₁h₁</td><td>0.5</td><td>-0.009701</td><td>0.50097</td></tr><tr><td>w₂h₁</td><td>-0.5</td><td>-0.00485</td><td>-0.499515</td></tr><tr><td>w₁h₂</td><td>1</td><td>0.001236</td><td>0.999876</td></tr><tr><td>w₂h₂</td><td>0.2</td><td>0.000618</td><td>0.199938</td></tr><tr><td>wₕ₁o</td><td>0.3</td><td>-0.042825</td><td>0.304282</td></tr><tr><td>wₕ₂o</td><td>-0.1</td><td>-0.061936</td><td>-0.093806</td></tr></tbody></table></div>"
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
    ],
    "answer": "<p><strong>K-fold cross-validation.</strong> Partition the training data into K disjoint folds. Train K times, each time holding out a different fold for validation. Average the K validation scores and optionally report their spread. Fit preprocessing within each training fold to avoid leakage.</p><p>Example: for 100 records and K=5, train five models on 80 records and validate each on the other 20. Every record is validated exactly once. Average the five accuracies.</p><p><strong>Bootstrap sampling.</strong> From n original records, draw n times with replacement. A record may repeat or be left out. From {A,B,C,D,E}, a valid bootstrap sample is {A,A,C,D,D}; B and E are out of bag. Repeat this to estimate sampling variability or train an ensemble.</p>"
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
    ],
    "trace": [
      {
        "title": "Distance matrix",
        "description": "Calculate Euclidean distances and compare them with ε = 2.5. For example, d(A,B) = √2 and d(A,C) = √8.",
        "headers": [
          "Point",
          "A",
          "B",
          "C",
          "D",
          "E",
          "F",
          "G",
          "H"
        ],
        "rows": [
          [
            "A",
            "0",
            "1.41",
            "2.83",
            "4.24",
            "5.66",
            "7.07",
            "8.6",
            "8.25"
          ],
          [
            "B",
            "1.41",
            "0",
            "1.41",
            "2.83",
            "4.24",
            "5.66",
            "7.21",
            "7.62"
          ],
          [
            "C",
            "2.83",
            "1.41",
            "0",
            "1.41",
            "2.83",
            "4.24",
            "5.83",
            "7.21"
          ],
          [
            "D",
            "4.24",
            "2.83",
            "1.41",
            "0",
            "1.41",
            "2.83",
            "4.47",
            "7.07"
          ],
          [
            "E",
            "5.66",
            "4.24",
            "2.83",
            "1.41",
            "0",
            "1.41",
            "3.16",
            "7.21"
          ],
          [
            "F",
            "7.07",
            "5.66",
            "4.24",
            "2.83",
            "1.41",
            "0",
            "2",
            "7.62"
          ],
          [
            "G",
            "8.6",
            "7.21",
            "5.83",
            "4.47",
            "3.16",
            "2",
            "0",
            "9.49"
          ],
          [
            "H",
            "8.25",
            "7.62",
            "7.21",
            "7.07",
            "7.21",
            "7.62",
            "9.49",
            "0"
          ]
        ],
        "lists": []
      },
      {
        "title": "Check point A",
        "description": "MinPts is 3, counting the point itself. Only core points can expand a cluster.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ]
        ],
        "lists": []
      },
      {
        "title": "Check point B",
        "description": "MinPts is 3, counting the point itself. Only core points can expand a cluster.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ]
        ],
        "lists": []
      },
      {
        "title": "Check point C",
        "description": "MinPts is 3, counting the point itself. Only core points can expand a cluster.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ]
        ],
        "lists": []
      },
      {
        "title": "Check point D",
        "description": "MinPts is 3, counting the point itself. Only core points can expand a cluster.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ]
        ],
        "lists": []
      },
      {
        "title": "Check point E",
        "description": "MinPts is 3, counting the point itself. Only core points can expand a cluster.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ],
          [
            "E",
            "D, E, F",
            3,
            "Core"
          ]
        ],
        "lists": []
      },
      {
        "title": "Check point F",
        "description": "MinPts is 3, counting the point itself. Only core points can expand a cluster.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ],
          [
            "E",
            "D, E, F",
            3,
            "Core"
          ],
          [
            "F",
            "E, F, G",
            3,
            "Core"
          ]
        ],
        "lists": []
      },
      {
        "title": "Check point G",
        "description": "MinPts is 3, counting the point itself. Only core points can expand a cluster.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ],
          [
            "E",
            "D, E, F",
            3,
            "Core"
          ],
          [
            "F",
            "E, F, G",
            3,
            "Core"
          ],
          [
            "G",
            "F, G",
            2,
            "Border"
          ]
        ],
        "lists": []
      },
      {
        "title": "Check point H",
        "description": "MinPts is 3, counting the point itself. Only core points can expand a cluster.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ],
          [
            "E",
            "D, E, F",
            3,
            "Core"
          ],
          [
            "F",
            "E, F, G",
            3,
            "Core"
          ],
          [
            "G",
            "F, G",
            2,
            "Border"
          ],
          [
            "H",
            "H",
            1,
            "Noise"
          ]
        ],
        "lists": []
      },
      {
        "title": "Expand from B to C",
        "description": "These core points are √2 apart. Merge their reachable neighbourhoods.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ]
        ],
        "lists": []
      },
      {
        "title": "Expand from C to D",
        "description": "These core points are √2 apart. Merge their reachable neighbourhoods.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ],
          [
            "E",
            "D, E, F",
            3,
            "Core"
          ]
        ],
        "lists": []
      },
      {
        "title": "Expand from D to E",
        "description": "These core points are √2 apart. Merge their reachable neighbourhoods.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ],
          [
            "E",
            "D, E, F",
            3,
            "Core"
          ],
          [
            "F",
            "E, F, G",
            3,
            "Core"
          ]
        ],
        "lists": []
      },
      {
        "title": "Expand from E to F",
        "description": "These core points are √2 apart. Merge their reachable neighbourhoods.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ],
          [
            "E",
            "D, E, F",
            3,
            "Core"
          ],
          [
            "F",
            "E, F, G",
            3,
            "Core"
          ],
          [
            "G",
            "F, G",
            2,
            "Border"
          ]
        ],
        "lists": []
      },
      {
        "title": "Final assignments",
        "description": "One cluster {A, B, C, D, E, F, G}. H is noise.",
        "headers": [
          "Point",
          "ε-neighbours including itself",
          "Count",
          "Role"
        ],
        "rows": [
          [
            "A",
            "A, B",
            2,
            "Border"
          ],
          [
            "B",
            "A, B, C",
            3,
            "Core"
          ],
          [
            "C",
            "B, C, D",
            3,
            "Core"
          ],
          [
            "D",
            "C, D, E",
            3,
            "Core"
          ],
          [
            "E",
            "D, E, F",
            3,
            "Core"
          ],
          [
            "F",
            "E, F, G",
            3,
            "Core"
          ],
          [
            "G",
            "F, G",
            2,
            "Border"
          ],
          [
            "H",
            "H",
            1,
            "Noise"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>Use d(P,Q) = √((x₁−x₂)²+(y₁−y₂)²), with ε = 2.5 and MinPts = 3 including the point itself. For example, d(A,B) = √2 < 2.5, d(A,C) = √8 > 2.5, and d(F,G) = 2.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Point</th><th scope=\"col\">A</th><th scope=\"col\">B</th><th scope=\"col\">C</th><th scope=\"col\">D</th><th scope=\"col\">E</th><th scope=\"col\">F</th><th scope=\"col\">G</th><th scope=\"col\">H</th></tr></thead><tbody><tr><td>A</td><td>0</td><td>1.41</td><td>2.83</td><td>4.24</td><td>5.66</td><td>7.07</td><td>8.6</td><td>8.25</td></tr><tr><td>B</td><td>1.41</td><td>0</td><td>1.41</td><td>2.83</td><td>4.24</td><td>5.66</td><td>7.21</td><td>7.62</td></tr><tr><td>C</td><td>2.83</td><td>1.41</td><td>0</td><td>1.41</td><td>2.83</td><td>4.24</td><td>5.83</td><td>7.21</td></tr><tr><td>D</td><td>4.24</td><td>2.83</td><td>1.41</td><td>0</td><td>1.41</td><td>2.83</td><td>4.47</td><td>7.07</td></tr><tr><td>E</td><td>5.66</td><td>4.24</td><td>2.83</td><td>1.41</td><td>0</td><td>1.41</td><td>3.16</td><td>7.21</td></tr><tr><td>F</td><td>7.07</td><td>5.66</td><td>4.24</td><td>2.83</td><td>1.41</td><td>0</td><td>2</td><td>7.62</td></tr><tr><td>G</td><td>8.6</td><td>7.21</td><td>5.83</td><td>4.47</td><td>3.16</td><td>2</td><td>0</td><td>9.49</td></tr><tr><td>H</td><td>8.25</td><td>7.62</td><td>7.21</td><td>7.07</td><td>7.21</td><td>7.62</td><td>9.49</td><td>0</td></tr></tbody></table></div><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Point</th><th scope=\"col\">ε-neighbours including itself</th><th scope=\"col\">Count</th><th scope=\"col\">Role</th></tr></thead><tbody><tr><td>A</td><td>A, B</td><td>2</td><td>Border</td></tr><tr><td>B</td><td>A, B, C</td><td>3</td><td>Core</td></tr><tr><td>C</td><td>B, C, D</td><td>3</td><td>Core</td></tr><tr><td>D</td><td>C, D, E</td><td>3</td><td>Core</td></tr><tr><td>E</td><td>D, E, F</td><td>3</td><td>Core</td></tr><tr><td>F</td><td>E, F, G</td><td>3</td><td>Core</td></tr><tr><td>G</td><td>F, G</td><td>2</td><td>Border</td></tr><tr><td>H</td><td>H</td><td>1</td><td>Noise</td></tr></tbody></table></div><p><strong>One cluster: {A, B, C, D, E, F, G}.</strong> The core chain B–C–D–E–F connects the cluster, A attaches through B, and G attaches through F. H is isolated noise.</p>"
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
    ],
    "answer": "<p>Of 60 actual Angry cases, 35 go to Neutral and 15 go to Sad, leaving 10 correct. Angry precision 40% implies 10/0.40=25 total Angry predictions. Sad contributes five of these, so Neutral contributes ten. Neutral recall gives 90 correct. Sad has 35 correct, and the same 50 Sad predictions are accounted for by 35 Sad and 15 Angry cases.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Actual ↓ / Predicted →</th><th scope=\"col\">Angry</th><th scope=\"col\">Neutral</th><th scope=\"col\">Sad</th><th scope=\"col\">Total</th></tr></thead><tbody><tr><td>Angry</td><td>10</td><td>35</td><td>15</td><td>60</td></tr><tr><td>Neutral</td><td>10</td><td>90</td><td>0</td><td>100</td></tr><tr><td>Sad</td><td>5</td><td>0</td><td>35</td><td>40</td></tr><tr><td>Total</td><td>25</td><td>125</td><td>50</td><td>200</td></tr></tbody></table></div><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Class</th><th scope=\"col\">Precision</th><th scope=\"col\">Recall</th><th scope=\"col\">F1</th></tr></thead><tbody><tr><td>Angry</td><td>10/25 = 40%</td><td>10/60 = 16.67%</td><td>20/85 ≈ 23.53%</td></tr><tr><td>Neutral</td><td>90/125 = 72%</td><td>90/100 = 90%</td><td>180/225 = 80%</td></tr><tr><td>Sad</td><td>35/50 = 70%</td><td>35/40 = 87.50%</td><td>70/90 ≈ 77.78%</td></tr></tbody></table></div><p><strong>Macro precision = 60.67%; macro recall = 64.72%.</strong> Macro averages are across all classes. Angry alone has precision 40% and recall 16.67%, and performs worst on all three listed metrics.</p>"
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
    ],
    "trace": [
      {
        "title": "Calculate logits and probabilities",
        "description": "First logit 0 gives p₁=0.5. Second logit 0.9 gives p₂≈0.710950.",
        "headers": [],
        "rows": [],
        "lists": []
      },
      {
        "title": "Compute gradients and update",
        "description": "Use the average cross-entropy gradient and the lecture’s scaled ridge penalty.",
        "headers": [
          "Parameter",
          "Data gradient",
          "Ridge gradient",
          "Total gradient",
          "Updated"
        ],
        "rows": [
          [
            "β0",
            "0.105475",
            "0",
            "0.105475",
            "-2.010547"
          ],
          [
            "β1",
            "3.398546",
            "0.0125",
            "3.411046",
            "-0.291105"
          ],
          [
            "β2",
            "36.09495",
            "0.0025",
            "36.09745",
            "-3.599745"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<ol><li>Use the lecture convention: J = mean binary cross-entropy + λ/(2m)(β₁²+β₂²), with m=2. The scan gives β₀ = −2.</li><li>z₁ = −2+0.05(12)+0.01(140)=0, so p₁=0.5. z₂=−2+0.05(18)+0.01(200)=0.9, so p₂≈0.710950. Residuals p−y are −0.5 and +0.710950.</li><li>Compute ∂J/∂βⱼ = Σ(pᵢ−yᵢ)xᵢⱼ/2 + (0.5/2)βⱼ for j = 1,2; use xᵢ₀=1 and no penalty for β₀. Then subtract 0.1 times each gradient.</li></ol><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Parameter</th><th scope=\"col\">Data gradient</th><th scope=\"col\">Ridge gradient</th><th scope=\"col\">Total gradient</th><th scope=\"col\">Updated</th></tr></thead><tbody><tr><td>β0</td><td>0.105475</td><td>0</td><td>0.105475</td><td>-2.010547</td></tr><tr><td>β1</td><td>3.398546</td><td>0.0125</td><td>3.411046</td><td>-0.291105</td></tr><tr><td>β2</td><td>36.09495</td><td>0.0025</td><td>36.09745</td><td>-3.599745</td></tr></tbody></table></div>"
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
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Method</th><th scope=\"col\">How it selects</th><th scope=\"col\">Examples</th><th scope=\"col\">Trade-off</th></tr></thead><tbody><tr><td>Filter</td><td>Score feature relevance before fitting the final model.</td><td>Correlation, chi-square, mutual information.</td><td>Fast and model independent; a univariate filter can miss interactions.</td></tr><tr><td>Wrapper</td><td>Fit and validate a model on candidate subsets and retain the best subset.</td><td>Forward selection, backward elimination, recursive feature elimination.</td><td>Can account for interactions but needs repeated fitting.</td></tr><tr><td>Embedded</td><td>Select features within the model’s training objective or fitting process.</td><td>L1 regularization or a tree choosing split features.</td><td>Uses model feedback during fitting; selection is model dependent.</td></tr></tbody></table></div><p>Run the selection using training data within validation folds to avoid test-set leakage.</p>"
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
    ],
    "trace": [
      {
        "title": "Size 1 candidates",
        "description": "Support count ≥ 2. Count each listed candidate by scanning the transactions.",
        "headers": [
          "Itemset",
          "Support count",
          "Support",
          "Decision"
        ],
        "rows": [
          [
            "I1",
            3,
            "60%",
            "Keep"
          ],
          [
            "I2",
            3,
            "60%",
            "Keep"
          ],
          [
            "I3",
            4,
            "80%",
            "Keep"
          ],
          [
            "I4",
            1,
            "20%",
            "Below threshold"
          ],
          [
            "I5",
            4,
            "80%",
            "Keep"
          ],
          [
            "I6",
            1,
            "20%",
            "Below threshold"
          ]
        ],
        "lists": []
      },
      {
        "title": "Size 2 candidates",
        "description": "Support count ≥ 2. Join frequent sets and prune any candidate with an infrequent subset before counting.",
        "headers": [
          "Itemset",
          "Support count",
          "Support",
          "Decision"
        ],
        "rows": [
          [
            "I1, I2",
            1,
            "20%",
            "Below threshold"
          ],
          [
            "I1, I3",
            3,
            "60%",
            "Keep"
          ],
          [
            "I1, I5",
            2,
            "40%",
            "Keep"
          ],
          [
            "I2, I3",
            2,
            "40%",
            "Keep"
          ],
          [
            "I2, I5",
            3,
            "60%",
            "Keep"
          ],
          [
            "I3, I5",
            3,
            "60%",
            "Keep"
          ]
        ],
        "lists": []
      },
      {
        "title": "Size 3 candidates",
        "description": "Support count ≥ 2. Join frequent sets and prune any candidate with an infrequent subset before counting.",
        "headers": [
          "Itemset",
          "Support count",
          "Support",
          "Decision"
        ],
        "rows": [
          [
            "I1, I3, I5",
            2,
            "40%",
            "Keep"
          ],
          [
            "I2, I3, I5",
            2,
            "40%",
            "Keep"
          ]
        ],
        "lists": []
      },
      {
        "title": "Stop before size 4",
        "description": "No size-4 candidate can be generated from the surviving itemsets. Stop candidate generation.",
        "headers": [],
        "rows": [],
        "lists": []
      },
      {
        "title": "Generate and rank the rules",
        "description": "For each frequent set, choose each nonempty proper subset as the antecedent. Minimum confidence is 75%.",
        "headers": [
          "Rule",
          "Support",
          "Confidence calculation",
          "Decision"
        ],
        "rows": [
          [
            "I1 → I3",
            "60%",
            "3/3 = 100%",
            "Strong"
          ],
          [
            "I1, I5 → I3",
            "40%",
            "2/2 = 100%",
            "Strong"
          ],
          [
            "I2 → I5",
            "60%",
            "3/3 = 100%",
            "Strong"
          ],
          [
            "I2, I3 → I5",
            "40%",
            "2/2 = 100%",
            "Strong"
          ],
          [
            "I3 → I1",
            "60%",
            "3/4 = 75%",
            "Strong"
          ],
          [
            "I3 → I5",
            "60%",
            "3/4 = 75%",
            "Strong"
          ],
          [
            "I5 → I2",
            "60%",
            "3/4 = 75%",
            "Strong"
          ],
          [
            "I5 → I3",
            "60%",
            "3/4 = 75%",
            "Strong"
          ],
          [
            "I1 → I3, I5",
            "40%",
            "2/3 = 66.67%",
            "Below threshold"
          ],
          [
            "I1 → I5",
            "40%",
            "2/3 = 66.67%",
            "Below threshold"
          ],
          [
            "I1, I3 → I5",
            "40%",
            "2/3 = 66.67%",
            "Below threshold"
          ],
          [
            "I2 → I3",
            "40%",
            "2/3 = 66.67%",
            "Below threshold"
          ],
          [
            "I2 → I3, I5",
            "40%",
            "2/3 = 66.67%",
            "Below threshold"
          ],
          [
            "I2, I5 → I3",
            "40%",
            "2/3 = 66.67%",
            "Below threshold"
          ],
          [
            "I3, I5 → I1",
            "40%",
            "2/3 = 66.67%",
            "Below threshold"
          ],
          [
            "I3, I5 → I2",
            "40%",
            "2/3 = 66.67%",
            "Below threshold"
          ],
          [
            "I3 → I1, I5",
            "40%",
            "2/4 = 50%",
            "Below threshold"
          ],
          [
            "I3 → I2",
            "40%",
            "2/4 = 50%",
            "Below threshold"
          ],
          [
            "I3 → I2, I5",
            "40%",
            "2/4 = 50%",
            "Below threshold"
          ],
          [
            "I5 → I1",
            "40%",
            "2/4 = 50%",
            "Below threshold"
          ],
          [
            "I5 → I1, I3",
            "40%",
            "2/4 = 50%",
            "Below threshold"
          ],
          [
            "I5 → I2, I3",
            "40%",
            "2/4 = 50%",
            "Below threshold"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>Support(X → Y) = count(X ∪ Y)/N. Confidence(X → Y) = count(X ∪ Y)/count(X). Lift = confidence(X → Y)/support(Y). Lift above 1 indicates positive association.</p><p>Minimum support count is 2 of 5 transactions. Minimum confidence is 75%.</p><h4>Size 1 candidates</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Itemset</th><th scope=\"col\">Support count</th><th scope=\"col\">Support</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>I1</td><td>3</td><td>60%</td><td>Keep</td></tr><tr><td>I2</td><td>3</td><td>60%</td><td>Keep</td></tr><tr><td>I3</td><td>4</td><td>80%</td><td>Keep</td></tr><tr><td>I4</td><td>1</td><td>20%</td><td>Below threshold</td></tr><tr><td>I5</td><td>4</td><td>80%</td><td>Keep</td></tr><tr><td>I6</td><td>1</td><td>20%</td><td>Below threshold</td></tr></tbody></table></div><h4>Size 2 candidates</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Itemset</th><th scope=\"col\">Support count</th><th scope=\"col\">Support</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>I1, I2</td><td>1</td><td>20%</td><td>Below threshold</td></tr><tr><td>I1, I3</td><td>3</td><td>60%</td><td>Keep</td></tr><tr><td>I1, I5</td><td>2</td><td>40%</td><td>Keep</td></tr><tr><td>I2, I3</td><td>2</td><td>40%</td><td>Keep</td></tr><tr><td>I2, I5</td><td>3</td><td>60%</td><td>Keep</td></tr><tr><td>I3, I5</td><td>3</td><td>60%</td><td>Keep</td></tr></tbody></table></div><h4>Size 3 candidates</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Itemset</th><th scope=\"col\">Support count</th><th scope=\"col\">Support</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>I1, I3, I5</td><td>2</td><td>40%</td><td>Keep</td></tr><tr><td>I2, I3, I5</td><td>2</td><td>40%</td><td>Keep</td></tr></tbody></table></div><p>No size-4 candidate can be generated from the surviving itemsets. Stop candidate generation.</p><h4>Rules from the frequent itemsets</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Rule</th><th scope=\"col\">Support</th><th scope=\"col\">Confidence calculation</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>I1 → I3</td><td>60%</td><td>3/3 = 100%</td><td>Strong</td></tr><tr><td>I1, I5 → I3</td><td>40%</td><td>2/2 = 100%</td><td>Strong</td></tr><tr><td>I2 → I5</td><td>60%</td><td>3/3 = 100%</td><td>Strong</td></tr><tr><td>I2, I3 → I5</td><td>40%</td><td>2/2 = 100%</td><td>Strong</td></tr><tr><td>I3 → I1</td><td>60%</td><td>3/4 = 75%</td><td>Strong</td></tr><tr><td>I3 → I5</td><td>60%</td><td>3/4 = 75%</td><td>Strong</td></tr><tr><td>I5 → I2</td><td>60%</td><td>3/4 = 75%</td><td>Strong</td></tr><tr><td>I5 → I3</td><td>60%</td><td>3/4 = 75%</td><td>Strong</td></tr><tr><td>I1 → I3, I5</td><td>40%</td><td>2/3 = 66.67%</td><td>Below threshold</td></tr><tr><td>I1 → I5</td><td>40%</td><td>2/3 = 66.67%</td><td>Below threshold</td></tr><tr><td>I1, I3 → I5</td><td>40%</td><td>2/3 = 66.67%</td><td>Below threshold</td></tr><tr><td>I2 → I3</td><td>40%</td><td>2/3 = 66.67%</td><td>Below threshold</td></tr><tr><td>I2 → I3, I5</td><td>40%</td><td>2/3 = 66.67%</td><td>Below threshold</td></tr><tr><td>I2, I5 → I3</td><td>40%</td><td>2/3 = 66.67%</td><td>Below threshold</td></tr><tr><td>I3, I5 → I1</td><td>40%</td><td>2/3 = 66.67%</td><td>Below threshold</td></tr><tr><td>I3, I5 → I2</td><td>40%</td><td>2/3 = 66.67%</td><td>Below threshold</td></tr><tr><td>I3 → I1, I5</td><td>40%</td><td>2/4 = 50%</td><td>Below threshold</td></tr><tr><td>I3 → I2</td><td>40%</td><td>2/4 = 50%</td><td>Below threshold</td></tr><tr><td>I3 → I2, I5</td><td>40%</td><td>2/4 = 50%</td><td>Below threshold</td></tr><tr><td>I5 → I1</td><td>40%</td><td>2/4 = 50%</td><td>Below threshold</td></tr><tr><td>I5 → I1, I3</td><td>40%</td><td>2/4 = 50%</td><td>Below threshold</td></tr><tr><td>I5 → I2, I3</td><td>40%</td><td>2/4 = 50%</td><td>Below threshold</td></tr></tbody></table></div>"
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
    ],
    "answer": "<p>For large C, slack is expensive. Draw a tighter quadratic boundary around the upper-right circle cluster, keeping the nearby + examples, roughly (6,9.5) and (9.5,6), outside if the classes can be separated by the kernel. The fit is sensitive to points near this boundary.</p><figure class=\"ml-solution-figure\"><svg viewBox=\"0 0 365 320\" role=\"img\" aria-label=\"Illustrative SVM separating boundary with approximate coordinates from the exam figure\" font-size=\"10\" fill=\"currentColor\"><path d=\"M31 35V290H343\" stroke=\"currentColor\" fill=\"none\"/><text x=\"339\" y=\"309\">x₁</text><text x=\"10\" y=\"37\">x₂</text><text x=\"31\" y=\"306\" text-anchor=\"middle\">0</text><text x=\"25\" y=\"293\" text-anchor=\"end\">0</text><text x=\"83\" y=\"306\" text-anchor=\"middle\">2</text><text x=\"25\" y=\"251\" text-anchor=\"end\">2</text><text x=\"135\" y=\"306\" text-anchor=\"middle\">4</text><text x=\"25\" y=\"209\" text-anchor=\"end\">4</text><text x=\"187\" y=\"306\" text-anchor=\"middle\">6</text><text x=\"25\" y=\"167\" text-anchor=\"end\">6</text><text x=\"239\" y=\"306\" text-anchor=\"middle\">8</text><text x=\"25\" y=\"125\" text-anchor=\"end\">8</text><text x=\"291\" y=\"306\" text-anchor=\"middle\">10</text><text x=\"25\" y=\"83\" text-anchor=\"end\">10</text><text x=\"343\" y=\"306\" text-anchor=\"middle\">12</text><text x=\"25\" y=\"41\" text-anchor=\"end\">12</text><path d=\"M54 122h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 185h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 227h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 248h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 227h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 258.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M93.0 216.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 216.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M119.0 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M132 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M132 248h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M158 258.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M184 237.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M210 264.8h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M184 90.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M275.0 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"213\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"226.0\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"213\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"226.0\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"239\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"252.0\" cy=\"106.25\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"101\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"278.0\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"239\" cy=\"132.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"252.0\" cy=\"122\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"122\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"143\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"278.0\" cy=\"132.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><ellipse cx=\"248.1\" cy=\"113.6\" rx=\"55.9\" ry=\"42\" class=\"ml-boundary\"/></svg><figcaption>Qualitative sketch based on the scan. The line is an illustrative boundary.</figcaption></figure>"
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
    ],
    "answer": "<p>For smaller positive C, the classifier can accept margin violations to reduce the weight norm and favour a broad margin in feature space. Sketch a looser boundary separating the bulk of the groups while allowing nearby + exceptions on the circle side. The exact curve and limiting intercept depend on kernel settings and training. At C=0 the slack penalty vanishes.</p><figure class=\"ml-solution-figure\"><svg viewBox=\"0 0 365 320\" role=\"img\" aria-label=\"Illustrative SVM separating boundary with approximate coordinates from the exam figure\" font-size=\"10\" fill=\"currentColor\"><path d=\"M31 35V290H343\" stroke=\"currentColor\" fill=\"none\"/><text x=\"339\" y=\"309\">x₁</text><text x=\"10\" y=\"37\">x₂</text><text x=\"31\" y=\"306\" text-anchor=\"middle\">0</text><text x=\"25\" y=\"293\" text-anchor=\"end\">0</text><text x=\"83\" y=\"306\" text-anchor=\"middle\">2</text><text x=\"25\" y=\"251\" text-anchor=\"end\">2</text><text x=\"135\" y=\"306\" text-anchor=\"middle\">4</text><text x=\"25\" y=\"209\" text-anchor=\"end\">4</text><text x=\"187\" y=\"306\" text-anchor=\"middle\">6</text><text x=\"25\" y=\"167\" text-anchor=\"end\">6</text><text x=\"239\" y=\"306\" text-anchor=\"middle\">8</text><text x=\"25\" y=\"125\" text-anchor=\"end\">8</text><text x=\"291\" y=\"306\" text-anchor=\"middle\">10</text><text x=\"25\" y=\"83\" text-anchor=\"end\">10</text><text x=\"343\" y=\"306\" text-anchor=\"middle\">12</text><text x=\"25\" y=\"41\" text-anchor=\"end\">12</text><path d=\"M54 122h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 185h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 227h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 248h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 227h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 258.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M93.0 216.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 216.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M119.0 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M132 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M132 248h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M158 258.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M184 237.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M210 264.8h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M184 90.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M275.0 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"213\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"226.0\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"213\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"226.0\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"239\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"252.0\" cy=\"106.25\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"101\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"278.0\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"239\" cy=\"132.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"252.0\" cy=\"122\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"122\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"143\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"278.0\" cy=\"132.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><line x1=\"83\" y1=\"38\" x2=\"343\" y2=\"248\" class=\"ml-boundary\"/></svg><figcaption>Qualitative sketch based on the scan. The line is an illustrative boundary.</figcaption></figure>"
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
    ],
    "answer": "<p><strong>A smaller, tuned C</strong> is usually preferable for noisy training observations. A very large C can bend the boundary to accommodate individual errors, increasing variance. A value arbitrarily close to zero can underfit, so select the positive C by validation.</p>"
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
    ],
    "answer": "<p>Place a new circle near (8.2, 8.25) on the circle side, well inside the upper-right cluster. If its functional margin is ≥1 under the fitted large-C model, it satisfies the margin constraint and cannot improve the original optimum. In the usual nondegenerate fit it has zero dual weight and does not move the boundary.</p><figure class=\"ml-solution-figure\"><svg viewBox=\"0 0 365 320\" role=\"img\" aria-label=\"Illustrative SVM separating boundary with approximate coordinates from the exam figure\" font-size=\"10\" fill=\"currentColor\"><path d=\"M31 35V290H343\" stroke=\"currentColor\" fill=\"none\"/><text x=\"339\" y=\"309\">x₁</text><text x=\"10\" y=\"37\">x₂</text><text x=\"31\" y=\"306\" text-anchor=\"middle\">0</text><text x=\"25\" y=\"293\" text-anchor=\"end\">0</text><text x=\"83\" y=\"306\" text-anchor=\"middle\">2</text><text x=\"25\" y=\"251\" text-anchor=\"end\">2</text><text x=\"135\" y=\"306\" text-anchor=\"middle\">4</text><text x=\"25\" y=\"209\" text-anchor=\"end\">4</text><text x=\"187\" y=\"306\" text-anchor=\"middle\">6</text><text x=\"25\" y=\"167\" text-anchor=\"end\">6</text><text x=\"239\" y=\"306\" text-anchor=\"middle\">8</text><text x=\"25\" y=\"125\" text-anchor=\"end\">8</text><text x=\"291\" y=\"306\" text-anchor=\"middle\">10</text><text x=\"25\" y=\"83\" text-anchor=\"end\">10</text><text x=\"343\" y=\"306\" text-anchor=\"middle\">12</text><text x=\"25\" y=\"41\" text-anchor=\"end\">12</text><path d=\"M54 122h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 185h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 227h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M54 248h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 227h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M80 258.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M93.0 216.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M106 216.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M119.0 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M132 195.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M132 248h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M158 258.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M184 237.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M210 264.8h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M184 90.5h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><path d=\"M275.0 164h6m-3 -3v6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.5\"/><circle cx=\"213\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"226.0\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"213\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"226.0\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"239\" cy=\"111.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"252.0\" cy=\"106.25\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"101\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"278.0\" cy=\"90.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"239\" cy=\"132.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"252.0\" cy=\"122\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"122\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"265\" cy=\"143\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><circle cx=\"278.0\" cy=\"132.5\" r=\"3.5\" fill=\"none\" stroke=\"currentColor\"/><ellipse cx=\"248.1\" cy=\"113.6\" rx=\"55.9\" ry=\"42\" class=\"ml-boundary\"/><circle cx=\"244.2\" cy=\"116.75\" r=\"4\" fill=\"var(--primary)\"/><text x=\"236.2\" y=\"134.75\" text-anchor=\"end\">new ○</text></svg><figcaption>Qualitative sketch based on the scan. The line is an illustrative boundary.</figcaption></figure>"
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
    ],
    "trace": [
      {
        "title": "Centre the data",
        "description": "Subtract the sample means (4.5, 5).",
        "headers": [
          "Row",
          "Centred x₁",
          "Centred x₂"
        ],
        "rows": [
          [
            1,
            -2.5,
            -4
          ],
          [
            2,
            -1.5,
            0
          ],
          [
            3,
            -0.5,
            -2
          ],
          [
            4,
            0.5,
            1
          ],
          [
            5,
            1.5,
            2
          ],
          [
            6,
            2.5,
            3
          ]
        ],
        "lists": []
      },
      {
        "title": "Build the covariance matrix",
        "description": "Divide the cross-product matrix by five.",
        "headers": [
          "",
          "x₁",
          "x₂"
        ],
        "rows": [
          [
            "x₁",
            3.5,
            4.4
          ],
          [
            "x₂",
            4.4,
            6.8
          ]
        ],
        "lists": []
      },
      {
        "title": "Choose the top eigenvector",
        "description": "λ₁ ≈ 9.8492, with unit vector (0.5696, 0.8219). Project each centred sample onto that vector.",
        "headers": [],
        "rows": [],
        "lists": []
      }
    ],
    "answer": "<ol><li>Compute means x̄ = (4.5, 5). Subtract them to obtain (−2.5,−4), (−1.5,0), (−0.5,−2), (0.5,1), (1.5,2), (2.5,3).</li><li>The sums of squares and cross-products are 17.5, 34 and 22, respectively. Divide by n−1 = 5 to get covariance matrix [[3.5, 4.4], [4.4, 6.8]].</li><li>Set det(S−λI)=0: λ² − 10.3λ + 4.44 = 0. The eigenvalues are 9.8492 and 0.4508. The larger one explains 9.8492/10.3 ≈ 95.62% of the variance.</li><li>From (3.5−9.8492)v₁+4.4v₂=0, get v₂≈1.4430v₁. Normalize to <strong>v ≈ (0.5696, 0.8219)</strong>. Either overall sign is valid.</li><li>Project each centred row using PC1 = 0.5696(x₁−4.5)+0.8219(x₂−5). Scores: −4.7117, −0.8544, −1.9286, 1.1067, 2.4982, 3.8898.</li></ol>"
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
    ],
    "answer": "<p><strong>K-fold cross-validation.</strong> Partition the training data into K disjoint folds. Train K times, each time holding out a different fold for validation. Average the K validation scores and optionally report their spread. Fit preprocessing within each training fold to avoid leakage.</p><p>Example: for 100 records and K=5, train five models on 80 records and validate each on the other 20. Every record is validated exactly once. Average the five accuracies.</p>"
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
    ],
    "answer": "<ol><li>Let X include a column of ones when fitting an intercept. With E = Y−Xβ, the total squared error is EᵀE = Σ(yᵢ−xᵢᵀβ)².</li><li>Expand (Y−Xβ)ᵀ(Y−Xβ) = YᵀY−YᵀXβ−βᵀXᵀY+βᵀXᵀXβ.</li><li>The cross-terms are the same scalar, so SSE = <strong>YᵀY−2βᵀXᵀY+βᵀXᵀXβ</strong>. A 1/(2n) factor yields the commonly used scaled cost and leaves the minimizer unchanged.</li></ol>"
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
    ],
    "answer": "<ol><li>Differentiate SSE: ∇β = −2XᵀY + 2XᵀXβ. Set it to zero for the normal equation XᵀXβ = XᵀY.</li><li>When X has full column rank, <strong>β̂ = (XᵀX)⁻¹XᵀY</strong>. If rank deficient, use the pseudoinverse X⁺Y to obtain a minimum-norm least-squares solution.</li><li>The Hessian 2XᵀX is positive semidefinite, so a stationary solution minimizes SSE.</li></ol>"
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
    ],
    "trace": [
      {
        "title": "Evaluate root splits",
        "description": "Compare weighted Gini for the four prescribed binary splits.",
        "headers": [
          "Split",
          "Left counts",
          "Gini left",
          "Right counts",
          "Gini right",
          "Weighted Gini"
        ],
        "rows": [
          [
            "Price ({low, med} / {high})",
            "4Y, 4N",
            "0.5",
            "2Y, 1N",
            "0.4444",
            "(8/11)(0.5) + (3/11)(0.4444) = 0.4848"
          ],
          [
            "Maintenance ({high, med} / {low})",
            "4Y, 5N",
            "0.4938",
            "2Y, 0N",
            "0",
            "(9/11)(0.4938) + (2/11)(0) = 0.404"
          ],
          [
            "Capacity ({2} / {4,5})",
            "1Y, 2N",
            "0.4444",
            "5Y, 3N",
            "0.4688",
            "(3/11)(0.4444) + (8/11)(0.4688) = 0.4621"
          ],
          [
            "Airbag (yes / no)",
            "3Y, 3N",
            "0.5",
            "3Y, 2N",
            "0.48",
            "(6/11)(0.5) + (5/11)(0.48) = 0.4909"
          ]
        ],
        "lists": []
      },
      {
        "title": "Split the mixed child",
        "description": "Keep the pure low-maintenance leaf. Compare the remaining nontrivial splits on the nine mixed rows.",
        "headers": [
          "Split",
          "Left counts",
          "Gini left",
          "Right counts",
          "Gini right",
          "Weighted Gini"
        ],
        "rows": [
          [
            "Price ({low, med} / {high})",
            "2Y, 4N",
            "0.4444",
            "2Y, 1N",
            "0.4444",
            "(6/9)(0.4444) + (3/9)(0.4444) = 0.4444"
          ],
          [
            "Capacity ({2} / {4,5})",
            "0Y, 2N",
            "0",
            "4Y, 3N",
            "0.4898",
            "(2/9)(0) + (7/9)(0.4898) = 0.381"
          ],
          [
            "Airbag (yes / no)",
            "3Y, 3N",
            "0.5",
            "1Y, 2N",
            "0.4444",
            "(6/9)(0.5) + (3/9)(0.4444) = 0.4815"
          ]
        ],
        "lists": []
      },
      {
        "title": "Tree through level 1",
        "description": "Maintenance is the root. Capacity splits the mixed child.",
        "headers": [
          "Path",
          "Prediction",
          "Counts"
        ],
        "rows": [
          [
            "Low maintenance",
            "Yes",
            "2Y, 0N"
          ],
          [
            "High/med and capacity 2",
            "No",
            "0Y, 2N"
          ],
          [
            "High/med and capacity 4/5",
            "Yes by majority",
            "4Y, 3N"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>Use Gini(S) = 1 − p(Y)² − p(N)². The full dataset has 6 yes and 5 no, so its Gini is 60/121 ≈ 0.4959. Select the split with the smallest weighted child impurity.</p><h4>Level 0</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Split</th><th scope=\"col\">Left counts</th><th scope=\"col\">Gini left</th><th scope=\"col\">Right counts</th><th scope=\"col\">Gini right</th><th scope=\"col\">Weighted Gini</th></tr></thead><tbody><tr><td>Price ({low, med} / {high})</td><td>4Y, 4N</td><td>0.5</td><td>2Y, 1N</td><td>0.4444</td><td>(8/11)(0.5) + (3/11)(0.4444) = 0.4848</td></tr><tr><td>Maintenance ({high, med} / {low})</td><td>4Y, 5N</td><td>0.4938</td><td>2Y, 0N</td><td>0</td><td>(9/11)(0.4938) + (2/11)(0) = 0.404</td></tr><tr><td>Capacity ({2} / {4,5})</td><td>1Y, 2N</td><td>0.4444</td><td>5Y, 3N</td><td>0.4688</td><td>(3/11)(0.4444) + (8/11)(0.4688) = 0.4621</td></tr><tr><td>Airbag (yes / no)</td><td>3Y, 3N</td><td>0.5</td><td>3Y, 2N</td><td>0.48</td><td>(6/11)(0.5) + (5/11)(0.48) = 0.4909</td></tr></tbody></table></div><p>Maintenance gives the smallest value (0.4040). The low-maintenance branch is already pure.</p><pre><code>Maintenance\n├─ low → Yes (2Y, 0N)\n└─ high or med → mixed (4Y, 5N)</code></pre><h4>Level 1, high or medium maintenance</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Split</th><th scope=\"col\">Left counts</th><th scope=\"col\">Gini left</th><th scope=\"col\">Right counts</th><th scope=\"col\">Gini right</th><th scope=\"col\">Weighted Gini</th></tr></thead><tbody><tr><td>Price ({low, med} / {high})</td><td>2Y, 4N</td><td>0.4444</td><td>2Y, 1N</td><td>0.4444</td><td>(6/9)(0.4444) + (3/9)(0.4444) = 0.4444</td></tr><tr><td>Capacity ({2} / {4,5})</td><td>0Y, 2N</td><td>0</td><td>4Y, 3N</td><td>0.4898</td><td>(2/9)(0) + (7/9)(0.4898) = 0.381</td></tr><tr><td>Airbag (yes / no)</td><td>3Y, 3N</td><td>0.5</td><td>1Y, 2N</td><td>0.4444</td><td>(6/9)(0.5) + (3/9)(0.4444) = 0.4815</td></tr></tbody></table></div><p>Capacity gives the smallest value (0.3810). At this depth the 4-or-5 branch predicts Yes by majority and can be split again if growing the tree further.</p><pre><code>Maintenance\n├─ low → Yes (2Y, 0N)\n└─ high or med → Capacity\n   ├─ 2 → No (0Y, 2N)\n   └─ 4 or 5 → Yes by majority (4Y, 3N)</code></pre>"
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
    ],
    "trace": [
      {
        "title": "Merge A + B at 3",
        "description": "Take the smallest off-diagonal distance. With single linkage, recompute each distance to the merged cluster from the nearest pair of original points.",
        "headers": [
          "Cluster",
          "A",
          "B",
          "C",
          "D",
          "E"
        ],
        "rows": [
          [
            "A",
            "—",
            "3",
            "13",
            "21",
            "28"
          ],
          [
            "B",
            "3",
            "—",
            "10",
            "18",
            "25"
          ],
          [
            "C",
            "13",
            "10",
            "—",
            "8",
            "15"
          ],
          [
            "D",
            "21",
            "18",
            "8",
            "—",
            "7"
          ],
          [
            "E",
            "28",
            "25",
            "15",
            "7",
            "—"
          ]
        ],
        "lists": []
      },
      {
        "title": "Merge D + E at 7",
        "description": "Take the smallest off-diagonal distance. With single linkage, recompute each distance to the merged cluster from the nearest pair of original points.",
        "headers": [
          "Cluster",
          "C",
          "D",
          "E",
          "AB"
        ],
        "rows": [
          [
            "C",
            "—",
            "8",
            "15",
            "10"
          ],
          [
            "D",
            "8",
            "—",
            "7",
            "18"
          ],
          [
            "E",
            "15",
            "7",
            "—",
            "25"
          ],
          [
            "AB",
            "10",
            "18",
            "25",
            "—"
          ]
        ],
        "lists": []
      },
      {
        "title": "Merge C + DE at 8",
        "description": "Take the smallest off-diagonal distance. With single linkage, recompute each distance to the merged cluster from the nearest pair of original points.",
        "headers": [
          "Cluster",
          "C",
          "AB",
          "DE"
        ],
        "rows": [
          [
            "C",
            "—",
            "10",
            "8"
          ],
          [
            "AB",
            "10",
            "—",
            "18"
          ],
          [
            "DE",
            "8",
            "18",
            "—"
          ]
        ],
        "lists": []
      },
      {
        "title": "Merge AB + CDE at 10",
        "description": "Take the smallest off-diagonal distance. With single linkage, recompute each distance to the merged cluster from the nearest pair of original points.",
        "headers": [
          "Cluster",
          "AB",
          "CDE"
        ],
        "rows": [
          [
            "AB",
            "—",
            "10"
          ],
          [
            "CDE",
            "10",
            "—"
          ]
        ],
        "lists": []
      },
      {
        "title": "Dendrogram complete",
        "description": "Each merge joins the two indicated branches at its distance.",
        "headers": [
          "Left",
          "Right",
          "Height"
        ],
        "rows": [
          [
            "A",
            "B",
            "3"
          ],
          [
            "D",
            "E",
            "7"
          ],
          [
            "C",
            "DE",
            "8"
          ],
          [
            "AB",
            "CDE",
            "10"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>Use single linkage: d(U,V) = min d(u,v) over u ∈ U, v ∈ V. Merge the closest current clusters and update distances after every merge.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Step</th><th scope=\"col\">Merge</th><th scope=\"col\">Height</th></tr></thead><tbody><tr><td>1</td><td>A + B</td><td>3</td></tr><tr><td>2</td><td>D + E</td><td>7</td></tr><tr><td>3</td><td>C + DE</td><td>8</td></tr><tr><td>4</td><td>AB + CDE</td><td>10</td></tr></tbody></table></div><h4>Merge A + B at 3</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Cluster</th><th scope=\"col\">A</th><th scope=\"col\">B</th><th scope=\"col\">C</th><th scope=\"col\">D</th><th scope=\"col\">E</th></tr></thead><tbody><tr><td>A</td><td>—</td><td>3</td><td>13</td><td>21</td><td>28</td></tr><tr><td>B</td><td>3</td><td>—</td><td>10</td><td>18</td><td>25</td></tr><tr><td>C</td><td>13</td><td>10</td><td>—</td><td>8</td><td>15</td></tr><tr><td>D</td><td>21</td><td>18</td><td>8</td><td>—</td><td>7</td></tr><tr><td>E</td><td>28</td><td>25</td><td>15</td><td>7</td><td>—</td></tr></tbody></table></div><h4>Merge D + E at 7</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Cluster</th><th scope=\"col\">C</th><th scope=\"col\">D</th><th scope=\"col\">E</th><th scope=\"col\">AB</th></tr></thead><tbody><tr><td>C</td><td>—</td><td>8</td><td>15</td><td>10</td></tr><tr><td>D</td><td>8</td><td>—</td><td>7</td><td>18</td></tr><tr><td>E</td><td>15</td><td>7</td><td>—</td><td>25</td></tr><tr><td>AB</td><td>10</td><td>18</td><td>25</td><td>—</td></tr></tbody></table></div><h4>Merge C + DE at 8</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Cluster</th><th scope=\"col\">C</th><th scope=\"col\">AB</th><th scope=\"col\">DE</th></tr></thead><tbody><tr><td>C</td><td>—</td><td>10</td><td>8</td></tr><tr><td>AB</td><td>10</td><td>—</td><td>18</td></tr><tr><td>DE</td><td>8</td><td>18</td><td>—</td></tr></tbody></table></div><h4>Merge AB + CDE at 10</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Cluster</th><th scope=\"col\">AB</th><th scope=\"col\">CDE</th></tr></thead><tbody><tr><td>AB</td><td>—</td><td>10</td></tr><tr><td>CDE</td><td>10</td><td>—</td></tr></tbody></table></div><figure class=\"ml-solution-figure\"><svg viewBox=\"0 0 436 206\" role=\"img\" aria-label=\"Dendrogram with single linkage and labelled heights\" fill=\"currentColor\" font-family=\"system-ui, sans-serif\" font-size=\"12\"><path d=\"M40 24V177H424\" fill=\"none\" stroke=\"currentColor\" opacity=\".4\"/><text x=\"55\" y=\"196\" text-anchor=\"middle\">A</text><text x=\"137\" y=\"196\" text-anchor=\"middle\">B</text><text x=\"219\" y=\"196\" text-anchor=\"middle\">C</text><text x=\"301\" y=\"196\" text-anchor=\"middle\">D</text><text x=\"383\" y=\"196\" text-anchor=\"middle\">E</text><path d=\"M55 177.0V135.6H137V177.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"96.0\" y=\"129.6\" text-anchor=\"middle\">3</text><path d=\"M301 177.0V80.4H383V177.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"342.0\" y=\"74.4\" text-anchor=\"middle\">7</text><path d=\"M219 177.0V66.6H342.0V80.4\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"280.5\" y=\"60.599999999999994\" text-anchor=\"middle\">8</text><path d=\"M96.0 135.6V39.0H280.5V66.6\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"188.25\" y=\"33.0\" text-anchor=\"middle\">10</text></svg><figcaption>Merge heights are linkage distances.</figcaption></figure>"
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
    ],
    "trace": [
      {
        "title": "Forward pass for P1",
        "description": "Compute hidden sums, apply the threshold, and then compute both output activations. Zero activates to 1.",
        "headers": [
          "Pattern",
          "Input",
          "z₃",
          "z₄",
          "y₃",
          "y₄",
          "z₅",
          "z₆",
          "(y₅, y₆)"
        ],
        "rows": [
          [
            "P1",
            "(0, 0)",
            0,
            0,
            1,
            1,
            0,
            0,
            "(1, 1)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Forward pass for P2",
        "description": "Compute hidden sums, apply the threshold, and then compute both output activations. Zero activates to 1.",
        "headers": [
          "Pattern",
          "Input",
          "z₃",
          "z₄",
          "y₃",
          "y₄",
          "z₅",
          "z₆",
          "(y₅, y₆)"
        ],
        "rows": [
          [
            "P2",
            "(1, 0)",
            -2,
            4,
            0,
            1,
            -1,
            1,
            "(0, 1)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Forward pass for P3",
        "description": "Compute hidden sums, apply the threshold, and then compute both output activations. Zero activates to 1.",
        "headers": [
          "Pattern",
          "Input",
          "z₃",
          "z₄",
          "y₃",
          "y₄",
          "z₅",
          "z₆",
          "(y₅, y₆)"
        ],
        "rows": [
          [
            "P3",
            "(0, 1)",
            3,
            -1,
            1,
            0,
            1,
            -1,
            "(1, 0)"
          ]
        ],
        "lists": []
      },
      {
        "title": "Forward pass for P4",
        "description": "Compute hidden sums, apply the threshold, and then compute both output activations. Zero activates to 1.",
        "headers": [
          "Pattern",
          "Input",
          "z₃",
          "z₄",
          "y₃",
          "y₄",
          "z₅",
          "z₆",
          "(y₅, y₆)"
        ],
        "rows": [
          [
            "P4",
            "(1, 1)",
            1,
            3,
            1,
            1,
            0,
            0,
            "(1, 1)"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>Use the printed threshold f(v)=1 for v ≥ 0 and 0 otherwise. Hidden sums: z₃ = −2x₁+3x₂ and z₄ = 4x₁−x₂. Output sums: z₅ = y₃−y₄ and z₆ = −y₃+y₄. Apply the threshold at both layers.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Pattern</th><th scope=\"col\">Input</th><th scope=\"col\">z₃</th><th scope=\"col\">z₄</th><th scope=\"col\">y₃</th><th scope=\"col\">y₄</th><th scope=\"col\">z₅</th><th scope=\"col\">z₆</th><th scope=\"col\">(y₅, y₆)</th></tr></thead><tbody><tr><td>P1</td><td>(0, 0)</td><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td><td>0</td><td>(1, 1)</td></tr><tr><td>P2</td><td>(1, 0)</td><td>-2</td><td>4</td><td>0</td><td>1</td><td>-1</td><td>1</td><td>(0, 1)</td></tr><tr><td>P3</td><td>(0, 1)</td><td>3</td><td>-1</td><td>1</td><td>0</td><td>1</td><td>-1</td><td>(1, 0)</td></tr><tr><td>P4</td><td>(1, 1)</td><td>1</td><td>3</td><td>1</td><td>1</td><td>0</td><td>0</td><td>(1, 1)</td></tr></tbody></table></div>"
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
    ],
    "answer": "<p>For classification, choose K and a distance. Scale continuous features on training data when units differ. Apply the same transform to the query. In the Euclidean case d(x,q)=√Σⱼ(xⱼ−qⱼ)².</p><pre><code>predict(query, training, K):\n  measure the distance from query to every training row\n  sort rows by increasing distance\n  take the first K rows\n  count their class labels\n  return the most frequent label (resolve a tie with a fixed rule)</code></pre><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">K</th><th scope=\"col\">Boundary</th><th scope=\"col\">Typical bias and variance</th><th scope=\"col\">Risk</th></tr></thead><tbody><tr><td>Small</td><td>Local and irregular</td><td>Lower bias, higher variance</td><td>Sensitive to noise and individual samples.</td></tr><tr><td>Large</td><td>Smoother</td><td>Higher bias, lower variance</td><td>Can underfit or favour the majority class.</td></tr></tbody></table></div><p>Choose K by cross-validation. Odd K can reduce ties for binary classification, although distance ties still need a rule.</p>"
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
    ],
    "answer": "<p><strong>Bias</strong> is systematic deviation of the average fitted predictor from the underlying signal. <strong>Variance</strong> is the sensitivity of predictions to the choice of training sample. For squared error, expected test error decomposes into bias² + variance + irreducible noise.</p><p>Increasing flexibility can reduce approximation bias while making a model more sensitive to sample noise. Bagging averages or votes across models trained on bootstrap samples, reducing variance when their errors are not perfectly correlated. Boosting adds learners sequentially to focus on prior mistakes or residuals and can reduce bias, though excessive boosting can overfit noisy labels.</p>"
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
    ],
    "trace": [
      {
        "title": "Count and normalize term frequencies",
        "description": "Each present term appears once in this dataset. Divide by five for A and B, six for C.",
        "headers": [
          "Term",
          "TF A",
          "TF B",
          "TF C",
          "DF"
        ],
        "rows": [
          [
            "analysis",
            "0.2",
            "0",
            "0.1667",
            2
          ],
          [
            "data",
            "0.2",
            "0",
            "0.1667",
            2
          ],
          [
            "decision",
            "0",
            "0",
            "0.1667",
            1
          ],
          [
            "enables",
            "0",
            "0.2",
            "0",
            1
          ],
          [
            "improves",
            "0.2",
            "0",
            "0",
            1
          ],
          [
            "intelligent",
            "0",
            "0.2",
            "0.1667",
            2
          ],
          [
            "learning",
            "0.2",
            "0.2",
            "0",
            2
          ],
          [
            "machine",
            "0.2",
            "0.2",
            "0",
            2
          ],
          [
            "making",
            "0",
            "0",
            "0.1667",
            1
          ],
          [
            "supports",
            "0",
            "0",
            "0.1667",
            1
          ],
          [
            "systems",
            "0",
            "0.2",
            "0",
            1
          ]
        ],
        "lists": []
      },
      {
        "title": "Compute document frequency and IDF",
        "description": "Count documents that contain each term and apply ln(3/DF).",
        "headers": [
          "Term",
          "DF",
          "IDF"
        ],
        "rows": [
          [
            "analysis",
            2,
            "0.4055"
          ],
          [
            "data",
            2,
            "0.4055"
          ],
          [
            "decision",
            1,
            "1.0986"
          ],
          [
            "enables",
            1,
            "1.0986"
          ],
          [
            "improves",
            1,
            "1.0986"
          ],
          [
            "intelligent",
            2,
            "0.4055"
          ],
          [
            "learning",
            2,
            "0.4055"
          ],
          [
            "machine",
            2,
            "0.4055"
          ],
          [
            "making",
            1,
            "1.0986"
          ],
          [
            "supports",
            1,
            "1.0986"
          ],
          [
            "systems",
            1,
            "1.0986"
          ]
        ],
        "lists": []
      },
      {
        "title": "Multiply TF by IDF",
        "description": "Compute the product for each document separately. Absent terms have zero weight.",
        "headers": [
          "Term",
          "TF A",
          "TF B",
          "TF C",
          "DF",
          "IDF",
          "TF-IDF A",
          "TF-IDF B",
          "TF-IDF C"
        ],
        "rows": [
          [
            "analysis",
            "0.2",
            "0",
            "0.1667",
            2,
            "0.4055",
            "0.0811",
            "0",
            "0.0676"
          ],
          [
            "data",
            "0.2",
            "0",
            "0.1667",
            2,
            "0.4055",
            "0.0811",
            "0",
            "0.0676"
          ],
          [
            "decision",
            "0",
            "0",
            "0.1667",
            1,
            "1.0986",
            "0",
            "0",
            "0.1831"
          ],
          [
            "enables",
            "0",
            "0.2",
            "0",
            1,
            "1.0986",
            "0",
            "0.2197",
            "0"
          ],
          [
            "improves",
            "0.2",
            "0",
            "0",
            1,
            "1.0986",
            "0.2197",
            "0",
            "0"
          ],
          [
            "intelligent",
            "0",
            "0.2",
            "0.1667",
            2,
            "0.4055",
            "0",
            "0.0811",
            "0.0676"
          ],
          [
            "learning",
            "0.2",
            "0.2",
            "0",
            2,
            "0.4055",
            "0.0811",
            "0.0811",
            "0"
          ],
          [
            "machine",
            "0.2",
            "0.2",
            "0",
            2,
            "0.4055",
            "0.0811",
            "0.0811",
            "0"
          ],
          [
            "making",
            "0",
            "0",
            "0.1667",
            1,
            "1.0986",
            "0",
            "0",
            "0.1831"
          ],
          [
            "supports",
            "0",
            "0",
            "0.1667",
            1,
            "1.0986",
            "0",
            "0",
            "0.1831"
          ],
          [
            "systems",
            "0",
            "0.2",
            "0",
            1,
            "1.0986",
            "0",
            "0.2197",
            "0"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>Lowercase the text and split on whitespace. A and B have 5 tokens each; C has 6. Use normalized TF(t,d)=count(t,d)/|d| and unsmoothed IDF(t)=ln(3/DF(t)), as in the lecture formula. For example, “analysis” occurs once in A and C, so IDF=ln(3/2)≈0.4055; its TF-IDF in C is (1/6)(0.4055)≈0.0676.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Term</th><th scope=\"col\">TF A</th><th scope=\"col\">TF B</th><th scope=\"col\">TF C</th><th scope=\"col\">DF</th><th scope=\"col\">IDF</th><th scope=\"col\">TF-IDF A</th><th scope=\"col\">TF-IDF B</th><th scope=\"col\">TF-IDF C</th></tr></thead><tbody><tr><td>analysis</td><td>0.2</td><td>0</td><td>0.1667</td><td>2</td><td>0.4055</td><td>0.0811</td><td>0</td><td>0.0676</td></tr><tr><td>data</td><td>0.2</td><td>0</td><td>0.1667</td><td>2</td><td>0.4055</td><td>0.0811</td><td>0</td><td>0.0676</td></tr><tr><td>decision</td><td>0</td><td>0</td><td>0.1667</td><td>1</td><td>1.0986</td><td>0</td><td>0</td><td>0.1831</td></tr><tr><td>enables</td><td>0</td><td>0.2</td><td>0</td><td>1</td><td>1.0986</td><td>0</td><td>0.2197</td><td>0</td></tr><tr><td>improves</td><td>0.2</td><td>0</td><td>0</td><td>1</td><td>1.0986</td><td>0.2197</td><td>0</td><td>0</td></tr><tr><td>intelligent</td><td>0</td><td>0.2</td><td>0.1667</td><td>2</td><td>0.4055</td><td>0</td><td>0.0811</td><td>0.0676</td></tr><tr><td>learning</td><td>0.2</td><td>0.2</td><td>0</td><td>2</td><td>0.4055</td><td>0.0811</td><td>0.0811</td><td>0</td></tr><tr><td>machine</td><td>0.2</td><td>0.2</td><td>0</td><td>2</td><td>0.4055</td><td>0.0811</td><td>0.0811</td><td>0</td></tr><tr><td>making</td><td>0</td><td>0</td><td>0.1667</td><td>1</td><td>1.0986</td><td>0</td><td>0</td><td>0.1831</td></tr><tr><td>supports</td><td>0</td><td>0</td><td>0.1667</td><td>1</td><td>1.0986</td><td>0</td><td>0</td><td>0.1831</td></tr><tr><td>systems</td><td>0</td><td>0.2</td><td>0</td><td>1</td><td>1.0986</td><td>0</td><td>0.2197</td><td>0</td></tr></tbody></table></div>"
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
    ],
    "answer": "<ol><li>Rewrite h(z)=eᶻ/(1+eᶻ)=(1+e⁻ᶻ)⁻¹. Since z=θ₀+θ₁x₁+θ₂x₂, ∂z/∂θ₁=x₁.</li><li>Differentiate h with respect to z: dh/dz=−(1+e⁻ᶻ)⁻²(−e⁻ᶻ)=e⁻ᶻ/(1+e⁻ᶻ)².</li><li>Since h=1/(1+e⁻ᶻ) and 1−h=e⁻ᶻ/(1+e⁻ᶻ), multiply by x₁ to obtain <strong>∂h/∂θ₁=h(x)(1−h(x))x₁</strong>.</li></ol>"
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
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Aspect</th><th scope=\"col\">Bagging</th><th scope=\"col\">Boosting</th></tr></thead><tbody><tr><td>Training order</td><td>Learners train independently, often in parallel.</td><td>Learners train sequentially.</td></tr><tr><td>Training signal</td><td>Each learner usually receives a bootstrap sample.</td><td>Later learners focus on weighted mistakes or residuals.</td></tr><tr><td>Typical effect</td><td>Reduces variance.</td><td>Often reduces bias.</td></tr><tr><td>Combination</td><td>Usually equal voting or averaging.</td><td>Typically a weighted or additive prediction.</td></tr><tr><td>Noise</td><td>Averaging can stabilize noisy predictions.</td><td>Can emphasize noisy labels if poorly tuned.</td></tr><tr><td>Examples</td><td>Bagged decision trees; random forests add feature randomization.</td><td>AdaBoost and gradient boosting.</td></tr></tbody></table></div>"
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
    ],
    "trace": [
      {
        "title": "Hidden layer",
        "description": "Sum incoming weighted inputs, add the bias, then apply sigmoid.",
        "headers": [
          "Neuron",
          "Weighted sum expression",
          "Weighted sum",
          "Sigmoid output"
        ],
        "rows": [
          [
            "h1",
            "(0.2)(-0.2) + (0.7)(0.5) + (0.3)(0.2) + 0.6",
            "0.97",
            "0.725119"
          ],
          [
            "h2",
            "(0.2)(0.1) + (0.7)(-0.4) + (0.3)(0.3) + 0.6",
            "0.43",
            "0.605874"
          ]
        ],
        "lists": []
      },
      {
        "title": "Output layer",
        "description": "Use the two hidden activations as inputs.",
        "headers": [
          "Neuron",
          "Weighted sum expression",
          "Weighted sum",
          "Sigmoid output"
        ],
        "rows": [
          [
            "O1",
            "(0.725119)(-0.3) + (0.605874)(0.6) + 0.3",
            "0.445988",
            "0.609685"
          ],
          [
            "O2",
            "(0.725119)(0.4) + (0.605874)(-0.5) + 0.3",
            "0.287111",
            "0.571289"
          ]
        ],
        "lists": []
      },
      {
        "title": "Calculate output loss",
        "description": "Sum of squared errors ≈ 0.2222068.",
        "headers": [],
        "rows": [],
        "lists": []
      }
    ],
    "answer": "<p>Use σ(z)=1/(1+e⁻ᶻ). Add the shown bias to each neuron in its layer and use unrounded activations in downstream calculations.</p><h4>Hidden layer</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Neuron</th><th scope=\"col\">Weighted sum expression</th><th scope=\"col\">Weighted sum</th><th scope=\"col\">Sigmoid output</th></tr></thead><tbody><tr><td>h1</td><td>(0.2)(-0.2) + (0.7)(0.5) + (0.3)(0.2) + 0.6</td><td>0.97</td><td>0.725119</td></tr><tr><td>h2</td><td>(0.2)(0.1) + (0.7)(-0.4) + (0.3)(0.3) + 0.6</td><td>0.43</td><td>0.605874</td></tr></tbody></table></div><h4>Output layer</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Neuron</th><th scope=\"col\">Weighted sum expression</th><th scope=\"col\">Weighted sum</th><th scope=\"col\">Sigmoid output</th></tr></thead><tbody><tr><td>O1</td><td>(0.725119)(-0.3) + (0.605874)(0.6) + 0.3</td><td>0.445988</td><td>0.609685</td></tr><tr><td>O2</td><td>(0.725119)(0.4) + (0.605874)(-0.5) + 0.3</td><td>0.287111</td><td>0.571289</td></tr></tbody></table></div><p>Sum of squared errors: [(O₁−0.6)²+(O₂−0.1)²] = (0.0000938 + 0.222113) = <strong>0.2222068</strong>.</p>"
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
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Aspect</th><th scope=\"col\">Single perceptron</th><th scope=\"col\">Multilayer perceptron</th></tr></thead><tbody><tr><td>Architecture</td><td>Inputs feed one trainable neuron.</td><td>One or more hidden layers feed the output layer.</td></tr><tr><td>Decision boundary</td><td>A linear hyperplane in the supplied features.</td><td>Nonlinear boundaries with nonlinear activations.</td></tr><tr><td>Activation</td><td>Typically a hard step for binary classification.</td><td>Differentiable or almost-everywhere differentiable hidden activations, such as sigmoid, tanh or ReLU.</td></tr><tr><td>Learning</td><td>Perceptron update on mistaken labels.</td><td>Backpropagation with a gradient-based optimizer.</td></tr><tr><td>Capability</td><td>Separates linearly separable data; cannot solve XOR by itself.</td><td>Can represent XOR and more complex functions.</td></tr><tr><td>Typical applications</td><td>Simple, linear binary classification.</td><td>Nonlinear classification and regression.</td></tr></tbody></table></div>"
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
        8
      ],
      [
        "ml-02-02",
        9
      ]
    ],
    "answer": "<p>Transformation puts features on useful scales. Without scaling, large-unit features can dominate distance measures, and uneven scales can slow gradient descent. Fit scale parameters on training data and reuse them for validation and test data.</p><p>Example: for {10, 20, 40}, min = 10, max = 40, mean = 70/3. Use range = 30.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Input</th><th scope=\"col\">Min-max (x−min)/(max−min)</th><th scope=\"col\">Mean normalization (x−mean)/(max−min)</th></tr></thead><tbody><tr><td>10</td><td>0</td><td>−0.4444</td></tr><tr><td>20</td><td>0.3333</td><td>−0.1111</td></tr><tr><td>40</td><td>1</td><td>0.5556</td></tr></tbody></table></div><p>Min-max has a training range of [0,1]; mean normalization centres the training feature at zero. If the range is zero, handle the constant column before dividing.</p>"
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
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Function</th><th scope=\"col\">Expression</th><th scope=\"col\">Range</th></tr></thead><tbody><tr><td>Sigmoid</td><td>σ(z)=1/(1+e⁻ᶻ)</td><td>(0,1)</td></tr><tr><td>Tanh</td><td>tanh(z)=(eᶻ−e⁻ᶻ)/(eᶻ+e⁻ᶻ)</td><td>(−1,1)</td></tr></tbody></table></div><p>Composing affine maps with identity activations is still one affine map, regardless of depth. Nonlinear activations let hidden layers generate nonlinear features and boundaries and represent patterns such as XOR. Sigmoid and tanh are differentiable, so backpropagation can compute gradients. Both can saturate for large input magnitudes.</p>"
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
    ],
    "answer": "<p><strong>Support</strong> is the fraction of all transactions that contain both sides of the rule. <strong>Confidence</strong> is the fraction of transactions containing the antecedent that also contain the consequent. In Q1(b), Bread occurs in 7 of 9 baskets, Milk in 6, and both in 4. For Bread → Milk, support = 4/9 ≈ 44.44% and confidence = 4/7 ≈ 57.14%. Reversing the rule leaves support unchanged but yields confidence 4/6 ≈ 66.67%.</p>"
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
    ],
    "trace": [
      {
        "title": "Size 1 candidates",
        "description": "Support count ≥ 3. Count each listed candidate by scanning the transactions.",
        "headers": [
          "Itemset",
          "Support count",
          "Support",
          "Decision"
        ],
        "rows": [
          [
            "Bread",
            7,
            "77.78%",
            "Keep"
          ],
          [
            "Cereal",
            6,
            "66.67%",
            "Keep"
          ],
          [
            "Milk",
            6,
            "66.67%",
            "Keep"
          ],
          [
            "Sugar",
            2,
            "22.22%",
            "Below threshold"
          ]
        ],
        "lists": []
      },
      {
        "title": "Size 2 candidates",
        "description": "Support count ≥ 3. Count each listed candidate by scanning the transactions.",
        "headers": [
          "Itemset",
          "Support count",
          "Support",
          "Decision"
        ],
        "rows": [
          [
            "Bread, Cereal",
            4,
            "44.44%",
            "Keep"
          ],
          [
            "Bread, Milk",
            4,
            "44.44%",
            "Keep"
          ],
          [
            "Bread, Sugar",
            2,
            "22.22%",
            "Below threshold"
          ],
          [
            "Cereal, Milk",
            4,
            "44.44%",
            "Keep"
          ],
          [
            "Cereal, Sugar",
            0,
            "0%",
            "Below threshold"
          ],
          [
            "Milk, Sugar",
            1,
            "11.11%",
            "Below threshold"
          ]
        ],
        "lists": []
      },
      {
        "title": "Size 3 candidates",
        "description": "Support count ≥ 3. Count each listed candidate by scanning the transactions.",
        "headers": [
          "Itemset",
          "Support count",
          "Support",
          "Decision"
        ],
        "rows": [
          [
            "Bread, Cereal, Milk",
            2,
            "22.22%",
            "Below threshold"
          ],
          [
            "Bread, Cereal, Sugar",
            0,
            "0%",
            "Below threshold"
          ],
          [
            "Bread, Milk, Sugar",
            1,
            "11.11%",
            "Below threshold"
          ],
          [
            "Cereal, Milk, Sugar",
            0,
            "0%",
            "Below threshold"
          ]
        ],
        "lists": []
      },
      {
        "title": "Size 4 candidates",
        "description": "Support count ≥ 3. Count each listed candidate by scanning the transactions.",
        "headers": [
          "Itemset",
          "Support count",
          "Support",
          "Decision"
        ],
        "rows": [
          [
            "Bread, Cereal, Milk, Sugar",
            0,
            "0%",
            "Below threshold"
          ]
        ],
        "lists": []
      },
      {
        "title": "Generate and rank the rules",
        "description": "For each frequent set, choose each nonempty proper subset as the antecedent. Minimum confidence is 50%.",
        "headers": [
          "Rule",
          "Support",
          "Confidence calculation",
          "Decision"
        ],
        "rows": [
          [
            "Cereal → Bread",
            "44.44%",
            "4/6 = 66.67%",
            "Strong"
          ],
          [
            "Cereal → Milk",
            "44.44%",
            "4/6 = 66.67%",
            "Strong"
          ],
          [
            "Milk → Bread",
            "44.44%",
            "4/6 = 66.67%",
            "Strong"
          ],
          [
            "Milk → Cereal",
            "44.44%",
            "4/6 = 66.67%",
            "Strong"
          ],
          [
            "Bread → Cereal",
            "44.44%",
            "4/7 = 57.14%",
            "Strong"
          ],
          [
            "Bread → Milk",
            "44.44%",
            "4/7 = 57.14%",
            "Strong"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>Support(X → Y) = count(X ∪ Y)/N. Confidence(X → Y) = count(X ∪ Y)/count(X). Lift = confidence(X → Y)/support(Y). Lift above 1 indicates positive association.</p><p>Minimum support count is 3 of 9 transactions. Minimum confidence is 50%.</p><h4>Size 1 candidates</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Itemset</th><th scope=\"col\">Support count</th><th scope=\"col\">Support</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>Bread</td><td>7</td><td>77.78%</td><td>Keep</td></tr><tr><td>Cereal</td><td>6</td><td>66.67%</td><td>Keep</td></tr><tr><td>Milk</td><td>6</td><td>66.67%</td><td>Keep</td></tr><tr><td>Sugar</td><td>2</td><td>22.22%</td><td>Below threshold</td></tr></tbody></table></div><h4>Size 2 candidates</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Itemset</th><th scope=\"col\">Support count</th><th scope=\"col\">Support</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>Bread, Cereal</td><td>4</td><td>44.44%</td><td>Keep</td></tr><tr><td>Bread, Milk</td><td>4</td><td>44.44%</td><td>Keep</td></tr><tr><td>Bread, Sugar</td><td>2</td><td>22.22%</td><td>Below threshold</td></tr><tr><td>Cereal, Milk</td><td>4</td><td>44.44%</td><td>Keep</td></tr><tr><td>Cereal, Sugar</td><td>0</td><td>0%</td><td>Below threshold</td></tr><tr><td>Milk, Sugar</td><td>1</td><td>11.11%</td><td>Below threshold</td></tr></tbody></table></div><h4>Size 3 candidates</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Itemset</th><th scope=\"col\">Support count</th><th scope=\"col\">Support</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>Bread, Cereal, Milk</td><td>2</td><td>22.22%</td><td>Below threshold</td></tr><tr><td>Bread, Cereal, Sugar</td><td>0</td><td>0%</td><td>Below threshold</td></tr><tr><td>Bread, Milk, Sugar</td><td>1</td><td>11.11%</td><td>Below threshold</td></tr><tr><td>Cereal, Milk, Sugar</td><td>0</td><td>0%</td><td>Below threshold</td></tr></tbody></table></div><h4>Size 4 candidates</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Itemset</th><th scope=\"col\">Support count</th><th scope=\"col\">Support</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>Bread, Cereal, Milk, Sugar</td><td>0</td><td>0%</td><td>Below threshold</td></tr></tbody></table></div><h4>Rules from the frequent itemsets</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Rule</th><th scope=\"col\">Support</th><th scope=\"col\">Confidence calculation</th><th scope=\"col\">Decision</th></tr></thead><tbody><tr><td>Cereal → Bread</td><td>44.44%</td><td>4/6 = 66.67%</td><td>Strong</td></tr><tr><td>Cereal → Milk</td><td>44.44%</td><td>4/6 = 66.67%</td><td>Strong</td></tr><tr><td>Milk → Bread</td><td>44.44%</td><td>4/6 = 66.67%</td><td>Strong</td></tr><tr><td>Milk → Cereal</td><td>44.44%</td><td>4/6 = 66.67%</td><td>Strong</td></tr><tr><td>Bread → Cereal</td><td>44.44%</td><td>4/7 = 57.14%</td><td>Strong</td></tr><tr><td>Bread → Milk</td><td>44.44%</td><td>4/7 = 57.14%</td><td>Strong</td></tr></tbody></table></div>"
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
    ],
    "trace": [
      {
        "title": "Compare root information gains",
        "description": "Travel cost gives the highest information gain.",
        "headers": [
          "Attribute",
          "Child class counts",
          "Weighted entropy",
          "Information gain"
        ],
        "rows": [
          [
            "Gender",
            "F: Bus 1, Car 2, Train 1; M: Bus 3, Car 1",
            "1.1556",
            "0.25"
          ],
          [
            "Car ownership",
            "0: Bus 2; 1: Bus 2, Car 1, Train 1; 2: Car 2",
            "0.75",
            "0.6556"
          ],
          [
            "Travel cost",
            "Cheap: Bus 4, Train 1; Expensive: Car 3",
            "0.4512",
            "0.9544"
          ],
          [
            "Income",
            "High: Car 2; Low: Bus 2; Medium: Bus 2, Car 1, Train 1",
            "0.75",
            "0.6556"
          ]
        ],
        "lists": []
      },
      {
        "title": "Split the Cheap subset",
        "description": "Gender has the largest information gain in this subset.",
        "headers": [
          "Attribute",
          "Child class counts",
          "Weighted entropy",
          "Information gain"
        ],
        "rows": [
          [
            "Gender",
            "F: Bus 1, Train 1; M: Bus 3",
            "0.4",
            "0.3219"
          ],
          [
            "Car ownership",
            "0: Bus 2; 1: Bus 2, Train 1",
            "0.551",
            "0.171"
          ],
          [
            "Income",
            "Low: Bus 2; Medium: Bus 2, Train 1",
            "0.551",
            "0.171"
          ]
        ],
        "lists": []
      },
      {
        "title": "Finish the tree and apply a fallback",
        "description": "The remaining mixed branch splits on car ownership or income. “Standard” is unseen at the root.",
        "headers": [
          "Condition",
          "Prediction"
        ],
        "rows": [
          [
            "Expensive",
            "Car"
          ],
          [
            "Cheap and Male",
            "Bus"
          ],
          [
            "Cheap, Female and 0 cars",
            "Bus"
          ],
          [
            "Cheap, Female and 1 car",
            "Train"
          ],
          [
            "Standard (unseen)",
            "Bus using overall majority"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>H(S) = −Σpᵢ log₂pᵢ and IG = H(parent) − Σ(|child|/|parent|)H(child). The label counts are 4 Bus, 3 Car and 1 Train, so H(S) = 1.4056.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Attribute</th><th scope=\"col\">Child class counts</th><th scope=\"col\">Weighted entropy</th><th scope=\"col\">Information gain</th></tr></thead><tbody><tr><td>Gender</td><td>F: Bus 1, Car 2, Train 1; M: Bus 3, Car 1</td><td>1.1556</td><td>0.25</td></tr><tr><td>Car ownership</td><td>0: Bus 2; 1: Bus 2, Car 1, Train 1; 2: Car 2</td><td>0.75</td><td>0.6556</td></tr><tr><td>Travel cost</td><td>Cheap: Bus 4, Train 1; Expensive: Car 3</td><td>0.4512</td><td>0.9544</td></tr><tr><td>Income</td><td>High: Car 2; Low: Bus 2; Medium: Bus 2, Car 1, Train 1</td><td>0.75</td><td>0.6556</td></tr></tbody></table></div><p>Split first on Travel cost. Expensive is pure Car. Cheap contains 4 Bus and 1 Train (H = 0.7219).</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Attribute</th><th scope=\"col\">Child class counts</th><th scope=\"col\">Weighted entropy</th><th scope=\"col\">Information gain</th></tr></thead><tbody><tr><td>Gender</td><td>F: Bus 1, Train 1; M: Bus 3</td><td>0.4</td><td>0.3219</td></tr><tr><td>Car ownership</td><td>0: Bus 2; 1: Bus 2, Train 1</td><td>0.551</td><td>0.171</td></tr><tr><td>Income</td><td>Low: Bus 2; Medium: Bus 2, Train 1</td><td>0.551</td><td>0.171</td></tr></tbody></table></div><p>For Cheap, choose Gender. Male is all Bus. In the Female branch, either ownership or income is a perfect split. Using ownership gives:</p><pre><code>Travel cost\n├─ Expensive → Car\n└─ Cheap → Gender\n   ├─ Male → Bus\n   └─ Female → Car ownership\n      ├─ 0 → Bus\n      └─ 1 → Train</code></pre><p><strong>Rules:</strong> Expensive → Car. Cheap + Male → Bus. Cheap + Female + ownership 0 → Bus. Cheap + Female + ownership 1 → Train.</p><p><strong>Prediction with a stated fallback:</strong> “Standard” never appears at the root. Ordinary ID3 provides no branch for it. With the parent-majority fallback, predict <strong>Bus</strong> (4/8); mapping “standard” to another category would need a separate assumption.</p>"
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
    ],
    "trace": [
      {
        "title": "Iteration 1",
        "description": "Old centroids: 1, 3. New centroids: 1.5, 8.25.",
        "headers": [
          "Point",
          "Distance to A",
          "Distance to B",
          "Assignment"
        ],
        "rows": [
          [
            1,
            "0",
            "2",
            "A"
          ],
          [
            2,
            "1",
            "1",
            "A"
          ],
          [
            3,
            "2",
            "0",
            "B"
          ],
          [
            9,
            "8",
            "6",
            "B"
          ],
          [
            10,
            "9",
            "7",
            "B"
          ],
          [
            11,
            "10",
            "8",
            "B"
          ]
        ],
        "lists": []
      },
      {
        "title": "Iteration 2",
        "description": "Old centroids: 1.5, 8.25. New centroids: 2, 10.",
        "headers": [
          "Point",
          "Distance to A",
          "Distance to B",
          "Assignment"
        ],
        "rows": [
          [
            1,
            "0.5",
            "7.25",
            "A"
          ],
          [
            2,
            "0.5",
            "6.25",
            "A"
          ],
          [
            3,
            "1.5",
            "5.25",
            "A"
          ],
          [
            9,
            "7.5",
            "0.75",
            "B"
          ],
          [
            10,
            "8.5",
            "1.75",
            "B"
          ],
          [
            11,
            "9.5",
            "2.75",
            "B"
          ]
        ],
        "lists": []
      },
      {
        "title": "Iteration 3",
        "description": "Old centroids: 2, 10. New centroids: 2, 10.",
        "headers": [
          "Point",
          "Distance to A",
          "Distance to B",
          "Assignment"
        ],
        "rows": [
          [
            1,
            "1",
            "9",
            "A"
          ],
          [
            2,
            "0",
            "8",
            "A"
          ],
          [
            3,
            "1",
            "7",
            "A"
          ],
          [
            9,
            "7",
            "1",
            "B"
          ],
          [
            10,
            "8",
            "0",
            "B"
          ],
          [
            11,
            "9",
            "1",
            "B"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<ol><li>Choose K and initial centroids. Assign each point to its nearest centroid; in this example break ties toward cluster A.</li><li>Recompute each centroid as the mean of its assigned points. Repeat assignment and update until centroids or assignments stop changing. The algorithm reduces the within-cluster sum of squared distances (WCSS).</li><li>Example: use K=2 on {1,2,3,9,10,11}, starting at (1,3). After the first assignment, means are (1+2)/2=1.5 and (3+9+10+11)/4=8.25. The next assignment gives final means 2 and 10, unchanged in the third iteration.</li></ol><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Iteration</th><th scope=\"col\">A</th><th scope=\"col\">B</th><th scope=\"col\">Updated A</th><th scope=\"col\">Updated B</th></tr></thead><tbody><tr><td>1</td><td>1, 2</td><td>3, 9, 10, 11</td><td>1.5</td><td>8.25</td></tr><tr><td>2</td><td>1, 2, 3</td><td>9, 10, 11</td><td>2</td><td>10</td></tr><tr><td>3</td><td>1, 2, 3</td><td>9, 10, 11</td><td>2</td><td>10</td></tr></tbody></table></div><p><strong>Elbow method:</strong> fit several K values, ideally with multiple starts, and plot WCSS against K. Choose where extra clusters give much smaller improvements. For the example, optimal WCSS falls from 100 for K=1 to 4 for K=2, then to 2.5 for K=3. K=2 is the elbow.</p>"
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
    ],
    "trace": [
      {
        "title": "Merge 1 + 2 at 0.1",
        "description": "Take the smallest off-diagonal distance. With complete linkage, recompute each distance to the merged cluster from the farthest pair of original points.",
        "headers": [
          "Cluster",
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "rows": [
          [
            "1",
            "—",
            "0.1",
            "0.41",
            "0.55",
            "0.35"
          ],
          [
            "2",
            "0.1",
            "—",
            "0.64",
            "0.47",
            "0.98"
          ],
          [
            "3",
            "0.41",
            "0.64",
            "—",
            "0.44",
            "0.85"
          ],
          [
            "4",
            "0.55",
            "0.47",
            "0.44",
            "—",
            "0.76"
          ],
          [
            "5",
            "0.35",
            "0.98",
            "0.85",
            "0.76",
            "—"
          ]
        ],
        "lists": []
      },
      {
        "title": "Merge 3 + 4 at 0.44",
        "description": "Take the smallest off-diagonal distance. With complete linkage, recompute each distance to the merged cluster from the farthest pair of original points.",
        "headers": [
          "Cluster",
          "3",
          "4",
          "5",
          "12"
        ],
        "rows": [
          [
            "3",
            "—",
            "0.44",
            "0.85",
            "0.64"
          ],
          [
            "4",
            "0.44",
            "—",
            "0.76",
            "0.55"
          ],
          [
            "5",
            "0.85",
            "0.76",
            "—",
            "0.98"
          ],
          [
            "12",
            "0.64",
            "0.55",
            "0.98",
            "—"
          ]
        ],
        "lists": []
      },
      {
        "title": "Merge 12 + 34 at 0.64",
        "description": "Take the smallest off-diagonal distance. With complete linkage, recompute each distance to the merged cluster from the farthest pair of original points.",
        "headers": [
          "Cluster",
          "5",
          "12",
          "34"
        ],
        "rows": [
          [
            "5",
            "—",
            "0.98",
            "0.85"
          ],
          [
            "12",
            "0.98",
            "—",
            "0.64"
          ],
          [
            "34",
            "0.85",
            "0.64",
            "—"
          ]
        ],
        "lists": []
      },
      {
        "title": "Merge 1234 + 5 at 0.98",
        "description": "Take the smallest off-diagonal distance. With complete linkage, recompute each distance to the merged cluster from the farthest pair of original points.",
        "headers": [
          "Cluster",
          "5",
          "1234"
        ],
        "rows": [
          [
            "5",
            "—",
            "0.98"
          ],
          [
            "1234",
            "0.98",
            "—"
          ]
        ],
        "lists": []
      },
      {
        "title": "Dendrogram complete",
        "description": "Each merge joins the two indicated branches at its distance.",
        "headers": [
          "Left",
          "Right",
          "Height"
        ],
        "rows": [
          [
            "1",
            "2",
            "0.1"
          ],
          [
            "3",
            "4",
            "0.44"
          ],
          [
            "12",
            "34",
            "0.64"
          ],
          [
            "1234",
            "5",
            "0.98"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>The cluster labels use 1 for P1, 2 for P2, and so on. For example, 12 represents {P1, P2}.</p><p>Use complete linkage: d(U,V) = max d(u,v) over u ∈ U, v ∈ V. Merge the closest current clusters and update distances after every merge.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Step</th><th scope=\"col\">Merge</th><th scope=\"col\">Height</th></tr></thead><tbody><tr><td>1</td><td>1 + 2</td><td>0.1</td></tr><tr><td>2</td><td>3 + 4</td><td>0.44</td></tr><tr><td>3</td><td>12 + 34</td><td>0.64</td></tr><tr><td>4</td><td>1234 + 5</td><td>0.98</td></tr></tbody></table></div><h4>Merge 1 + 2 at 0.1</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Cluster</th><th scope=\"col\">1</th><th scope=\"col\">2</th><th scope=\"col\">3</th><th scope=\"col\">4</th><th scope=\"col\">5</th></tr></thead><tbody><tr><td>1</td><td>—</td><td>0.1</td><td>0.41</td><td>0.55</td><td>0.35</td></tr><tr><td>2</td><td>0.1</td><td>—</td><td>0.64</td><td>0.47</td><td>0.98</td></tr><tr><td>3</td><td>0.41</td><td>0.64</td><td>—</td><td>0.44</td><td>0.85</td></tr><tr><td>4</td><td>0.55</td><td>0.47</td><td>0.44</td><td>—</td><td>0.76</td></tr><tr><td>5</td><td>0.35</td><td>0.98</td><td>0.85</td><td>0.76</td><td>—</td></tr></tbody></table></div><h4>Merge 3 + 4 at 0.44</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Cluster</th><th scope=\"col\">3</th><th scope=\"col\">4</th><th scope=\"col\">5</th><th scope=\"col\">12</th></tr></thead><tbody><tr><td>3</td><td>—</td><td>0.44</td><td>0.85</td><td>0.64</td></tr><tr><td>4</td><td>0.44</td><td>—</td><td>0.76</td><td>0.55</td></tr><tr><td>5</td><td>0.85</td><td>0.76</td><td>—</td><td>0.98</td></tr><tr><td>12</td><td>0.64</td><td>0.55</td><td>0.98</td><td>—</td></tr></tbody></table></div><h4>Merge 12 + 34 at 0.64</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Cluster</th><th scope=\"col\">5</th><th scope=\"col\">12</th><th scope=\"col\">34</th></tr></thead><tbody><tr><td>5</td><td>—</td><td>0.98</td><td>0.85</td></tr><tr><td>12</td><td>0.98</td><td>—</td><td>0.64</td></tr><tr><td>34</td><td>0.85</td><td>0.64</td><td>—</td></tr></tbody></table></div><h4>Merge 1234 + 5 at 0.98</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Cluster</th><th scope=\"col\">5</th><th scope=\"col\">1234</th></tr></thead><tbody><tr><td>5</td><td>—</td><td>0.98</td></tr><tr><td>1234</td><td>0.98</td><td>—</td></tr></tbody></table></div><figure class=\"ml-solution-figure\"><svg viewBox=\"0 0 436 206\" role=\"img\" aria-label=\"Dendrogram with complete linkage and labelled heights\" fill=\"currentColor\" font-family=\"system-ui, sans-serif\" font-size=\"12\"><path d=\"M40 24V177H424\" fill=\"none\" stroke=\"currentColor\" opacity=\".4\"/><text x=\"55\" y=\"196\" text-anchor=\"middle\">1</text><text x=\"137\" y=\"196\" text-anchor=\"middle\">2</text><text x=\"219\" y=\"196\" text-anchor=\"middle\">3</text><text x=\"301\" y=\"196\" text-anchor=\"middle\">4</text><text x=\"383\" y=\"196\" text-anchor=\"middle\">5</text><path d=\"M55 177.0V162.91836734693877H137V177.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"96.0\" y=\"156.91836734693877\" text-anchor=\"middle\">0.1</text><path d=\"M219 177.0V115.0408163265306H301V177.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"260.0\" y=\"109.0408163265306\" text-anchor=\"middle\">0.44</text><path d=\"M96.0 162.91836734693877V86.87755102040815H260.0V115.0408163265306\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"178.0\" y=\"80.87755102040815\" text-anchor=\"middle\">0.64</text><path d=\"M178.0 86.87755102040815V39.0H383V177.0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"/><text x=\"280.5\" y=\"33.0\" text-anchor=\"middle\">0.98</text></svg><figcaption>Merge heights are linkage distances.</figcaption></figure>"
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
    ],
    "answer": "<ol><li>The printed expression is the logit z = −3.6 + 0.6 Age + 1.2 Medications. Convert to probability p = 1/(1+e⁻ᶻ).</li><li>For age 35 and two medications, z=−3.6+21+2.4=19.8, so p≈0.9999999975.</li><li>For p≥0.90 require z≥ln(0.9/0.1)=ln 9≈2.1972. At age 50, z=26.4+1.2m. This already exceeds 2.1972 at m=0, so <strong>zero medications</strong> suffice when the count is a nonnegative integer.</li><li>Use p≥0.5 as the classification threshold. Every printed training case has z>0, so each is predicted as readmitted.</li></ol><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Age</th><th scope=\"col\">Medications</th><th scope=\"col\">Actual</th><th scope=\"col\">z</th><th scope=\"col\">p</th><th scope=\"col\">Predicted</th></tr></thead><tbody><tr><td>45</td><td>2</td><td>0</td><td>25.8</td><td>1.0000000000</td><td>1</td></tr><tr><td>28</td><td>1</td><td>1</td><td>14.4</td><td>0.9999994426</td><td>1</td></tr><tr><td>52</td><td>3</td><td>0</td><td>31.2</td><td>1.0000000000</td><td>1</td></tr><tr><td>38</td><td>2</td><td>0</td><td>21.6</td><td>0.9999999996</td><td>1</td></tr><tr><td>29</td><td>1</td><td>1</td><td>15</td><td>0.9999996941</td><td>1</td></tr><tr><td>47</td><td>3</td><td>0</td><td>28.2</td><td>1.0000000000</td><td>1</td></tr></tbody></table></div><p><strong>Training accuracy = 2/6 = 33.33%.</strong> The printed model saturates on the given ages and is a poor fit to these labels.</p>"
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
    ],
    "answer": "<ol><li>Regularization adds a cost for model complexity. Ridge penalizes large coefficients, which usually reduces variance and improves performance when features are correlated or the model overfits. Standardize numeric predictors when a common penalty scale is wanted.</li><li>Let rᵢ = xᵢᵀβ−yᵢ with xᵢ₀=1. Use J = (1/(2m))Σrᵢ² + (λ/(2m))Σⱼ₌₁ᵖβⱼ². The intercept is unpenalized.</li><li>For j≥1, ∂J/∂βⱼ = (1/m)Σrᵢxᵢⱼ + (λ/m)βⱼ. For β₀, the gradient is (1/m)Σrᵢ.</li><li>With learning rate α, update slopes by <strong>βⱼ ← (1−αλ/m)βⱼ − (α/m)Σrᵢxᵢⱼ</strong>. Update β₀ ← β₀ − (α/m)Σrᵢ.</li><li>For a suitably small positive step, the multiplicative factor is between 0 and 1 and pulls the slope toward zero each iteration. Ridge generally shrinks coefficients continuously; it does not normally set them exactly to zero.</li></ol>"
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
    ],
    "trace": [
      {
        "title": "Hidden layer",
        "description": "Sum incoming weighted inputs, add the bias, then apply sigmoid.",
        "headers": [
          "Neuron",
          "Weighted sum expression",
          "Weighted sum",
          "Sigmoid output"
        ],
        "rows": [
          [
            "h1",
            "(1)(0.1) + (4)(0.3) + (5)(0.5) + 0.5",
            "4.3",
            "0.986613"
          ],
          [
            "h2",
            "(1)(0.2) + (4)(0.4) + (5)(0.6) + 0.5",
            "5.3",
            "0.995033"
          ]
        ],
        "lists": []
      },
      {
        "title": "Output layer",
        "description": "Use the two hidden activations as inputs.",
        "headers": [
          "Neuron",
          "Weighted sum expression",
          "Weighted sum",
          "Sigmoid output"
        ],
        "rows": [
          [
            "O1",
            "(0.986613)(0.7) + (0.995033)(0.9) + 0.5",
            "2.086159",
            "0.889551"
          ],
          [
            "O2",
            "(0.986613)(0.8) + (0.995033)(0.1) + 0.5",
            "1.388794",
            "0.8004"
          ]
        ],
        "lists": []
      },
      {
        "title": "Calculate output loss",
        "description": "Half-squared loss ≈ 0.1842495.",
        "headers": [],
        "rows": [],
        "lists": []
      },
      {
        "title": "Update W7 and W8",
        "description": "The learning rate is unspecified. Keep it symbolic, or state η = 0.1 for a sample numerical update.",
        "headers": [
          "Weight",
          "Gradient",
          "Exact form of update",
          "If η=0.1"
        ],
        "rows": [
          [
            "W7",
            "0.0086806",
            "0.7 − η(0.0086806)",
            "0.6991319"
          ],
          [
            "W8",
            "0.0946358",
            "0.8 − η(0.0946358)",
            "0.7905364"
          ]
        ],
        "lists": []
      }
    ],
    "answer": "<p>Use σ(z)=1/(1+e⁻ᶻ). Add the shown bias to each neuron in its layer and use unrounded activations in downstream calculations.</p><h4>Hidden layer</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Neuron</th><th scope=\"col\">Weighted sum expression</th><th scope=\"col\">Weighted sum</th><th scope=\"col\">Sigmoid output</th></tr></thead><tbody><tr><td>h1</td><td>(1)(0.1) + (4)(0.3) + (5)(0.5) + 0.5</td><td>4.3</td><td>0.986613</td></tr><tr><td>h2</td><td>(1)(0.2) + (4)(0.4) + (5)(0.6) + 0.5</td><td>5.3</td><td>0.995033</td></tr></tbody></table></div><h4>Output layer</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Neuron</th><th scope=\"col\">Weighted sum expression</th><th scope=\"col\">Weighted sum</th><th scope=\"col\">Sigmoid output</th></tr></thead><tbody><tr><td>O1</td><td>(0.986613)(0.7) + (0.995033)(0.9) + 0.5</td><td>2.086159</td><td>0.889551</td></tr><tr><td>O2</td><td>(0.986613)(0.8) + (0.995033)(0.1) + 0.5</td><td>1.388794</td><td>0.8004</td></tr></tbody></table></div><p>Half-squared loss: ½ × [(O₁−0.8)²+(O₂−0.2)²] = ½ × (0.0080193 + 0.3604797) = <strong>0.1842495</strong>.</p><p>The scan gives no learning rate. For E = ½Σ(O−T)², the output deltas are (O−T)O(1−O): δ₁=0.0087984, δ₂=0.0959199. W7 and W8 are the edges from h₁ to O₁ and O₂, so their gradients are h₁δ₁=0.0086806 and h₁δ₂=0.0946358.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Weight</th><th scope=\"col\">Gradient</th><th scope=\"col\">Exact form of update</th><th scope=\"col\">If η=0.1</th></tr></thead><tbody><tr><td>W7</td><td>0.0086806</td><td>0.7 − η(0.0086806)</td><td>0.6991319</td></tr><tr><td>W8</td><td>0.0946358</td><td>0.8 − η(0.0946358)</td><td>0.7905364</td></tr></tbody></table></div>"
  }
];
const questions = paperEntries.map((entry,order)=>({
  ...entry, order, id:entry.paper+'-'+entry.number,
  paper:papers.find(p=>p.id === entry.paper), lastPage:entry.lastPage || entry.page,
  data:'', refs:[]
}));
const solutions = Object.fromEntries(questions.map(q=>[q.id,q.answer]));
const slideReferences = {};
const questionLectureSlides = Object.fromEntries(questions.map(q=>[q.id,q.links.map(([deck,page])=>{
  const key = deck+'-'+page;
  slideReferences[key] = [deck,page,lectureCatalog.find(item=>item.id === deck).title];
  return key;
})]));
