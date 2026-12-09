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
        "ds-4",
        12
      ],
      [
        "ds-4",
        13
      ]
    ],
    "answer": "<p><strong>Petal.Length = −5.432999 + 1.546566 × Sepal.Length.</strong></p><ol><li>Use samples 1–10 only. Let x = Sepal.Length and y = Petal.Length. The sums are n = 10, Σx = 59.70, Σy = 38.00, Σx² = 366.47 and Σxy = 242.42.</li><li>Slope β₁ = [10(242.42) − 59.70(38)] / [10(366.47) − 59.70²] = 155.60 / 100.61 = 1.546566.</li><li>Intercept β₀ = ȳ − β₁x̄ = 3.8 − 1.546566(5.97) = −5.432999.</li></ol><h4>R code</h4><pre><code>iris_exam &lt;- data.frame(\n  x = c(5.5,6.7,6.9,6.7,4.9,5.5,6,5,4.6,7.9,5,6.5,5.3,6.5,7.2),\n  y = c(1.3,5.2,5.4,5,3.3,4,4.5,1.5,1.4,6.4,1.6,5.1,1.5,5.8,6.1)\n)\nfit &lt;- lm(y ~ x, data = iris_exam[1:10, ])\ncoef(fit)</code></pre>"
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
        9
      ],
      [
        "ds-6",
        11
      ],
      [
        "ds-6",
        13
      ]
    ],
    "answer": "<p>Compute each prediction with the coefficients fitted on samples 1–10. Define error as actual − predicted.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Sample</th><th scope=\"col\">Actual</th><th scope=\"col\">Predicted</th><th scope=\"col\">Error</th></tr></thead><tbody><tr><td>11</td><td>1.6</td><td>2.299831</td><td>−0.699831</td></tr><tr><td>12</td><td>5.1</td><td>4.61968</td><td>0.48032</td></tr><tr><td>13</td><td>1.5</td><td>2.763801</td><td>−1.263801</td></tr><tr><td>14</td><td>5.8</td><td>4.61968</td><td>1.18032</td></tr><tr><td>15</td><td>6.1</td><td>5.702276</td><td>0.397724</td></tr></tbody></table></div><ol><li>Mean error = Σe/5 = <strong>0.018946</strong>. Positive and negative errors nearly cancel.</li><li>Mean absolute error = Σ|e|/5 = <strong>0.804399</strong>.</li><li>Mean squared error = Σe²/5 = <strong>0.773801</strong>. RMSE = √0.773801 = <strong>0.879659</strong>.</li></ol><h4>R code</h4><pre><code>iris_exam &lt;- data.frame(\n  x = c(5.5,6.7,6.9,6.7,4.9,5.5,6,5,4.6,7.9,5,6.5,5.3,6.5,7.2),\n  y = c(1.3,5.2,5.4,5,3.3,4,4.5,1.5,1.4,6.4,1.6,5.1,1.5,5.8,6.1)\n)\nmetrics &lt;- function(actual, predicted) {\n  e &lt;- actual - predicted\n  c(ME = mean(e), MAE = mean(abs(e)),\n    MSE = mean(e^2), RMSE = sqrt(mean(e^2)))\n}\nfit &lt;- lm(y ~ x, data = iris_exam[1:10, ])\ntest &lt;- iris_exam[11:15, ]\npred &lt;- predict(fit, test)\ncbind(test, Predicted = pred, Error = test$y - pred)\nmetrics(test$y, pred)</code></pre>"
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
        11
      ],
      [
        "ds-6",
        12
      ]
    ],
    "answer": "<p><strong>Use root mean square error (RMSE)</strong> on the same four holdout samples, 12–15, for both regressions. The lower value indicates the smaller squared prediction error on those four samples.</p>"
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
        9
      ],
      [
        "ds-6",
        11
      ]
    ],
    "answer": "<p>Both models predict a continuous measurement. RMSE gives extra weight to large misses by squaring the residuals, and taking the square root returns the result to petal-length units. Using the same four unseen samples makes the comparison fair. A signed mean error can hide large errors when positive and negative residuals cancel.</p>"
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
        11
      ],
      [
        "ds-6",
        12
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Sample</th><th scope=\"col\">Actual</th><th scope=\"col\">Q1 model</th><th scope=\"col\">Analyst model</th></tr></thead><tbody><tr><td>12</td><td>5.1</td><td>4.61968</td><td>4.730229</td></tr><tr><td>13</td><td>1.5</td><td>2.763801</td><td>2.617338</td></tr><tr><td>14</td><td>5.8</td><td>4.61968</td><td>4.730229</td></tr><tr><td>15</td><td>6.1</td><td>5.702276</td><td>5.96275</td></tr></tbody></table></div><ol><li>For each model, square the four residuals. Their sums are 3.379240 for Q1 and 2.548421 for the analyst.</li><li>Q1 model: √(3.379240/4) = <strong>0.919135</strong>. Analyst: √(2.548421/4) = <strong>0.798189</strong>.</li><li>Choose the analyst’s model on this four-row holdout because its RMSE is lower.</li></ol><h4>R code</h4><pre><code>iris_exam &lt;- data.frame(\n  x = c(5.5,6.7,6.9,6.7,4.9,5.5,6,5,4.6,7.9,5,6.5,5.3,6.5,7.2),\n  y = c(1.3,5.2,5.4,5,3.3,4,4.5,1.5,1.4,6.4,1.6,5.1,1.5,5.8,6.1)\n)\nmetrics &lt;- function(actual, predicted) {\n  e &lt;- actual - predicted\n  c(ME = mean(e), MAE = mean(abs(e)),\n    MSE = mean(e^2), RMSE = sqrt(mean(e^2)))\n}\nf &lt;- iris_exam[12:15, ]\nfit &lt;- lm(y ~ x, data = iris_exam[1:10, ])\nmetrics(f$y, predict(fit, f))\nmetrics(f$y, -6.714600 + 1.760743 * f$x)</code></pre>"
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
        4
      ]
    ],
    "answer": "<ol><li>Group and sum Amount: A = 5,000 + 2,000, B = 1,500 + 2,500, C = 800 + 900.</li><li>Select numeric columns before TotalValue is added. The means are 103.5 for CustomerID, 13/6 ≈ 2.166667 for Frequency, and 12,700/6 ≈ 2,116.667 for Amount.</li><li>Multiply pairwise Amount × Frequency for each of the six rows.</li></ol><h4>Output</h4><pre><code>tapply:    A = 7000, B = 4000, C = 1700\nlapply:    CustomerID = 103.5, Frequency = 2.166667, Amount = 2116.667\nmapply:    5000 2400 3000 8000 900 5000</code></pre><h4>R code</h4><pre><code>customer &lt;- data.frame(\n  CustomerID = 101:106, Frequency = c(1,3,2,4,1,2),\n  TransactionType = c(&quot;A&quot;,&quot;C&quot;,&quot;B&quot;,&quot;A&quot;,&quot;C&quot;,&quot;B&quot;),\n  Amount = c(5000,800,1500,2000,900,2500)\n)\ntapply(customer$Amount, customer$TransactionType, sum)\nlapply(customer[, sapply(customer, is.numeric)], mean)\ncustomer$TotalValue &lt;- mapply(function(p, q) p * q,\n                              customer$Amount, customer$Frequency)\ncustomer$TotalValue</code></pre>"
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
        30
      ]
    ],
    "lastPage": 3,
    "answer": "<ol><li>Select Month and the three sector columns. Use base R reshape with direction = \"long\", producing 36 rows with Month, Category and Consumption.</li><li>Keep Month ordered from Jan to Dec. Map Category to group, linetype and shape so the three series are distinguishable in monochrome.</li><li>Draw the lines and overlay the monthly observations. Total consumption and temperature are outside this plot.</li></ol><h4>R code</h4><pre><code>library(ggplot2)\n\nData &lt;- data.frame(\n  Month = factor(month.abb, levels = month.abb),\n  Total_Consumption = c(1200,1100,950,980,1020,1050,1250,1300,1220,1000,950,1150),\n  Residential_Consumption = c(400,380,350,360,370,390,420,440,410,380,360,400),\n  Commercial_Consumption = c(500,450,400,420,430,450,500,520,490,440,400,460),\n  Industrial_Consumption = c(300,270,200,200,220,210,330,340,320,180,190,290),\n  Temperature = c(-5,0,5,10,15,20,25,30,20,10,0,-5)\n)\n\nsectors &lt;- c(&quot;Residential_Consumption&quot;, &quot;Commercial_Consumption&quot;,\n             &quot;Industrial_Consumption&quot;)\nData_long &lt;- reshape(\n  Data[c(&quot;Month&quot;, sectors)], varying = list(sectors),\n  v.names = &quot;Consumption&quot;, timevar = &quot;Category&quot;, times = sectors,\n  idvar = &quot;Month&quot;, direction = &quot;long&quot;\n)\nData_long$Category &lt;- factor(Data_long$Category, levels = sort(sectors))\nData_long &lt;- Data_long[order(Data_long$Month), ]\n\nggplot(Data_long, aes(Month, Consumption, group = Category,\n                      linetype = Category, shape = Category)) +\n  geom_line(linewidth = 1.2) +\n  geom_point(size = 3) +\n  labs(title = &quot;Comparison of Energy Consumption by Category&quot;,\n       x = &quot;Month&quot;, y = &quot;Energy Consumption (Units)&quot;) +\n  theme_minimal()</code></pre><figure class=\"model-figure\"><a href=\"paper-solution-assets/ds-sector-comparison.png\" target=\"_blank\" rel=\"noopener\"><img src=\"paper-solution-assets/ds-sector-comparison.png\" alt=\"Monthly comparison of residential, commercial and industrial energy consumption\" loading=\"lazy\"></a><figcaption>Monthly comparison of residential, commercial and industrial energy consumption · Open full size</figcaption></figure>"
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
        6
      ],
      [
        "ds-4",
        12
      ]
    ],
    "contextPage": 1,
    "answer": "<p><strong>Use regression imputation.</strong> Fit a model for Petal.Width using another observed numerical measurement, then predict Petal.Width for each row where it is missing.</p>"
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
        12
      ],
      [
        "ds-6",
        5
      ]
    ],
    "contextPage": 1,
    "answer": "<p>Petal.Width is continuous. Petal.Length is observed for both missing rows and has a strong positive relationship with width in the 13 complete rows (Pearson r ≈ 0.977). A regression estimate uses the individual flower’s length. Binning would group flowers into ranges, and clustering would depend on similarity choices for a small sample.</p>"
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
        12
      ],
      [
        "ds-6",
        5
      ]
    ],
    "contextPage": 1,
    "answer": "<p>Take Petal.Width as the dependent variable and fit on the 13 rows with observed width. Among the two candidates checked, Petal.Length has the stronger complete-case association (r ≈ 0.977 versus 0.844 for Sepal.Length). It is also observed at rows 9 and 12. Use that one predictor to keep the model simple for 13 observations.</p>"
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
        12
      ],
      [
        "ds-4",
        13
      ]
    ],
    "contextPage": 1,
    "answer": "<ol><li>Fit Petal.Width = −0.457016 + 0.454287 × Petal.Length from the 13 complete rows.</li><li>Row 9 has Petal.Length = 1.4, giving <strong>0.1790</strong>.</li><li>Row 12 has Petal.Length = 5.1, giving <strong>1.8598</strong>. To match the table’s one-decimal precision, enter <strong>0.2</strong> and <strong>1.9</strong>.</li></ol><h4>R code</h4><pre><code>iris_exam &lt;- data.frame(\n  x = c(5.5,6.7,6.9,6.7,4.9,5.5,6,5,4.6,7.9,5,6.5,5.3,6.5,7.2),\n  y = c(1.3,5.2,5.4,5,3.3,4,4.5,1.5,1.4,6.4,1.6,5.1,1.5,5.8,6.1)\n)\niris_exam$width &lt;- c(.2,2.3,2.1,1.7,1,1.3,1.6,.2,NA,2,.2,NA,.2,2.2,2.5)\nimp &lt;- lm(width ~ y, data = iris_exam)\nmissing &lt;- is.na(iris_exam$width)\npredict(imp, newdata = iris_exam[missing, ])</code></pre>"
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
        13
      ],
      [
        "ds-5",
        17
      ],
      [
        "ds-5",
        19
      ],
      [
        "ds-5",
        22
      ]
    ],
    "answer": "<ol><li>Give all five columns valid, distinct names. Use actual NA in the numeric column and convert the strings \"NA\" and \"\" to missing values.</li><li>Keep columns with at least one observed value. Then remove incomplete rows and duplicates. This leaves six rows in the example.</li><li>Apply boxplot.stats to numeric columns. The value 9 in Column1 is flagged and its row is removed.</li></ol><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Column1</th><th scope=\"col\">Column2</th><th scope=\"col\">Column3</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>a</td></tr><tr><td>2</td><td>2</td><td>b</td></tr><tr><td>3</td><td>3</td><td>c</td></tr><tr><td>4</td><td>4</td><td>A x</td></tr><tr><td>1</td><td>5</td><td>x</td></tr></tbody></table></div><p>Use colSums(!is.na(data)) > 0, na.omit(data), unique(data_clean) and boxplot.stats(data_clean[[col]])$out in the relevant blanks. Exclude outliers with !(data_clean[[col]] %in% outliers).</p><h4>R code</h4><pre><code>data &lt;- data.frame(\n  x1 = c(1:4, 1, 9, NA, 1, 1, NA),\n  x2 = c(1:5, 1, &quot;NA&quot;, 1, 1, &quot;NA&quot;),\n  x3 = c(letters[1:3], &quot;A x&quot;, &quot;x&quot;, &quot;y y&quot;, &quot;x&quot;, &quot;a&quot;, &quot;a&quot;, NA),\n  x4 = &quot;&quot;, x5 = NA\n)\nnames(data) &lt;- paste0(&quot;Column&quot;, seq_along(data))\ndata[data == &quot;NA&quot;] &lt;- NA\ndata[data == &quot;&quot;] &lt;- NA\ndata &lt;- data[, colSums(!is.na(data)) &gt; 0, drop = FALSE]\ndata_clean &lt;- unique(na.omit(data))\n\n# Numeric strings in Column2 can now be converted safely.\ndata_clean$Column2 &lt;- type.convert(data_clean$Column2, as.is = TRUE)\nnumeric_cols &lt;- sapply(data_clean, is.numeric)\nfor (col in names(data_clean)[numeric_cols]) {\n  outliers &lt;- boxplot.stats(data_clean[[col]])$out\n  data_clean &lt;- data_clean[!data_clean[[col]] %in% outliers, , drop = FALSE]\n}\ndata_clean</code></pre>"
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
        18
      ],
      [
        "ds-7",
        19
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Aspect</th><th scope=\"col\">Lambda</th><th scope=\"col\">Kappa</th></tr></thead><tbody><tr><td>Design</td><td>Batch computation over the historical store and a separate speed layer for recent events. The serving layer combines their views.</td><td>Stream processor over a durable event log. The same processing logic can rebuild results by replaying history.</td></tr><tr><td>Processing</td><td>Fast provisional results plus periodic historical recomputation.</td><td>Events processed continuously. A corrected job replays the retained log to rebuild its view.</td></tr><tr><td>Complexity</td><td>Maintain batch and stream pipelines, reconcile their outputs and account for overlap.</td><td>One processing model, but event retention, replay cost, state and ordering still need management.</td></tr></tbody></table></div><p><strong>Lambda example.</strong> Retail demand monitoring can use a speed layer for live stockout alerts and nightly batch recomputation for finalized metrics that incorporate late sales and returns.</p><p><strong>Kappa example.</strong> A monitored equipment fleet can derive live threshold alerts from its event stream and replay all retained readings when an alert rule changes. Keep the log long enough for the required rebuild.</p>"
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
        "ds-5",
        22
      ],
      [
        "ds-4",
        13
      ],
      [
        "ds-4",
        30
      ],
      [
        "ds-6",
        11
      ],
      [
        "ds-6",
        13
      ]
    ],
    "answer": "<ol><li><strong>Box plot.</strong> Compute the interquartile range IQR = Q₃ − Q₁. Values below Q₁ − 1.5 × IQR or above Q₃ + 1.5 × IQR are potential outliers. The whiskers end at the most extreme observed values inside the fences; points outside are plotted separately.</li><li><strong>Fit the regression.</strong> Exclude students 4 and 12 from the fit because their Y is missing. For the 13 complete pairs, ΣX = 701, ΣY = 767, ΣX² = 38,075 and ΣXY = 41,548. Slope = [13(41,548) − 701(767)] / [13(38,075) − 701²] = 0.687465. Intercept = 767/13 − 0.687465(701/13) = 21.929771.</li><li><strong>Standardize X.</strong> X is available for all 15 students, so use x̄ = 54.333333 and sample SD = 4.805751. For each student, z = (X − 54.333333)/4.805751. In row order the z-scores are −1.526, −0.277, −0.694, 1.387, 1.179, −1.318, 0.763, 0.555, 0.139, 0.347, 1.803, −0.277, −0.486, −1.110 and −0.486.</li><li><strong>Predict using raw X</strong> in Ŷ = 21.929771 + 0.687465X. Use the unrounded coefficients for the final numbers.</li></ol><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Student</th><th scope=\"col\">X</th><th scope=\"col\">Actual Y</th><th scope=\"col\">Predicted Y</th><th scope=\"col\">Actual − predicted</th></tr></thead><tbody><tr><td>4</td><td>61</td><td>72</td><td>63.86514</td><td>8.13486</td></tr><tr><td>12</td><td>53</td><td>48</td><td>58.36542</td><td>−10.36542</td></tr></tbody></table></div><p>ME = (8.13486 − 10.36542)/2 ≈ <strong>−1.11528</strong>. MAE ≈ <strong>9.25014</strong>, MSE ≈ <strong>86.80893</strong>, and RMSE = √MSE ≈ <strong>9.31713</strong>.</p><h4>R code</h4><pre><code>grades &lt;- data.frame(\n  X = c(47,53,51,61,60,48,58,57,55,56,63,53,52,49,52),\n  Y = c(50,44,67,NA,63,53,58,57,50,72,68,NA,60,58,67)\n)\nmetrics &lt;- function(actual, predicted) {\n  e &lt;- actual - predicted\n  c(ME = mean(e), MAE = mean(abs(e)),\n    MSE = mean(e^2), RMSE = sqrt(mean(e^2)))\n}\nfit &lt;- lm(Y ~ X, data = grades)\ngrades$Z &lt;- as.numeric(scale(grades$X))\ncoef(fit)\nround(grades$Z, 3)\npred &lt;- predict(fit, grades[c(4,12), ])\npred\nmetrics(c(72,48), pred)</code></pre>"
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
        20
      ],
      [
        "ds-6",
        21
      ],
      [
        "ds-6",
        33
      ],
      [
        "ds-6",
        37
      ]
    ],
    "answer": "<p>Treat <strong>on time</strong> as positive. Read the rows as predicted classes and the columns as actual classes.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Classifier / prediction</th><th scope=\"col\">Actual on time</th><th scope=\"col\">Actual late</th></tr></thead><tbody><tr><td>A · on time</td><td>131 TP</td><td>155 FP</td></tr><tr><td>A · late</td><td>19 FN</td><td>195 TN</td></tr><tr><td>B · on time</td><td>82 TP</td><td>72 FP</td></tr><tr><td>B · late</td><td>68 FN</td><td>278 TN</td></tr></tbody></table></div><ol><li><strong>F1 = 2TP/(2TP + FP + FN).</strong> A: 262/436 = 0.6009. B: 164/304 = 0.5395. Choose A for F1.</li><li><strong>Accuracy = (TP + TN)/500.</strong> A: 326/500 = 65.2%. B: 360/500 = 72.0%. Choose B for accuracy.</li><li><strong>Type I / false positive.</strong> Predict on time for a late flight. A misclassifies 155 of 350 late flights (44.3%), versus 72 of 350 (20.6%) for B. These errors can leave passengers and staff without a delay warning.</li><li><strong>Type II / false negative.</strong> Predict late for an on-time flight. A misclassifies 19 of 150 on-time flights (12.7%), versus 68 of 150 (45.3%) for B. These can trigger unnecessary rebooking or disruption alerts.</li></ol>"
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
        20
      ],
      [
        "ds-note-4",
        28
      ],
      [
        "ds-note-4",
        30
      ]
    ],
    "lastPage": 2,
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Objective</th><th scope=\"col\">Plot</th><th scope=\"col\">Reason</th></tr></thead><tbody><tr><td>Monthly total use</td><td>Line plot with points</td><td>Shows changes over ordered months.</td></tr><tr><td>Temperature and total use</td><td>Scatter plot</td><td>Shows the relationship between two numeric variables.</td></tr><tr><td>Seasonal distribution</td><td>Box plot by season</td><td>Compares within-season spread and median. Each season has three monthly observations in this dataset.</td></tr><tr><td>Monthly residential use</td><td>Line plot with points</td><td>Shows residential trends across ordered months.</td></tr></tbody></table></div><p>For the seasonal view use Dec–Feb, Mar–May, Jun–Aug and Sep–Nov. Preserve the month order with a factor and group the monthly line as one series.</p><h4>R code</h4><pre><code>library(ggplot2)\n\nData &lt;- data.frame(\n  Month = factor(month.abb, levels = month.abb),\n  Total_Consumption = c(1200,1100,950,980,1020,1050,1250,1300,1220,1000,950,1150),\n  Residential_Consumption = c(400,380,350,360,370,390,420,440,410,380,360,400),\n  Commercial_Consumption = c(500,450,400,420,430,450,500,520,490,440,400,460),\n  Industrial_Consumption = c(300,270,200,200,220,210,330,340,320,180,190,290),\n  Temperature = c(-5,0,5,10,15,20,25,30,20,10,0,-5)\n)\n\nmonthly &lt;- function(y, label) {\n  ggplot(Data, aes(Month, .data[[y]], group = 1)) +\n    geom_line() + geom_point() + labs(x = &quot;Month&quot;, y = label) +\n    theme_minimal()\n}\np_total &lt;- monthly(&quot;Total_Consumption&quot;, &quot;Total consumption&quot;)\np_temp &lt;- ggplot(Data, aes(Temperature, Total_Consumption)) +\n  geom_point() + labs(x = &quot;Temperature&quot;, y = &quot;Total consumption&quot;) +\n  theme_minimal()\n\nData$Season &lt;- factor(c(&quot;Winter&quot;,&quot;Winter&quot;,&quot;Spring&quot;,&quot;Spring&quot;,&quot;Spring&quot;,\n                        &quot;Summer&quot;,&quot;Summer&quot;,&quot;Summer&quot;,&quot;Autumn&quot;,&quot;Autumn&quot;,\n                        &quot;Autumn&quot;,&quot;Winter&quot;),\n                      levels = c(&quot;Winter&quot;,&quot;Spring&quot;,&quot;Summer&quot;,&quot;Autumn&quot;))\np_season &lt;- ggplot(Data, aes(Season, Total_Consumption)) +\n  geom_boxplot() + labs(x = &quot;Season&quot;, y = &quot;Total consumption&quot;) +\n  theme_minimal()\np_res &lt;- monthly(&quot;Residential_Consumption&quot;, &quot;Residential consumption&quot;)\n\nprint(p_total)\nprint(p_temp)\nprint(p_season)\nprint(p_res)</code></pre><figure class=\"model-figure\"><a href=\"paper-solution-assets/ds-energy-plots.png\" target=\"_blank\" rel=\"noopener\"><img src=\"paper-solution-assets/ds-energy-plots.png\" alt=\"Monthly total, temperature versus total, seasonal total distribution and monthly residential energy use\" loading=\"lazy\"></a><figcaption>Monthly total, temperature versus total, seasonal total distribution and monthly residential energy use · Open full size</figcaption></figure>"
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
        8
      ],
      [
        "ds-note-5",
        7
      ]
    ],
    "answer": "<ol><li>Read the file as a data frame and keep hp, cyl, disp and gear. Assume the filename is mtcar.csv.</li><li>Calculate and report mean horsepower using observed values only, then fill missing hp values with that mean.</li><li>Use a running median of width 3 on the ordered horsepower series and select all four-cylinder rows tied at the highest filtered horsepower. The resulting cars depend on the input file and its row order.</li></ol><h4>R code</h4><pre><code>car_data &lt;- read.csv(&quot;mtcar.csv&quot;, na.strings = c(&quot;&quot;, &quot;NA&quot;))\ntest_car &lt;- car_data[, c(&quot;hp&quot;,&quot;cyl&quot;,&quot;disp&quot;,&quot;gear&quot;), drop = FALSE]\nhp_mean &lt;- mean(test_car$hp, na.rm = TRUE)\nhp_mean\nstopifnot(is.finite(hp_mean))\ntest_car$hp[is.na(test_car$hp)] &lt;- hp_mean\ntest_car$hp_filtered &lt;- stats::runmed(test_car$hp, k = 3, endrule = &quot;median&quot;)\nfour &lt;- subset(test_car, cyl == 4)\nif (nrow(four)) four[four$hp_filtered == max(four$hp_filtered), , drop = FALSE]</code></pre>"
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
        9
      ],
      [
        "ds-1",
        10
      ],
      [
        "ds-1",
        12
      ],
      [
        "ds-1",
        13
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Scenario</th><th scope=\"col\">Problem type</th><th scope=\"col\">Reason</th></tr></thead><tbody><tr><td>Identify a flower’s species</td><td>Classification</td><td>Predict a predefined class label.</td></tr><tr><td>Group customers by purchasing patterns</td><td>Clustering</td><td>Discover groups from similarity in unlabeled data.</td></tr><tr><td>Allocate company resources</td><td>Optimization</td><td>Choose feasible allocations that maximize an objective.</td></tr><tr><td>Predict house prices</td><td>Regression</td><td>Estimate a continuous numeric value.</td></tr><tr><td>Estimate seasonal demand</td><td>Regression</td><td>Predict a numeric demand amount from past observations.</td></tr><tr><td>Forecast a stock price</td><td>Regression (time-series forecasting)</td><td>Predict a numeric price using time-ordered data.</td></tr></tbody></table></div>"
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
        13
      ],
      [
        "ds-5",
        17
      ],
      [
        "ds-5",
        19
      ],
      [
        "ds-5",
        22
      ]
    ],
    "answer": "<ol><li>Give all five columns valid, distinct names. Use actual NA in the numeric column and convert the strings \"NA\" and \"\" to missing values.</li><li>Keep columns with at least one observed value. Then remove incomplete rows and duplicates. This leaves six rows in the example.</li><li>Apply boxplot.stats to numeric columns. The value 9 in Column1 is flagged and its row is removed.</li></ol><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Column1</th><th scope=\"col\">Column2</th><th scope=\"col\">Column3</th></tr></thead><tbody><tr><td>1</td><td>1</td><td>a</td></tr><tr><td>2</td><td>2</td><td>b</td></tr><tr><td>3</td><td>3</td><td>c</td></tr><tr><td>4</td><td>4</td><td>A x</td></tr><tr><td>1</td><td>5</td><td>x</td></tr></tbody></table></div><p>The example repeats the input name x1. Use distinct placeholder names before assigning Column1, Column2 and so on.</p><h4>R code</h4><pre><code>data &lt;- data.frame(\n  x1 = c(1:4, 1, 9, NA, 1, 1, NA),\n  x2 = c(1:5, 1, &quot;NA&quot;, 1, 1, &quot;NA&quot;),\n  x3 = c(letters[1:3], &quot;A x&quot;, &quot;x&quot;, &quot;y y&quot;, &quot;x&quot;, &quot;a&quot;, &quot;a&quot;, NA),\n  x4 = &quot;&quot;, x5 = NA\n)\nnames(data) &lt;- paste0(&quot;Column&quot;, seq_along(data))\ndata[data == &quot;NA&quot;] &lt;- NA\ndata[data == &quot;&quot;] &lt;- NA\ndata &lt;- data[, colSums(!is.na(data)) &gt; 0, drop = FALSE]\ndata_clean &lt;- unique(na.omit(data))\n\n# Numeric strings in Column2 can now be converted safely.\ndata_clean$Column2 &lt;- type.convert(data_clean$Column2, as.is = TRUE)\nnumeric_cols &lt;- sapply(data_clean, is.numeric)\nfor (col in names(data_clean)[numeric_cols]) {\n  outliers &lt;- boxplot.stats(data_clean[[col]])$out\n  data_clean &lt;- data_clean[!data_clean[[col]] %in% outliers, , drop = FALSE]\n}\ndata_clean</code></pre>"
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
        4
      ]
    ],
    "answer": "<ol><li>Draw 60 integers and arrange them in 12 rows and 5 columns. Create a factor that assigns four rows to each of Group1, Group2 and Group3.</li><li>For each column, use tapply to split its values by the factor and calculate the mean for each group. Applying that calculation to all five columns produces the required 3 × 5 matrix.</li></ol><h4>R code</h4><pre><code>set.seed(548)\nx &lt;- matrix(sample.int(100, 60, replace = TRUE), nrow = 12, ncol = 5,\n            dimnames = list(NULL, paste0(&quot;Column&quot;, 1:5)))\ngroup &lt;- factor(rep(paste0(&quot;Group&quot;, 1:3), each = 4))\ngroup_means &lt;- apply(x, 2, function(column) tapply(column, group, mean))\ngroup_means\nstopifnot(identical(dim(group_means), c(3L, 5L)))</code></pre>"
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
        4
      ],
      [
        "ds-6",
        5
      ]
    ],
    "contextPage": 1,
    "answer": "<ol><li>Exclude students 4 and 12 because their Y is missing. For the remaining 13 students, ΣX = 701, ΣY = 767, ΣXY = 41,548 and Ȳ = 59.</li><li>Sample covariance = [ΣXY − ΣXΣY/n]/(n − 1) = [41,548 − 701 × 767/13]/12 = (41,548 − 41,359)/12 = <strong>15.75 marks²</strong>.</li><li>The positive covariance means UCS410 scores above their mean tend to go with UCS548 scores above their mean. The association alone cannot establish that changing UCS410 scores, or the common factor mentioned in the prompt, will cause a change in UCS548 scores.</li></ol><h4>R code</h4><pre><code>grades &lt;- data.frame(\n  X = c(47,53,51,61,60,48,58,57,55,56,63,53,52,49,52),\n  Y = c(50,44,67,NA,63,53,58,57,50,72,68,NA,60,58,67)\n)\ncov(grades$X, grades$Y, use = &quot;complete.obs&quot;)</code></pre>"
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
