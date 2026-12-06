const papers = [
  {id:'est', code:'UCS420', name:'EST · May 2025', date:'26 May 2025', priority:'Start here', max:50, pages:2, rule:'Attempt any 5 of 6 questions, including both parts.', file:'EST2025UCS420.pdf'},
  {id:'dec25', code:'UCS712', name:'EST · Dec 2025', date:'19 Dec 2025', priority:'Next', max:50, pages:2, rule:'Attempt any 4 of 7 questions with all parts (48 marks), plus 2 marks for following the page-number instruction.', file:'UCS712_EST_O_DEC25.pdf'},
  {id:'ucs712', code:'UCS712', name:'EST · Dec 2024', date:'13 Dec 2024', priority:'Next', max:50, pages:2, rule:'Attempt any 5 of 6 questions with all subparts.', file:'UCS712.PDF'},
  {id:'aux', code:'UCS420', name:'Auxiliary · Aug 2025', date:'22 Aug 2025', priority:'Then', max:100, pages:2, rule:'Attempt any 5 of 6 questions in order, including all parts of each attempted question. Write the response page numbers on the front of the answer sheet.', file:'UCS420_AUX_O_Aug-Sep2025.pdf'},
  {id:'summer', code:'UCS420', name:'Summer EST · Jul 2026', date:'20 Jul 2026', priority:'Then', max:40, pages:2, rule:'Attempt any 5 of 6 questions with all subparts.', file:'UCS420_SUM_EST_E_July2026.pdf'}
];
const lectures = {
  ai:'L1–2 · Cognitive computing foundations',
  big:'L2 · Big Data and the 5 Vs',
  design:'L3–4 · Stages and design of cognitive systems',
  watson:'L3–4 · Watson workflow; L5–6 · question analysis and hypothesis scoring',
  ontology:'L5–6 · The corpus, taxonomies and data catalogs',
  stats:'L7–8 · Hypothesis testing',
  nlp:'L9–10 · NLP levels and text preprocessing',
  tf:'L11–12 · TF-IDF and Zipf’s law; L13 · TF-IDF practice',
  reason:'L14 · Types of reasoning',
  csp:'L15–17 · Constraint-based reasoning',
  meta:'L15–17 · Meta-reasoning',
  concept:'L20 · Concept learning and FIND-S',
  common:'L20 · Common-sense learning',
  ebl:'L20 · Concept learning; L21 · Explanation-based learning',
  analytics:'L23 · Predictive and advanced analytics',
  linear:'L3–4 · Modeling a linear relationship; L5–6 · Regression recap',
  ml:'L2 · Machine learning foundations; L23 · Predictive analytics',
  neural:'L23 · Artificial neural networks and activation',
  text:'L23 · Text analytics; L9–10 · Text preprocessing',
  image:'L23 · Image analytics',
  speech:'L23 · Speech analytics'
};
const N='Natural language processing', R='Reasoning', C='Constraint satisfaction', L='Learning methods', M='Machine learning', A='Analytics', B='Big Data', K='Knowledge representation', F='Cognitive computing', H='Hypothesis testing';
const groups = {
est: [
['1A',6,1,[N],'TF-IDF','Calculate TF-IDF and identify the most important word(s) in each document. Keep all words in their current form.','tf','Document 1: The sky is blue\nDocument 2: The sun in the sky is bright'],
['1B',4,1,[R],'Meta-reasoning vs object-level reasoning','Define meta-reasoning and distinguish it from object-level reasoning.','meta'],
['2A',6,1,[C],'AC-3 and arc consistency','Simulate AC-3 and report the final domains for x₁, x₂ and x₃.','csp','D(x₁) = D(x₂) = D(x₃) = {1, 2, 3}. Constraints: x₁ = x₂ and x₂ < x₃.'],
['2B',4,1,[N,R],'Stemming and lemmatization; case-based and analogical reasoning','(i) Compare stemming and lemmatization with examples. (ii) Compare case-based and analogical reasoning.','nlp,reason'],
['3A',6,1,[M],'Simple linear regression','Choose an appropriate model and predict Y for S6 from the given X and Y observations.','linear','Given in (X, Y) order: S1 (3, −3.7), S2 (4, 3.5), S3 (5, 2.5), S4 (6, 11.5), S5 (2, 5.7), S6 (3, ?).'],
['3B',4,1,[K],'Taxonomy and ontology','Use the library analogy to discuss how taxonomy and ontology help organize and understand data.','ontology'],
['4A',5,1,[L,R],'Common-sense learning and reasoning','Describe the structured approach to implementing common-sense learning and explain its limitations.','common'],
['4B',5,2,[L],'Explanation-based learning vs concept learning','Compare the strengths and limitations of both learning approaches for medical diagnosis systems.','ebl'],
['5A',5,2,[N],'NLP levels: phonology through semantics','Explain what phonology examines in “Alice poured tea into the cup,” how morphology handles “poured,” what lexical and syntactic analysis do, and which stage interprets the meaning of “John opened the window.”','nlp'],
['5B',5,2,[B],'Five Vs of Big Data','Apply the characteristics of Big Data to a global ride-hailing company using ride requests, GPS, ride histories, driver ratings, payment transactions and traffic conditions.','big'],
['6A',5,2,[L],'FIND-S and hypothesis-space size','Count semantically and syntactically distinct hypotheses, explain the difference and trace FIND-S after every instance in order. Give the final hypothesis.','concept','Columns: Study time, Attendance, Notes taken, Sleep hours, Fee → Pass\n1: Small, Regular, No, Many, Affordable → No\n2: Big, Low, No, One, Expensive → Yes\n3: Big, Regular, Always, Few, Expensive → No\n4: Medium, Low, No, Many, Expensive → Yes\n5: Small, Low, No, Many, Affordable → Yes\n6: Big, Regular, No, Many, Affordable → No'],
['6B',5,2,[A],'Purpose and types of analytics','Explain why the course studies analytics, and list and briefly explain the types covered.','analytics']
],
dec25: [
['1',12,1,[L],'FIND-S, instance space and distinct hypotheses','Trace FIND-S for allergy cases, justify the 145 semantically distinct hypotheses, recalculate instance and hypothesis counts with Ingredients (Peanuts, Dairy, Gluten), and generalize to a new k-valued attribute.','concept','Columns: Restaurant, Meal, Day, Cost → Reaction\n1: Sam’s, breakfast, Friday, cheap → yes\n2: Hilton, lunch, Friday, expensive → no\n3: Sam’s, lunch, Saturday, cheap → yes\n4: Denny’s, breakfast, Sunday, cheap → no\n5: Sam’s, breakfast, Sunday, expensive → no'],
['2A',3,1,[L],'Explanation-based learning vs concept learning','Compare and contrast explanation-based learning and concept learning.','ebl'],
['2B',4,1,[L,R],'Common-sense learning and reasoning','Describe how common-sense learning is implemented in cognitive systems and discuss its limitations.','common'],
['2C',5,1,[R],'Identifying reasoning types','Identify the reasoning type in five restaurant scenarios: revising a delivery conclusion after learning about drones, applying a rule about desserts, reusing a prior complaint, inferring the likely cause of falling ratings, and generalizing from soup orders on rainy evenings.','reason'],
['3A',6,1,[C],'Chronological backtracking and map coloring','Solve the Australian map-coloring CSP using chronological backtracking. The graph and full variable list continue on page 2.','csp','Variables: WA, NT, Q, NSW, V, SA and T. Colors: red, green and blue. Adjacencies: WA–NT, WA–SA, NT–SA, NT–Q, SA–Q, SA–NSW, SA–V, Q–NSW and NSW–V. T is isolated.',2],
['3B',6,2,[B,A],'Big Data analytics and cognitive computing','Explain how the two fields complement each other, identify key Big Data analytics technologies and discuss their future scope.','big,analytics'],
['4A',7,2,[C],'AC-3 and arc consistency','Simulate AC-3 and report the final domain of every variable.','csp','A, B, C and D each start with {1, 2, 3}. Constraints: A ≠ B, C < B and C < D.'],
['4B',5,2,[F],'Cognitive system design for fraud detection','Explain the key cognitive computing design principles for detecting suspicious transactions in real time at a multinational bank.','ai,design'],
['5A',7,2,[N],'TF-IDF','Compute TF-IDF step by step and identify the most important word(s) in each document using the vocabulary as written.','tf','Document 1: Machine learning improves decision making\nDocument 2: Deep learning improves machine intelligence'],
['5B',5,2,[H],'Null and alternative hypotheses; test tails','State the hypotheses for a claimed mean battery life of 10 hours after a process change. Choose a one- or two-tailed test and justify the choice.','stats'],
['6A',6,2,[F],'Cognitive computing vs AI','Distinguish cognitive computing from AI with examples, benefits and drawbacks.','ai'],
['6B',6,2,[N],'NLP levels: phonology through semantics','Explain phonology for “The dog chased the ball,” morphology for “chased,” the role of lexical analysis, what syntactic analysis determines and which stage interprets “The child closed the door.”','nlp'],
['7A',8,2,[M],'Neural network activation functions','Select and justify activation functions for continuous student scores, binary movie-review sentiment and a deep network whose neurons stop activating during training.','neural'],
['7B',4,2,[K],'Taxonomy and ontology','Use the library analogy to describe how taxonomy and ontology help organize and understand data.','ontology']
],
ucs712: [
['1A',5,1,[C],'CSP fundamentals, applications and limits','Explain constraint satisfaction problems, provide real-world examples and illustrate challenges and limitations of constraint reasoning.','csp'],
['1B',5,1,[A],'Image analytics: uses and value','Explain why image analytics matters, give use cases and discuss business optimization and opportunities across industries.','image'],
['2A',5,1,[A],'Speech analytics for customer support','Design a call-recording analysis solution for sentiment, recurring issues and agent performance. Explain design considerations, customer satisfaction and operational efficiency.','speech'],
['2B',5,1,[B,A],'Big Data analytics and cognitive computing','Explain how Big Data analytics and cognitive computing complement each other. Identify key technologies and discuss future scope.','big,analytics'],
['3A',5,1,[A,N],'Multilingual text analytics and reporting','Explain preprocessing and standardization of multilingual e-commerce reviews and how to visualize sentiment, complaints, mentioned features and improvement suggestions.','text'],
['3B',5,1,[M],'Naïve Bayes classification','Predict the species of a green, two-legged, tall, non-smelly entity using Naïve Bayes. The training table is on page 2.','ml','Columns: Color, Legs, Height, Smelly → Species\n1: White, 3, Short, Yes → M\n2: Green, 2, Tall, No → M\n3: Green, 3, Short, Yes → M\n4: White, 3, Short, Yes → M\n5: Green, 2, Short, No → H\n6: White, 2, Tall, No → H\n7: White, 2, Tall, No → H\n8: White, 2, Short, Yes → H',2],
['4A',6,2,[M],'K-means clustering and Euclidean distance','Run two iterations of K-means with K = 2 and Euclidean distance. Use the first two points as initial centroids and show both iterations and clusters.','ml','Points: (185, 72), (170, 56), (168, 60), (179, 68), (182, 72), (188, 77).'],
['4B',4,2,[M],'Confusion matrix and ML vs deep learning','Illustrate the confusion matrix for ML algorithms and compare machine learning with deep learning.','ml'],
['5A',5,2,[K],'Ontology and semantic interoperability','Explain ontology in knowledge representation and reasoning, how it supports interoperability and what makes it difficult to develop and deploy. Use healthcare or e-commerce examples.','ontology'],
['5B',5,2,[M],'Reinforcement learning and spam filtering','Explain how a system can play chess using reinforcement learning and outline the steps for designing an email spam filter.','ml'],
['6A',5,2,[H,F],'Test tails; Watson question analysis','Discuss one- and two-tailed hypothesis testing with examples. Define question analysis and classification in IBM Watson services.','stats,watson'],
['6B',5,2,[R,A],'Meta-reasoning and predictive analytics','Write short notes with examples on meta-reasoning and predictive analytics.','meta,analytics']
],
aux: [
['1',20,1,[L],'FIND-S and hypothesis-space size','Count the semantically and syntactically distinct hypotheses, explain the difference, and trace FIND-S after each EnjoySport training row.','concept','Columns: Sky, AirTemp, Humidity, Wind, Water, Forecast → EnjoySport\n1: Sunny, Warm, Normal, Strong, Warm, Same → Yes\n2: Sunny, Warm, High, Weak, Warm, Same → Yes\n3: Rainy, Cold, High, Strong, Warm, Change → No\n4: Cloudy, Warm, High, Strong, Cool, Change → Yes'],
['2A',10,1,[C],'Chronological backtracking and map coloring','Color the four countries in the map using chronological backtracking, so neighbors have different colors.','csp','France x₁: {Blue, Violet}. Spain x₂: {Blue, Jade, Rose, Violet}. Switzerland x₃: {Blue, Rose}. Italy x₄: {Blue, Rose}. Edges: France–Spain, France–Switzerland, France–Italy, Switzerland–Italy.'],
['2B',10,1,[C],'AC-3 and arc consistency','Simulate AC-3 and give the final domain of each variable.','csp','D(x₁) = {1, 2, 3}, D(x₂) = {1, 2}, D(x₃) = {2, 3}. Constraints: x₁ < x₂ and x₂ ≠ x₃.'],
['3A',10,1,[N],'Bag of Words and inverse document frequency','Build the Bag of Words model, explain its drawbacks, and compute IDF for every unique term.','tf','Document 1: I think therefore I am\nDocument 2: Can you think\nDocument 3: I don’t think therefore I don’t know who I am'],
['3B',10,2,[M],'Least squares, residuals and MSE','Fit a regression line from study hours to MST scores. Compute each fitted value, each residual and the mean squared error.','linear','(Study hours, MST score): (2, 8), (3, 12), (5, 20), (7, 30).'],
['4A',10,2,[H],'Two-tailed one-sample t-test','At the 1% significance level, test the claim that mean thermometer life is 20 months. The paper gives the critical t value as 3.707.','stats','Lifetimes in months: 19, 21, 25, 16, 17, 14, 21.'],
['4B.1',2.5,2,[L],'General and specific hypotheses','Compare general (called generic in the paper) and specific hypotheses.','concept'],
['4B.2',2.5,2,[R],'Case-based and analogical reasoning','Compare case-based reasoning with analogical reasoning.','reason'],
['4B.3',2.5,2,[L],'Concept learning and explanation-based learning','Compare concept learning with explanation-based learning.','ebl'],
['4B.4',2.5,2,[F],'Cognitive computing and artificial intelligence','Compare cognitive computing with artificial intelligence.','ai'],
['5A',10,2,[M],'Logistic regression and probability threshold','Using score Y = −64 + 2 × hours studied, calculate the pass probability at 33 hours and compare with the recorded outcome. Find the hours required for at least a 95% pass probability.','ml','Hours → result (1 = pass, 0 = fail): 29 → 0, 15 → 0, 33 → 1, 28 → 1, 39 → 1.'],
['5B',10,2,[N],'Phonology, morphology, lexical semantics, syntax and semantics','Explain phonetics or phonology for a spoken sentence, the morphology of “unhappiness,” the lexical meaning of “barked,” the syntax of a cat chasing a mouse, and the roles in Mary giving John a book.','nlp'],
['6.1',5,2,[K],'Corpus, ontologies and taxonomies','Write a short note on a corpus, ontologies and taxonomies.','ontology'],
['6.2',5,2,[A,N],'Text analytics','Write a short note on text analytics.','text'],
['6.3',5,2,[A],'Image analytics','Write a short note on image analytics.','image'],
['6.4',5,2,[R],'Common-sense reasoning','Write a short note on common-sense reasoning.','reason,common']
],
summer: [
['1A',4,1,[R],'Deductive, abductive, inductive and non-monotonic reasoning','Identify the reasoning type in each scenario: iron expands on heating, wet grass suggests rain, observed black crows suggest all crows are black, and learning Tweety is a penguin revises the conclusion that it flies.','reason'],
['1B',4,1,[R],'Monotonic vs non-monotonic reasoning','Distinguish the two with examples and explain why monotonic reasoning is generally unsuitable for real-time systems.','reason'],
['2A',4,1,[F],'Cognitive computing vs AI','Give an example of each and state two benefits and two drawbacks of cognitive computing.','ai'],
['2B',4,1,[F,N],'IBM Watson question-answering pipeline','Explain Watson’s sequence from question parsing through hypothesis generation, evidence scoring and confidence-based ranking.','watson'],
['3A',4,1,[N],'Tokenization, stop words, stemming and lemmatization','Tokenize “The women were singing loudly in the theatre.” Count tokens, identify stop words and give stems and lemmas for “playing” and “children.”','nlp'],
['3B',4,2,[N],'Text normalization and the seven NLP levels','Compare stemming and lemmatization with examples, give one limitation of stemming and list the seven NLP levels in order.','nlp'],
['4A',5,2,[C],'Chronological backtracking','Apply chronological backtracking in X → Y → Z order. Show assignments tried, dead ends and one valid solution.','csp','Each domain is {1, 2, 3}. Constraints: X ≠ Y, Y ≠ Z and X < Z.'],
['4B',3,2,[C],'CSP definition and constraint types','Define a CSP as (V, D, C) and give an example each of unary, binary, higher-order or ternary, and global constraints.','csp'],
['5',8,2,[M],'Logistic regression and probability threshold','Using score Y = −64 + 2 × hours studied, calculate the pass probability at 33 hours and compare with the actual outcome. Find the study time needed for at least 95% pass probability.','ml','Hours → result (1 = pass, 0 = fail): 29 → 0, 15 → 0, 33 → 1, 28 → 1, 39 → 1.'],
['6A',5,2,[N],'TF-IDF calculation','Compute TF-IDF for every term in both documents, with TF = term count ÷ document length and IDF = log₁₀(N ÷ df). Use the corpus as written.','tf','Document 1: cognitive systems learn from data\nDocument 2: cognitive systems mimic human reasoning'],
['6B',3,2,[N],'TF-IDF interpretation and Zipf’s law','Use the Q6 corpus to identify the most important words in each document and explain why frequent terms such as “cognitive” and “systems” receive near-zero TF-IDF.','tf']
]};
const questions = papers.flatMap(paper => groups[paper.id].map(([number,marks,page,topics,subtopic,prompt,refs,data='',lastPage=page], order) => ({
  id:paper.id+'-'+number, paper, number, marks, page, lastPage, topics, subtopic, prompt, refs:refs.split(',').map(key=>lectures[key]), data, order
})));
