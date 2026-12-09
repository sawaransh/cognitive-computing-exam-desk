const lectureCatalog = [
  {
    "id": "ml-01-01",
    "number": "01",
    "title": "Learning Problems and Learning System Design",
    "filename": "01 - Learning Problems and Learning System Design.pptx",
    "count": 19,
    "group": "01 - Introduction to Machine Learning"
  },
  {
    "id": "ml-01-02",
    "number": "02",
    "title": "Types of Machine Learning",
    "filename": "02 - Types of Machine Learning.pptx",
    "count": 26,
    "group": "01 - Introduction to Machine Learning"
  },
  {
    "id": "ml-02-01",
    "number": "01",
    "title": "Data Types, Missing Values and Data Cleaning",
    "filename": "01 - Data Types, Missing Values and Data Cleaning.pdf",
    "count": 37,
    "group": "02 - Data Preprocessing",
    "pageMode": true
  },
  {
    "id": "ml-02-02",
    "number": "02",
    "title": "Data Integration, Transformation and Feature Scaling",
    "filename": "02 - Data Integration, Transformation and Feature Scaling.pdf",
    "count": 27,
    "group": "02 - Data Preprocessing",
    "pageMode": true
  },
  {
    "id": "ml-02-03",
    "number": "03",
    "title": "Data Reduction, Feature Selection and Extraction",
    "filename": "03 - Data Reduction, Feature Selection and Extraction.pdf",
    "count": 30,
    "group": "02 - Data Preprocessing",
    "pageMode": true
  },
  {
    "id": "ml-02-04",
    "number": "04",
    "title": "Training and Test Splits, Cross-Validation and Bootstrap Sampling",
    "filename": "04 - Training and Test Splits, Cross-Validation and Bootstrap Sampling.pdf",
    "count": 13,
    "group": "02 - Data Preprocessing",
    "pageMode": true
  },
  {
    "id": "ml-03-01",
    "number": "01",
    "title": "Simple and Multiple Linear Regression - Least Squares",
    "filename": "01 - Simple and Multiple Linear Regression - Least Squares.pdf",
    "count": 26,
    "group": "03 - Regression",
    "pageMode": true
  },
  {
    "id": "ml-03-02",
    "number": "02",
    "title": "Linear Regression - Gradient Descent",
    "filename": "02 - Linear Regression - Gradient Descent.pdf",
    "count": 21,
    "group": "03 - Regression",
    "pageMode": true
  },
  {
    "id": "ml-03-03",
    "number": "03",
    "title": "Polynomial Regression and Curve Fitting",
    "filename": "03 - Polynomial Regression and Curve Fitting.pptx",
    "count": 22,
    "group": "03 - Regression"
  },
  {
    "id": "ml-04-01",
    "number": "01",
    "title": "Introduction to Classification and Logistic Regression",
    "filename": "01 - Introduction to Classification and Logistic Regression.pdf",
    "count": 28,
    "group": "04 - Classification",
    "pageMode": true
  },
  {
    "id": "ml-04-02",
    "number": "02",
    "title": "Decision Trees - Entropy, Information Gain and ID3",
    "filename": "02 - Decision Trees - Entropy, Information Gain and ID3.pptx",
    "count": 34,
    "group": "04 - Classification"
  },
  {
    "id": "ml-04-03",
    "number": "03",
    "title": "Decision Trees - C4.5, Gain Ratio and Pruning",
    "filename": "03 - Decision Trees - C4.5, Gain Ratio and Pruning.pdf",
    "count": 23,
    "group": "04 - Classification",
    "pageMode": true
  },
  {
    "id": "ml-04-04",
    "number": "04",
    "title": "Decision Trees - CART and the Gini Index",
    "filename": "04 - Decision Trees - CART and the Gini Index.pdf",
    "count": 29,
    "group": "04 - Classification",
    "pageMode": true
  },
  {
    "id": "ml-04-05",
    "number": "05",
    "title": "Random Forests - Bootstrap Samples and Tree Ensembles",
    "filename": "05 - Random Forests - Bootstrap Samples and Tree Ensembles.pdf",
    "count": 20,
    "group": "04 - Classification",
    "pageMode": true
  },
  {
    "id": "ml-04-06",
    "number": "06",
    "title": "Naïve Bayes Classification",
    "filename": "06 - Naïve Bayes Classification.pdf",
    "count": 21,
    "group": "04 - Classification",
    "pageMode": true
  },
  {
    "id": "ml-04-07",
    "number": "07",
    "title": "K-Nearest Neighbours and Distance Metrics",
    "filename": "07 - K-Nearest Neighbours and Distance Metrics.pdf",
    "count": 22,
    "group": "04 - Classification",
    "pageMode": true
  },
  {
    "id": "ml-04-08",
    "number": "08",
    "title": "Linear Support Vector Machines - Hard and Soft Margins",
    "filename": "08 - Linear Support Vector Machines - Hard and Soft Margins.pdf",
    "count": 19,
    "group": "04 - Classification",
    "pageMode": true
  },
  {
    "id": "ml-04-09",
    "number": "09",
    "title": "Nonlinear Support Vector Machines and Kernels",
    "filename": "09 - Nonlinear Support Vector Machines and Kernels.pptx",
    "count": 13,
    "group": "04 - Classification"
  },
  {
    "id": "ml-04-10",
    "number": "10",
    "title": "Classification Metrics - Confusion Matrix, F1 and ROC",
    "filename": "10 - Classification Metrics - Confusion Matrix, F1 and ROC.pptx",
    "count": 22,
    "group": "04 - Classification"
  },
  {
    "id": "ml-05-01",
    "number": "01",
    "title": "Introduction to Clustering and Evaluation Metrics",
    "filename": "01 - Introduction to Clustering and Evaluation Metrics.pptx",
    "count": 19,
    "group": "05 - Clustering"
  },
  {
    "id": "ml-05-02",
    "number": "02",
    "title": "Partitioning Methods - K-Means and Its Variants",
    "filename": "02 - Partitioning Methods - K-Means and Its Variants.pdf",
    "count": 27,
    "group": "05 - Clustering",
    "pageMode": true
  },
  {
    "id": "ml-05-03",
    "number": "03",
    "title": "Hierarchical Clustering and Linkage Methods",
    "filename": "03 - Hierarchical Clustering and Linkage Methods.pdf",
    "count": 18,
    "group": "05 - Clustering",
    "pageMode": true
  },
  {
    "id": "ml-05-04",
    "number": "04",
    "title": "Density-Based Clustering with DBSCAN",
    "filename": "04 - Density-Based Clustering with DBSCAN.pptx",
    "count": 32,
    "group": "05 - Clustering"
  },
  {
    "id": "ml-06-01",
    "number": "01",
    "title": "Association Rule Mining - Support, Confidence, Lift and Naïve Algorithm",
    "filename": "01 - Association Rule Mining - Support, Confidence, Lift and Naïve Algorithm.pdf",
    "count": 25,
    "group": "06 - Association Rule Learning",
    "pageMode": true
  },
  {
    "id": "ml-06-02",
    "number": "02",
    "title": "Apriori - Frequent Itemsets, Pruning and Rule Generation",
    "filename": "02 - Apriori - Frequent Itemsets, Pruning and Rule Generation.pdf",
    "count": 24,
    "group": "06 - Association Rule Learning",
    "pageMode": true
  },
  {
    "id": "ml-07-01",
    "number": "01",
    "title": "Perceptrons and Linear Separability",
    "filename": "01 - Perceptrons and Linear Separability.pdf",
    "count": 22,
    "group": "07 - Artificial Neural Networks",
    "pageMode": true
  },
  {
    "id": "ml-07-02",
    "number": "02",
    "title": "Multilayer Perceptrons, Activation Functions and XOR",
    "filename": "02 - Multilayer Perceptrons, Activation Functions and XOR.pptx",
    "count": 21,
    "group": "07 - Artificial Neural Networks"
  },
  {
    "id": "ml-07-03",
    "number": "03",
    "title": "Backpropagation - Gradients and Weight Updates",
    "filename": "03 - Backpropagation - Gradients and Weight Updates.pptx",
    "count": 34,
    "group": "07 - Artificial Neural Networks"
  },
  {
    "id": "ml-07-04",
    "number": "04",
    "title": "Backpropagation - Worked Numerical Example",
    "filename": "04 - Backpropagation - Worked Numerical Example.pdf",
    "count": 5,
    "group": "07 - Artificial Neural Networks",
    "pageMode": true,
    "portrait": true
  }
];
