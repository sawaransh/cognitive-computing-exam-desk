const diagramCatalog = [
  {
    "id": "ml-01-02-7",
    "deck": "ml-01-02",
    "slide": 7,
    "type": "Diagram",
    "title": "Classification algorithms at a glance",
    "context": "Compare the model families used to predict class labels."
  },
  {
    "id": "ml-01-02-8",
    "deck": "ml-01-02",
    "slide": 8,
    "type": "Diagram",
    "title": "Regression algorithm families",
    "context": "Use the grouped methods to distinguish approaches to predicting numerical outputs."
  },
  {
    "id": "ml-01-02-18",
    "deck": "ml-01-02",
    "slide": 18,
    "type": "Flowchart",
    "title": "Agent and environment feedback loop",
    "context": "Trace how an agent acts on its environment and receives a new state and reward."
  },
  {
    "id": "ml-01-02-23",
    "deck": "ml-01-02",
    "slide": 23,
    "type": "Flowchart",
    "title": "Semi-supervised learning workflow",
    "context": "Trace how labelled and unlabelled examples contribute to the training process."
  },
  {
    "id": "ml-02-01-5",
    "deck": "ml-02-01",
    "slide": 5,
    "type": "Table",
    "title": "Feature types and examples",
    "context": "Compare feature categories before choosing an encoding or distance measure."
  },
  {
    "id": "ml-02-01-11",
    "deck": "ml-02-01",
    "slide": 11,
    "type": "Flowchart",
    "title": "Preprocessing tasks for structured data",
    "context": "Locate cleaning, integration, transformation and reduction in the preprocessing workflow."
  },
  {
    "id": "ml-02-01-16",
    "deck": "ml-02-01",
    "slide": 16,
    "type": "Table",
    "title": "Worked missing-value example",
    "context": "Compare the table states to see how a missing-value treatment changes the records."
  },
  {
    "id": "ml-02-01-24",
    "deck": "ml-02-01",
    "slide": 24,
    "type": "Chart",
    "title": "Noisy data and smoothing",
    "context": "Use the plotted observations to see how noise obscures the underlying pattern."
  },
  {
    "id": "ml-02-01-30",
    "deck": "ml-02-01",
    "slide": 30,
    "type": "Chart",
    "title": "Identifying outliers visually",
    "context": "Locate points that lie away from the main concentration of observations."
  },
  {
    "id": "ml-02-01-37",
    "deck": "ml-02-01",
    "slide": 37,
    "type": "Flowchart",
    "title": "Data cleaning methods",
    "context": "Trace the branches for missing data and noisy data and compare available treatments."
  },
  {
    "id": "ml-02-02-4",
    "deck": "ml-02-02",
    "slide": 4,
    "type": "Diagram",
    "title": "Resolving conflicts during data integration",
    "context": "Follow source data as units or representations are reconciled during integration."
  },
  {
    "id": "ml-02-02-8",
    "deck": "ml-02-02",
    "slide": 8,
    "type": "Table",
    "title": "Feature scaling example",
    "context": "Compare the original values with their transformed scale in the worked dataset."
  },
  {
    "id": "ml-02-02-16",
    "deck": "ml-02-02",
    "slide": 16,
    "type": "Chart",
    "title": "Aggregation of data",
    "context": "Compare the grouped chart with the original observations to see how aggregation reduces detail."
  },
  {
    "id": "ml-02-02-26",
    "deck": "ml-02-02",
    "slide": 26,
    "type": "Table",
    "title": "Term frequency and TF-IDF",
    "context": "Trace the example from raw term counts to a numerical document representation."
  },
  {
    "id": "ml-02-03-3",
    "deck": "ml-02-03",
    "slide": 3,
    "type": "Chart",
    "title": "Dimensionality and model performance",
    "context": "Use the curve to discuss why adding more features can eventually hurt performance."
  },
  {
    "id": "ml-02-03-12",
    "deck": "ml-02-03",
    "slide": 12,
    "type": "Flowchart",
    "title": "Feature selection process",
    "context": "Follow the sequence from candidate features to evaluation and a selected subset."
  },
  {
    "id": "ml-02-03-18",
    "deck": "ml-02-03",
    "slide": 18,
    "type": "Chart",
    "title": "PCA projection intuition",
    "context": "See how principal component axes capture variation in a cloud of points."
  },
  {
    "id": "ml-02-03-21",
    "deck": "ml-02-03",
    "slide": 21,
    "type": "Chart",
    "title": "Explained variance by component",
    "context": "Use the declining bars to identify where additional components contribute less variance."
  },
  {
    "id": "ml-02-03-26",
    "deck": "ml-02-03",
    "slide": 26,
    "type": "Table",
    "title": "PCA centring calculation",
    "context": "Follow the highlighted columns to track how feature means are subtracted."
  },
  {
    "id": "ml-02-04-5",
    "deck": "ml-02-04",
    "slide": 5,
    "type": "Chart",
    "title": "Recognizing overfitting",
    "context": "Compare the plotted model behaviour to distinguish a useful fit from one that chases the sample."
  },
  {
    "id": "ml-02-04-6",
    "deck": "ml-02-04",
    "slide": 6,
    "type": "Diagram",
    "title": "Training, validation and test sets",
    "context": "Trace how the split separates model fitting, model selection and final evaluation."
  },
  {
    "id": "ml-02-04-10",
    "deck": "ml-02-04",
    "slide": 10,
    "type": "Diagram",
    "title": "Five-fold cross-validation",
    "context": "Follow the validation fold as it rotates through the five partitions."
  },
  {
    "id": "ml-02-04-13",
    "deck": "ml-02-04",
    "slide": 13,
    "type": "Diagram",
    "title": "Bootstrap sampling with replacement",
    "context": "Compare the resampled datasets and look for repeated observations."
  },
  {
    "id": "ml-03-01-5",
    "deck": "ml-03-01",
    "slide": 5,
    "type": "Chart",
    "title": "Simple linear regression fit",
    "context": "Locate the observation cloud and the predicted line for one input feature."
  },
  {
    "id": "ml-03-01-16",
    "deck": "ml-03-01",
    "slide": 16,
    "type": "Table",
    "title": "Worked least-squares sums",
    "context": "Read the x, y, x² and xy columns used to compute slope and intercept."
  },
  {
    "id": "ml-03-01-20",
    "deck": "ml-03-01",
    "slide": 20,
    "type": "Diagram",
    "title": "Multiple regression in matrix form",
    "context": "Match response values and predictors to the design matrix and coefficient vector."
  },
  {
    "id": "ml-03-01-24",
    "deck": "ml-03-01",
    "slide": 24,
    "type": "Table",
    "title": "Multiple regression delivery-time example",
    "context": "Identify the response and both predictors in the input table for the worked fit."
  },
  {
    "id": "ml-03-02-4",
    "deck": "ml-03-02",
    "slide": 4,
    "type": "Chart",
    "title": "Cost surface and contours",
    "context": "Read the same two-parameter objective as a surface and as a contour map."
  },
  {
    "id": "ml-03-02-6",
    "deck": "ml-03-02",
    "slide": 6,
    "type": "Chart",
    "title": "Gradient descent across a cost surface",
    "context": "Trace the path of successive parameter updates toward a minimum."
  },
  {
    "id": "ml-03-02-10",
    "deck": "ml-03-02",
    "slide": 10,
    "type": "Chart",
    "title": "Learning-rate effects",
    "context": "Compare slow progress at a small learning rate with overshooting at a large one."
  },
  {
    "id": "ml-03-02-21",
    "deck": "ml-03-02",
    "slide": 21,
    "type": "Table",
    "title": "Multiple-regression gradient updates",
    "context": "Use the worked table to follow how residuals feed the parameter updates."
  },
  {
    "id": "ml-03-03-8",
    "deck": "ml-03-03",
    "slide": 8,
    "type": "Chart",
    "title": "Linear fit versus polynomial fit",
    "context": "Compare the straight line with the curved fit on the same salary data."
  },
  {
    "id": "ml-03-03-12",
    "deck": "ml-03-03",
    "slide": 12,
    "type": "Chart",
    "title": "Fourth-degree polynomial fit",
    "context": "See how increasing the degree changes the fitted curve in the worked example."
  },
  {
    "id": "ml-04-01-10",
    "deck": "ml-04-01",
    "slide": 10,
    "type": "Chart",
    "title": "Sigmoid hypothesis function",
    "context": "Read how the sigmoid maps a linear score into the 0-to-1 range."
  },
  {
    "id": "ml-04-01-14",
    "deck": "ml-04-01",
    "slide": 14,
    "type": "Chart",
    "title": "Linear and nonlinear decision boundaries",
    "context": "Compare the shapes produced by different predictor terms."
  },
  {
    "id": "ml-04-01-18",
    "deck": "ml-04-01",
    "slide": 18,
    "type": "Chart",
    "title": "Logistic loss by true class",
    "context": "Compare the loss curves for positive and negative examples."
  },
  {
    "id": "ml-04-01-25",
    "deck": "ml-04-01",
    "slide": 25,
    "type": "Chart",
    "title": "One-versus-rest decision regions",
    "context": "Compare the separate boundaries used to score each class against the rest."
  },
  {
    "id": "ml-04-01-27",
    "deck": "ml-04-01",
    "slide": 27,
    "type": "Chart",
    "title": "Logistic regression regularization",
    "context": "Compare the plotted boundaries as the regularization setting changes."
  },
  {
    "id": "ml-04-02-4",
    "deck": "ml-04-02",
    "slide": 4,
    "type": "Diagram",
    "title": "Anatomy of a decision tree",
    "context": "Follow an example from the root through decisions to a leaf prediction."
  },
  {
    "id": "ml-04-02-8",
    "deck": "ml-04-02",
    "slide": 8,
    "type": "Chart",
    "title": "Binary entropy curve",
    "context": "Compare maximum uncertainty at a balanced split with zero entropy at pure endpoints."
  },
  {
    "id": "ml-04-02-13",
    "deck": "ml-04-02",
    "slide": 13,
    "type": "Table",
    "title": "Weather dataset for ID3",
    "context": "Read the input attributes and labels before working through information gain."
  },
  {
    "id": "ml-04-02-19",
    "deck": "ml-04-02",
    "slide": 19,
    "type": "Diagram",
    "title": "ID3 branch construction",
    "context": "See how the chosen split divides the training examples into branches."
  },
  {
    "id": "ml-04-02-30",
    "deck": "ml-04-02",
    "slide": 30,
    "type": "Diagram",
    "title": "Completed ID3 classification tree",
    "context": "Trace each test path to a predicted class in the final worked tree."
  },
  {
    "id": "ml-04-02-33",
    "deck": "ml-04-02",
    "slide": 33,
    "type": "Chart",
    "title": "Decision tree overfitting",
    "context": "Compare training and generalization behaviour as tree complexity grows."
  },
  {
    "id": "ml-04-03-11",
    "deck": "ml-04-03",
    "slide": 11,
    "type": "Table",
    "title": "C4.5 candidate split example",
    "context": "Use the worked table to track the values used to evaluate a split."
  },
  {
    "id": "ml-04-03-16",
    "deck": "ml-04-03",
    "slide": 16,
    "type": "Table",
    "title": "Worked C4.5 split evaluation",
    "context": "Compare candidate splits and follow the highlighted quantities used to select one."
  },
  {
    "id": "ml-04-03-21",
    "deck": "ml-04-03",
    "slide": 21,
    "type": "Diagram",
    "title": "C4.5 pruning example",
    "context": "Compare how simplifying a subtree changes the decision structure."
  },
  {
    "id": "ml-04-04-14",
    "deck": "ml-04-04",
    "slide": 14,
    "type": "Diagram",
    "title": "First split in the CART example",
    "context": "Trace how the first selected binary split partitions the examples."
  },
  {
    "id": "ml-04-04-22",
    "deck": "ml-04-04",
    "slide": 22,
    "type": "Diagram",
    "title": "Worked CART subtree",
    "context": "Follow the successive binary decisions after the first split."
  },
  {
    "id": "ml-04-04-29",
    "deck": "ml-04-04",
    "slide": 29,
    "type": "Diagram",
    "title": "Completed CART tree",
    "context": "Review the final node structure after applying the Gini criterion."
  },
  {
    "id": "ml-04-05-4",
    "deck": "ml-04-05",
    "slide": 4,
    "type": "Diagram",
    "title": "Random forest structure",
    "context": "Identify the independent trees that form the forest."
  },
  {
    "id": "ml-04-05-6",
    "deck": "ml-04-05",
    "slide": 6,
    "type": "Diagram",
    "title": "Random forest bootstrap sample",
    "context": "See how a training sample can repeat some records and leave others out."
  },
  {
    "id": "ml-04-05-8",
    "deck": "ml-04-05",
    "slide": 8,
    "type": "Diagram",
    "title": "Random subset of features at a split",
    "context": "Follow the example in which a node chooses from a subset of available predictors."
  },
  {
    "id": "ml-04-05-10",
    "deck": "ml-04-05",
    "slide": 10,
    "type": "Diagram",
    "title": "Ensemble of trees",
    "context": "Compare predictions across the trees in the worked forest."
  },
  {
    "id": "ml-04-05-20",
    "deck": "ml-04-05",
    "slide": 20,
    "type": "Table",
    "title": "Random forest missing-value estimate",
    "context": "Follow the proximity-weighted average to fill a missing numeric value."
  },
  {
    "id": "ml-04-06-7",
    "deck": "ml-04-06",
    "slide": 7,
    "type": "Table",
    "title": "Naïve Bayes training dataset",
    "context": "Use the examples and class labels as inputs for class priors and likelihoods."
  },
  {
    "id": "ml-04-06-9",
    "deck": "ml-04-06",
    "slide": 9,
    "type": "Table",
    "title": "Naïve Bayes conditional counts",
    "context": "Read the class-conditional counts behind the worked prediction."
  },
  {
    "id": "ml-04-06-16",
    "deck": "ml-04-06",
    "slide": 16,
    "type": "Chart",
    "title": "Gaussian Naïve Bayes distributions",
    "context": "Compare the fitted distributions used to score continuous observations."
  },
  {
    "id": "ml-04-07-3",
    "deck": "ml-04-07",
    "slide": 3,
    "type": "Chart",
    "title": "K-nearest-neighbours class regions",
    "context": "See how a local vote yields irregular regions in feature space."
  },
  {
    "id": "ml-04-07-8",
    "deck": "ml-04-07",
    "slide": 8,
    "type": "Table",
    "title": "Distance measures for continuous variables",
    "context": "Compare the formulas before applying a distance measure to numeric data."
  },
  {
    "id": "ml-04-07-10",
    "deck": "ml-04-07",
    "slide": 10,
    "type": "Table",
    "title": "Distance measures for categorical features",
    "context": "Compare the alternatives to numeric feature distance."
  },
  {
    "id": "ml-04-07-17",
    "deck": "ml-04-07",
    "slide": 17,
    "type": "Table",
    "title": "Ranked KNN classification example",
    "context": "Read the sorted neighbours to determine which labels vote for the prediction."
  },
  {
    "id": "ml-04-08-9",
    "deck": "ml-04-08",
    "slide": 9,
    "type": "Chart",
    "title": "Hard-margin SVM decision boundary",
    "context": "Compare candidate separating lines and see why the widest margin is preferred."
  },
  {
    "id": "ml-04-08-13",
    "deck": "ml-04-08",
    "slide": 13,
    "type": "Chart",
    "title": "SVM margin and projected points",
    "context": "Use the geometric construction to connect point projections to separating margins."
  },
  {
    "id": "ml-04-08-16",
    "deck": "ml-04-08",
    "slide": 16,
    "type": "Chart",
    "title": "Soft-margin violations",
    "context": "Distinguish points inside the margin from points on the wrong side of the boundary."
  },
  {
    "id": "ml-04-09-2",
    "deck": "ml-04-09",
    "slide": 2,
    "type": "Chart",
    "title": "When a linear separator is insufficient",
    "context": "Use the plotted class arrangement to motivate a nonlinear SVM."
  },
  {
    "id": "ml-04-09-6",
    "deck": "ml-04-09",
    "slide": 6,
    "type": "Chart",
    "title": "Gaussian kernel width",
    "context": "Compare the similarity profiles for different kernel widths."
  },
  {
    "id": "ml-04-09-9",
    "deck": "ml-04-09",
    "slide": 9,
    "type": "Chart",
    "title": "Kernel landmarks and nonlinear regions",
    "context": "Trace how similarity to landmarks supports a curved decision boundary."
  },
  {
    "id": "ml-04-10-4",
    "deck": "ml-04-10",
    "slide": 4,
    "type": "Table",
    "title": "Binary confusion matrix",
    "context": "Locate true positives, false positives, false negatives and true negatives before calculating metrics."
  },
  {
    "id": "ml-04-10-15",
    "deck": "ml-04-10",
    "slide": 15,
    "type": "Table",
    "title": "Multiclass confusion matrix example",
    "context": "Read the diagonal and off-diagonal counts used in the worked metrics."
  },
  {
    "id": "ml-04-10-21",
    "deck": "ml-04-10",
    "slide": 21,
    "type": "Chart",
    "title": "ROC curve and operating point",
    "context": "Read false positive rate and true positive rate as the threshold changes."
  },
  {
    "id": "ml-05-01-10",
    "deck": "ml-05-01",
    "slide": 10,
    "type": "Table",
    "title": "Adjusted Rand Index contingency table",
    "context": "Compare how pairs of cluster assignments overlap before adjusting for chance."
  },
  {
    "id": "ml-05-01-19",
    "deck": "ml-05-01",
    "slide": 19,
    "type": "Diagram",
    "title": "Clustering algorithm families",
    "context": "Compare partitioning, hierarchical and density-based methods in the syllabus."
  },
  {
    "id": "ml-05-02-4",
    "deck": "ml-05-02",
    "slide": 4,
    "type": "Chart",
    "title": "K-means assignments and centroids",
    "context": "See how clusters and their centres are represented during partitioning."
  },
  {
    "id": "ml-05-02-5",
    "deck": "ml-05-02",
    "slide": 5,
    "type": "Flowchart",
    "title": "K-means iteration cycle",
    "context": "Follow initialisation, assignment and centroid updates until the stopping condition."
  },
  {
    "id": "ml-05-02-12",
    "deck": "ml-05-02",
    "slide": 12,
    "type": "Chart",
    "title": "Elbow method for choosing k",
    "context": "Look for where increasing the cluster count yields diminishing improvement."
  },
  {
    "id": "ml-05-02-25",
    "deck": "ml-05-02",
    "slide": 25,
    "type": "Chart",
    "title": "Kernel K-means and nonlinear clusters",
    "context": "Compare cluster shapes that are difficult to recover with a linear partition."
  },
  {
    "id": "ml-05-03-2",
    "deck": "ml-05-03",
    "slide": 2,
    "type": "Diagram",
    "title": "Hierarchical clustering dendrogram",
    "context": "Read the merge hierarchy and compare the groupings obtained at different cuts."
  },
  {
    "id": "ml-05-03-11",
    "deck": "ml-05-03",
    "slide": 11,
    "type": "Table",
    "title": "Agglomerative clustering distance matrix",
    "context": "Use the pairwise distances to identify the next merge."
  },
  {
    "id": "ml-05-03-16",
    "deck": "ml-05-03",
    "slide": 16,
    "type": "Diagram",
    "title": "Dendrogram for the worked example",
    "context": "Read the distance levels at which the worked example joins clusters."
  },
  {
    "id": "ml-05-04-9",
    "deck": "ml-05-04",
    "slide": 9,
    "type": "Chart",
    "title": "DBSCAN core, border and noise points",
    "context": "Compare points and their ε-neighbourhoods to see how DBSCAN labels them."
  },
  {
    "id": "ml-05-04-14",
    "deck": "ml-05-04",
    "slide": 14,
    "type": "Table",
    "title": "DBSCAN versus K-means",
    "context": "Compare shape assumptions, noise handling and the settings each algorithm requires."
  },
  {
    "id": "ml-05-04-25",
    "deck": "ml-05-04",
    "slide": 25,
    "type": "Table",
    "title": "DBSCAN worked distance matrix",
    "context": "Identify neighbours within ε from the highlighted pairwise distances."
  },
  {
    "id": "ml-05-04-29",
    "deck": "ml-05-04",
    "slide": 29,
    "type": "Chart",
    "title": "DBSCAN worked cluster result",
    "context": "Inspect the resulting groups and outliers after neighbourhood expansion."
  },
  {
    "id": "ml-06-01-6",
    "deck": "ml-06-01",
    "slide": 6,
    "type": "Table",
    "title": "Transaction storage representations",
    "context": "Compare simple, horizontal and vertical representations of the same transactions."
  },
  {
    "id": "ml-06-01-10",
    "deck": "ml-06-01",
    "slide": 10,
    "type": "Table",
    "title": "Support calculation example",
    "context": "Count item occurrences and divide by the number of transactions."
  },
  {
    "id": "ml-06-01-13",
    "deck": "ml-06-01",
    "slide": 13,
    "type": "Table",
    "title": "Confidence calculation example",
    "context": "Use counts for the antecedent and full itemset to calculate conditional frequency."
  },
  {
    "id": "ml-06-01-24",
    "deck": "ml-06-01",
    "slide": 24,
    "type": "Diagram",
    "title": "Exhaustive itemset lattice",
    "context": "See how brute-force candidate enumeration expands across itemset sizes."
  },
  {
    "id": "ml-06-02-5",
    "deck": "ml-06-02",
    "slide": 5,
    "type": "Diagram",
    "title": "Frequent itemset generation",
    "context": "Follow the repeated candidate and frequent-set stages of Apriori."
  },
  {
    "id": "ml-06-02-8",
    "deck": "ml-06-02",
    "slide": 8,
    "type": "Diagram",
    "title": "Apriori worked frequent itemsets",
    "context": "Trace the worked example from singleton counts to larger frequent itemsets."
  },
  {
    "id": "ml-06-02-13",
    "deck": "ml-06-02",
    "slide": 13,
    "type": "Table",
    "title": "Apriori candidate support counts",
    "context": "Follow the transaction counts used to keep or discard candidates in the second example."
  },
  {
    "id": "ml-06-02-23",
    "deck": "ml-06-02",
    "slide": 23,
    "type": "Diagram",
    "title": "Apriori pruning lattice",
    "context": "See which supersets can be removed after a subset fails minimum support."
  },
  {
    "id": "ml-07-01-7",
    "deck": "ml-07-01",
    "slide": 7,
    "type": "Diagram",
    "title": "Perceptron input and output structure",
    "context": "Locate the inputs, weights and activation in the neuron model."
  },
  {
    "id": "ml-07-01-13",
    "deck": "ml-07-01",
    "slide": 13,
    "type": "Table",
    "title": "AND gate truth table and perceptron",
    "context": "Compare the four input pairs with the expected outputs and perceptron representation."
  },
  {
    "id": "ml-07-01-16",
    "deck": "ml-07-01",
    "slide": 16,
    "type": "Table",
    "title": "XOR truth table and neuron representation",
    "context": "Use the required labels to see why a single linear separator is insufficient."
  },
  {
    "id": "ml-07-01-17",
    "deck": "ml-07-01",
    "slide": 17,
    "type": "Chart",
    "title": "Geometric views of logic gates",
    "context": "Compare the input patterns and resulting decision regions across gates."
  },
  {
    "id": "ml-07-01-21",
    "deck": "ml-07-01",
    "slide": 21,
    "type": "Chart",
    "title": "Perceptron learning geometry",
    "context": "Connect the position of the decision boundary to the weight update."
  },
  {
    "id": "ml-07-02-4",
    "deck": "ml-07-02",
    "slide": 4,
    "type": "Diagram",
    "title": "Multilayer perceptron structure",
    "context": "Identify the input, hidden and output layers and how they are connected."
  },
  {
    "id": "ml-07-02-6",
    "deck": "ml-07-02",
    "slide": 6,
    "type": "Chart",
    "title": "MLP activation functions",
    "context": "Compare the shapes of the common activations shown together."
  },
  {
    "id": "ml-07-02-15",
    "deck": "ml-07-02",
    "slide": 15,
    "type": "Diagram",
    "title": "Two-layer network for XOR",
    "context": "Trace how hidden neurons combine to produce the XOR output."
  },
  {
    "id": "ml-07-03-3",
    "deck": "ml-07-03",
    "slide": 3,
    "type": "Diagram",
    "title": "Single-input network for backpropagation",
    "context": "Follow the weights from the input through two hidden neurons to the output."
  },
  {
    "id": "ml-07-03-11",
    "deck": "ml-07-03",
    "slide": 11,
    "type": "Diagram",
    "title": "Two-input MLP worked architecture",
    "context": "Use the labelled connections to locate the hidden-layer and output-layer derivatives."
  },
  {
    "id": "ml-07-03-21",
    "deck": "ml-07-03",
    "slide": 21,
    "type": "Diagram",
    "title": "General multilayer network architecture",
    "context": "Identify layer-to-layer dependencies before tracing gradients backward."
  },
  {
    "id": "ml-07-04-1",
    "deck": "ml-07-04",
    "slide": 1,
    "type": "Diagram",
    "title": "Numerical forward propagation network",
    "context": "Use the network and initial values to follow the first weighted sums of the worked example."
  }
];
