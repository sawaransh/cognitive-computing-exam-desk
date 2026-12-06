const solutions = {
  'est-1A': `
    <p><strong>Answer.</strong> <em>blue</em> ranks highest in Document 1. <em>sun, in, the, bright</em> tie in Document 2.</p>
    <ol>
      <li>Keep the vocabulary case-sensitive as written. Document 1 has 4 tokens (The, sky, is, blue). Document 2 has 7 tokens (The, sun, in, the, sky, is, bright). Treat <em>The</em> and <em>the</em> as separate tokens.</li>
      <li>Use TF = count ÷ document length and IDF = ln(2 ÷ df), where df is the number of documents containing the term. Every present term occurs once in its document.</li>
      <li>Multiply TF by IDF. A term in both documents has IDF 0. A term in just one has IDF ln 2 ≈ 0.6931.</li>
    </ol>
    <table class="solution-table">
      <caption>Weights for all eight terms, grouped when equal</caption>
      <thead><tr><th scope="col">Terms</th><th scope="col">df</th><th scope="col">Doc 1</th><th scope="col">Doc 2</th></tr></thead>
      <tbody>
        <tr><th scope="row">The, sky, is</th><td>2</td><td>0</td><td>0</td></tr>
        <tr><th scope="row">blue</th><td>1</td><td>ln 2 / 4 ≈ 0.1733</td><td>0</td></tr>
        <tr><th scope="row">sun, in, the, bright</th><td>1</td><td>0</td><td>ln 2 / 7 ≈ 0.0990</td></tr>
      </tbody>
    </table>
    <p>If you use log base 10 consistently, the nonzero weights become 0.0753 and 0.0430, with the same ranking.</p>`,
  'est-1B': `
    <p><strong>Meta-reasoning</strong> monitors and controls the reasoning process itself. It checks confidence, evaluates progress, and decides whether to continue, switch methods, or gather more evidence.</p>
    <p><strong>Object-level reasoning</strong> performs the task directly. It uses the facts or rules of the problem to draw a conclusion or produce a solution.</p>
    <p><strong>Example.</strong> Assigning colors to regions on a map is object-level reasoning. Detecting that the current search is repeatedly failing and deciding to change the variable order is meta-reasoning.</p>`,
  'est-2A': `
    <p><strong>Final domains.</strong> D(x₁) = {1, 2}, D(x₂) = {1, 2}, D(x₃) = {2, 3}.</p>
    <p>Start each domain at {1, 2, 3}. An arc (xᵢ, xⱼ) removes any value of xᵢ that has no supporting value in the current domain of xⱼ. The queue initially contains both directions of each constraint.</p>
    <ol>
      <li><strong>(x₁, x₂), then (x₂, x₁).</strong> Equality provides support for every value so far.</li>
      <li><strong>(x₂, x₃).</strong> For x₂ &lt; x₃, remove 3 from x₂ because nothing in x₃ is greater than 3. Requeue (x₁, x₂).</li>
      <li><strong>(x₃, x₂).</strong> For x₃ &gt; x₂, remove 1 from x₃ because nothing in x₂ is smaller than 1. Values 2 and 3 still have support.</li>
      <li><strong>(x₁, x₂).</strong> For equality, remove 3 from x₁ because x₂ no longer contains 3. The queue is empty. Both equality domains agree and the inequality has support in both directions.</li>
    </ol>`,
  'est-2B': `
    <h5>(i) Stemming and lemmatization</h5>
    <p><strong>Stemming</strong> uses heuristic rules, often stripping suffixes, so it can return a form that is absent from the dictionary. For example, Porter stemming gives <em>studies → studi</em>. <strong>Lemmatization</strong> uses vocabulary and morphology, often with a part-of-speech tag, to return a dictionary form. It gives <em>studies → study</em> as a verb and can map <em>went → go</em>.</p>
    <h5>(ii) Case-based and analogical reasoning</h5>
    <p><strong>Case-based reasoning</strong> retrieves a similar saved case, reuses or adapts its solution, revises it after testing, and can retain the new case. A help desk can reuse a fix from a similar Wi-Fi ticket.</p>
    <p><strong>Analogical reasoning</strong> maps relationships from a familiar situation to a new one, possibly across domains. For example, a traffic bottleneck suggests how a narrow section limits flow through a network. Both methods reuse prior knowledge. Case-based reasoning starts from stored experiences, while analogy depends on the match between relationships.</p>`,
  'est-3A': `
    <p><strong>Model and answer.</strong> Use simple least-squares linear regression because the input X is numeric and the target Y is continuous. The prediction for S6 is <strong>Ŷ = 2.12</strong>.</p>
    <ol>
      <li>Use S1–S5 to fit the model. The means are x̄ = (3 + 4 + 5 + 6 + 2) / 5 = 4 and ȳ = (−3.7 + 3.5 + 2.5 + 11.5 + 5.7) / 5 = 3.9.</li>
      <li>The sum of squared X deviations is 1 + 0 + 1 + 4 + 4 = 10. The sum of cross-products (x − x̄)(y − ȳ) is 7.6 + 0 − 1.4 + 15.2 − 3.6 = 17.8.</li>
      <li>Slope = 17.8 / 10 = 1.78. Intercept = 3.9 − 1.78 × 4 = −3.22. Therefore Ŷ = −3.22 + 1.78X.</li>
      <li>For S6, X = 3, so Ŷ = −3.22 + 1.78 × 3 = 2.12.</li>
    </ol>`,
  'est-3B': `
    <p>A <strong>taxonomy</strong> arranges concepts in a hierarchy. A library might organize books under Science → Computer Science → Artificial Intelligence. A cognitive system can use these parent–child relationships to classify records and browse broader or narrower subject categories.</p>
    <p>An <strong>ontology</strong> defines concepts, properties and relationships. The library can model a <em>Book</em> written by an <em>Author</em>, having an edition, and covering a <em>Subject</em>. That lets the system answer questions such as “Which authors have written books about AI?” even when the author is stored separately from the subject.</p>
    <p>Together, the hierarchy supports consistent classification and the ontology supplies the relationships needed for semantic search and inference.</p>`,
  'est-4A': `
    <h5>Structured approach</h5>
    <ol>
      <li><strong>Acquire</strong> everyday facts, typical events and plausible causes from resources such as ConceptNet or Cyc, curated examples, and experience.</li>
      <li><strong>Represent</strong> concepts and relationships as a knowledge graph, predicates, or rules. For example, PartOf(wheel, bicycle) is a fact, and “wet surfaces can be slippery” is a default.</li>
      <li><strong>Reason in context.</strong> Retrieve the relevant knowledge, combine it with the current observations, and infer a likely conclusion. A robot may slow down on a wet floor because it expects less traction.</li>
      <li><strong>Validate and update.</strong> Test in varied situations, use feedback to correct bad inferences, and record exceptions or uncertainty. For example, a textured surface may change the risk assessment.</li>
    </ol>
    <h5>Key limitations</h5>
    <p>Knowledge bases have incomplete coverage. Defaults can fail when the context changes, and everyday assumptions can vary by culture or situation. Representing a growing knowledge base and reasoning over it is expensive. Rules may conflict, and learned knowledge can inherit biases or produce plausible but false conclusions.</p>`,
  'est-4B': `
    <p><strong>Explanation-based learning (EBL)</strong> uses a domain theory to explain why one or a few cases satisfy a concept, then generalizes the proof into a reusable rule. In diagnosis, a system could explain an example using a causal rule and a set of findings, then generalize the reasoning to similar cases. This can be data-efficient and provide an auditable explanation. Its accuracy depends on the domain theory. Incomplete rules, exceptions, comorbidities, or noisy observations can yield brittle conclusions.</p>
    <p><strong>Concept learning</strong> induces a general hypothesis from labeled cases. A system might learn which combinations of recorded findings tend to distinguish two diagnoses. It can discover patterns that experts have not encoded. It typically needs more representative labeled data and can learn spurious associations, reflect sampling bias, or generalize poorly to new patient groups.</p>
    <p><strong>Trade-off.</strong> EBL fits cases with strong expert knowledge and limited training examples. Concept learning fits settings with enough reliable labeled examples. The approaches can be combined by using domain knowledge to guide learning and validating the resulting rules on independent cases.</p>`,
  'est-5A': `
    <ol>
      <li><strong>Phonology</strong> examines the language’s sound patterns, such as phonemes and stress, in the spoken form of “Alice poured tea into the cup.”</li>
      <li><strong>Morphology</strong> analyzes the structure of <em>poured</em> as <em>pour</em> + <em>-ed</em>, marking past tense in this sentence.</li>
      <li><strong>Lexical analysis</strong> identifies word tokens and looks up word-level information. It can recognize <em>Alice</em> as a proper noun, <em>poured</em> as a verb, and <em>tea</em> as a noun.</li>
      <li><strong>Syntactic analysis</strong> determines grammatical structure and relationships. Alice is the subject, poured is the verb, tea is its object, and into the cup specifies the destination.</li>
      <li><strong>Semantic analysis</strong> interprets the meaning of “John opened the window,” including John as the agent and the window as what he caused to open.</li>
    </ol>`,
  'est-5B': `
    <ol>
      <li><strong>Volume.</strong> Millions of ride requests, trip records and GPS points accumulate across cities.</li>
      <li><strong>Velocity.</strong> Driver locations, ride requests and traffic arrive continuously and need quick processing for dispatch and live ETAs.</li>
      <li><strong>Variety.</strong> The platform combines location streams, structured payments and ride histories, ratings and traffic feeds.</li>
      <li><strong>Veracity.</strong> GPS drift, duplicate records, incomplete payments and unreliable ratings affect data quality. Validation and reconciliation improve reliability.</li>
      <li><strong>Value.</strong> The company uses the data to match riders faster, predict demand, improve ETAs and detect suspicious payments.</li>
    </ol>`,
  'est-6A': `
    <h5>Hypothesis counts</h5>
    <p>The five inputs have domain sizes (3, 2, 2, 3, 2). Pass is the target label. Under the lecture’s representation, each position can hold a concrete value, <strong>?</strong> for any value, or <strong>∅</strong> for no acceptable value.</p>
    <ol>
      <li><strong>Semantically distinct.</strong> With no ∅ symbols, the number of different match sets is 4 × 3 × 3 × 4 × 3 = 432. All hypotheses containing an ∅ match no examples, so they contribute one more distinct match set. <strong>Total: 433.</strong></li>
      <li><strong>Syntactically distinct.</strong> Count every way of writing a tuple, choosing among d + 2 symbols per position. 5 × 4 × 4 × 5 × 4 = <strong>1,600</strong>.</li>
      <li><strong>Why the counts differ.</strong> Many differently written tuples contain ∅ and so represent the same all-negative classifier.</li>
    </ol>
    <h5>FIND-S trace</h5>
    <p>Start with (∅, ∅, ∅, ∅, ∅). The order is Study time, Attendance, Notes taken, Sleep hours, Fee. On positive examples, generalize each conflicting position to ?. Ignore negative examples.</p>
    <table class="solution-table">
      <caption>Hypothesis after each training instance</caption>
      <thead><tr><th scope="col">Row</th><th scope="col">Pass</th><th scope="col">Hypothesis</th></tr></thead>
      <tbody>
        <tr><th scope="row">1</th><td>No</td><td>(∅, ∅, ∅, ∅, ∅)</td></tr>
        <tr><th scope="row">2</th><td>Yes</td><td>(Big, Low, No, One, Expensive)</td></tr>
        <tr><th scope="row">3</th><td>No</td><td>(Big, Low, No, One, Expensive)</td></tr>
        <tr><th scope="row">4</th><td>Yes</td><td>(?, Low, No, ?, Expensive)</td></tr>
        <tr><th scope="row">5</th><td>Yes</td><td>(?, Low, No, ?, ?)</td></tr>
        <tr><th scope="row">6</th><td>No</td><td>(?, Low, No, ?, ?)</td></tr>
      </tbody>
    </table>
    <p><strong>Final hypothesis:</strong> (?, Low, No, ?, ?). It matches a student with low attendance and no notes, regardless of the other inputs.</p>`,
  'est-6B': `
    <p><strong>Purpose.</strong> Analytics turns raw data into evidence for cognitive systems. The system can describe patterns, reason about causes, forecast outcomes, recommend actions, and classify new inputs.</p>
    <ul>
      <li><strong>Descriptive:</strong> What happened or what is happening? Summarize monthly sales.</li>
      <li><strong>Diagnostic:</strong> Why did it happen? Investigate the drivers of a sales decline.</li>
      <li><strong>Predictive:</strong> What is likely to happen? Forecast next month’s demand.</li>
      <li><strong>Prescriptive:</strong> What should we do? Recommend inventory levels given demand and costs.</li>
      <li><strong>Classification:</strong> Which category does it belong to? Assign an email to spam or legitimate mail.</li>
    </ul>
    <p>L5–6 groups these by the question being answered. L23 also covers analytics by data type: <strong>text</strong> (review sentiment), <strong>image</strong> (object detection), and <strong>speech</strong> (insights from support calls).</p>`
};

Object.assign(solutions, {
  'dec25-1': `
    <p><strong>FIND-S.</strong> Attribute order is Restaurant, Meal, Day, Cost. Begin at (∅, ∅, ∅, ∅). After row 1, the hypothesis is (Sam’s, breakfast, Friday, cheap). Row 2 is negative and leaves it unchanged. Row 3 is positive and disagrees on Meal and Day, producing <strong>(Sam’s, ?, ?, cheap)</strong>. Rows 4 and 5 are negative and leave that final hypothesis unchanged.</p>
    <p><strong>Original spaces.</strong> Domain sizes are 3, 2, 3, 2. There are 3 × 2 × 3 × 2 = <strong>36 possible instances</strong> and 5 × 4 × 5 × 4 = <strong>400 syntactically distinct hypotheses</strong>. There are 4 × 3 × 4 × 3 = 144 hypotheses with no ∅. The tuples containing any ∅ all match the empty set and add one semantic hypothesis, giving <strong>145</strong>.</p>
    <p><strong>Adding Ingredients.</strong> Three values give 36 × 3 = <strong>108 instances</strong>. Including “any ingredient” gives 144 × 4 + 1 = <strong>577 semantically distinct hypotheses</strong>. Including the additional ∅ symbol gives 400 × 5 = <strong>2,000 syntactically distinct hypotheses</strong>.</p>
    <p><strong>General rule.</strong> For a new k-valued attribute, old instance count n becomes nk, old semantic hypothesis count H becomes (H − 1)(k + 1) + 1, and old syntactic count S becomes S(k + 2). The semantic rule preserves just one empty hypothesis.</p>`,
  'dec25-2A': `
    <p><strong>Explanation-Based Learning</strong> uses explicit domain knowledge to explain why a specific example satisfies a concept. It then generalizes the proof into a rule that can apply to new cases. This is largely deductive and can work from one or a few examples, provided the domain theory is reliable.</p>
    <p><strong>Concept learning</strong> uses labeled examples to infer a general description of a target concept, for example by searching a hypothesis space. It is inductive and relies on the examples and the chosen representation. Both produce reusable generalizations. EBL draws support from a proof, while concept learning draws support from observed data.</p>`,
  'dec25-2B': `
    <p><strong>Implementation.</strong> Gather everyday facts and defaults from sources such as ConceptNet or curated examples. Encode concepts and relations with a knowledge graph, rules, or predicates. Retrieve the knowledge relevant to the current context and combine it with observations to draw a plausible inference. Use feedback to correct rules and handle exceptions.</p>
    <p><strong>Example.</strong> A robot uses “wet floors can be slippery” along with a sensor reading to slow down. The rule is a defeasible default, so the robot can revise its decision when new evidence arrives.</p>
    <p><strong>Limitations.</strong> Everyday knowledge is incomplete, context- and culture-dependent, and can contain bias or contradictions. The system can apply a sensible default in the wrong setting, and collecting, maintaining and reasoning over broad knowledge is expensive.</p>`,
  'dec25-2C': `
    <ol>
      <li><strong>Non-monotonic.</strong> The new drone information retracts or changes the earlier delivery-time conclusion.</li>
      <li><strong>Deductive.</strong> The general dietary rule and the particular user's status entail the action.</li>
      <li><strong>Case-based.</strong> The system retrieves a similar complaint and reuses the previous case to predict the outcome.</li>
      <li><strong>Abductive.</strong> It selects the most plausible explanation for the observed drop in ratings.</li>
      <li><strong>Inductive.</strong> It generalizes from historical rainy-evening observations and applies the pattern to today.</li>
    </ol>`,
  'dec25-3A': `
    <p><strong>Valid coloring.</strong> WA red, NT green, Q red, NSW green, V red, SA blue, T red.</p>
    <p>Use the printed variable order and try red, green, then blue. Assign WA red. NT rejects red and accepts green. Q accepts red. NSW rejects red and accepts green. V accepts red. SA rejects red against WA, Q or V and rejects green against NT or NSW, so it takes blue. T is isolated and accepts red.</p>
    <p>Chronological backtracking checks constraints against already assigned neighbors. If a variable exhausts its colors, undo the preceding assignment and try its next color. This ordering reaches a solution after rejecting several individual trials without exhausting a variable. Tasmania can take any color, and the printed graph includes NT.</p>`,
  'dec25-3B': `
    <p><strong>How they complement one another.</strong> Big Data analytics ingests and analyzes high-volume, fast-moving, varied data to detect patterns. Cognitive computing combines those patterns with context and domain knowledge, generates hypotheses, scores competing explanations, and learns from feedback.</p>
    <p><strong>Example.</strong> In card fraud detection, a streaming pipeline supplies transaction history and current anomalies. The cognitive layer considers customer behavior and travel context and ranks possible explanations before an alert or human review.</p>
    <p><strong>Technologies.</strong> Kafka-style streaming for ingestion, distributed storage such as cloud object stores or HDFS, Spark for distributed processing, SQL and NoSQL stores for queries and flexible schemas, and machine learning and NLP for prediction and unstructured data.</p>
    <p><strong>Future scope.</strong> More real-time and edge decisions, richer multimodal analysis, and greater use of interpretable models, data governance, privacy protections and continuous monitoring.</p>`,
  'dec25-4A': `
    <p><strong>Final domains.</strong> D(A) = {1, 2, 3}, D(B) = {2, 3}, D(C) = {1, 2}, D(D) = {2, 3}.</p>
    <p>Enqueue both directions of A ≠ B, C &lt; B, and C &lt; D. Revising C against B removes 3. Revising B against C removes 1. Revising C against D removes nothing further, and revising D against C removes 1. Recheck the arcs affected by these deletions. A still has an unequal value in B for every candidate: 1 can use either B value, 2 can use 3, and 3 can use 2. The remaining inequalities also have support in both directions.</p>
    <p>The trace shows every dequeue, including arcs that leave their domains unchanged.</p>`,
  'dec25-4B': `
    <ol>
      <li><strong>Learn from evidence.</strong> Combine transactions, customer histories, device signals and confirmed fraud labels. Update the model as fraud patterns drift.</li>
      <li><strong>Model context.</strong> Compare a transaction with the customer's usual places, devices and amounts. Consider recent transactions together rather than treating every signal in isolation.</li>
      <li><strong>Generate and score hypotheses.</strong> Evaluate explanations such as fraud, travel and routine activity. Return calibrated confidence and the evidence behind the score.</li>
      <li><strong>Act in real time.</strong> Route cases by risk and urgency, using step-up verification or human review for uncertain cases and collecting analyst feedback.</li>
      <li><strong>Monitor and govern.</strong> Track false alerts, missed fraud, latency and drift. Protect sensitive data and keep an audit trail of decisions.</li>
    </ol>`,
  'dec25-5A': `
    <p>Each document has 5 tokens. Use case-sensitive tokens as printed, normalized TF = count / 5, and IDF = ln(2 / df). The terms <em>learning</em> and <em>improves</em> occur in both documents, so their IDF and both weights are zero.</p>
    <p><strong>Document 1.</strong> Machine, decision and making each score ln(2) / 5 ≈ <strong>0.1386</strong> and tie for first. Deep, machine and intelligence are absent and score zero.</p>
    <p><strong>Document 2.</strong> Deep, machine and intelligence each score <strong>0.1386</strong> and tie for first. Machine, decision and making score zero. The prompt's as-written convention keeps <em>Machine</em> separate from <em>machine</em>.</p>
    <p>With log base 10, the nonzero weight is 0.0602 and the ranking stays the same.</p>`,
  'dec25-5B': `
    <p>Let μ denote the population mean battery life after the manufacturing change. <strong>H₀: μ = 10 hours. H₁: μ ≠ 10 hours.</strong></p>
    <p>Use a <strong>two-tailed test</strong> because “changed” includes both an increase and a decrease. At significance level α, each tail receives α/2. For an appropriate one-sample mean test, compare the absolute test statistic with the two-sided critical value or compare its two-sided p-value with α. The question supplies no sample for performing the test.</p>`,
  'dec25-6A': `
    <p><strong>Artificial intelligence</strong> is the broader field of systems that perform tasks such as perception, learning, planning or decision-making. A warehouse robot that plans and drives a route is one example.</p>
    <p><strong>Cognitive computing</strong> applies AI techniques with emphasis on human-like reasoning, contextual evidence, interaction and decision support. For example, a Watson-style assistant can rank explanations and present evidence for a professional to review.</p>
    <p><strong>Benefits.</strong> It can synthesize large structured and unstructured datasets, provide evidence-backed recommendations, and improve with feedback. <strong>Drawbacks.</strong> Data and domain knowledge can be costly to curate, biased or incomplete inputs can produce unreliable conclusions, and decisions require monitoring and oversight.</p>`,
  'dec25-6B': `
    <ol>
      <li><strong>Phonology</strong> analyzes the sound patterns in spoken “The dog chased the ball,” including phonemes and word stress.</li>
      <li><strong>Morphology</strong> analyzes <em>chased</em> as the stem <em>chase</em> and the regular past-tense ending <em>-ed</em>, written with a final <em>-d</em> after the existing e.</li>
      <li><strong>Lexical analysis</strong> splits the input into tokens and identifies word-level information, such as <em>dog</em> as a noun and <em>chased</em> as a verb.</li>
      <li><strong>Syntactic analysis</strong> finds grammatical structure. The dog is the subject, chased is the verb and the ball is the object.</li>
      <li><strong>Semantic analysis</strong> interprets “The child closed the door,” connecting the child to the action and the door to what was closed.</li>
    </ol>`,
  'dec25-7A': `
    <ol>
      <li><strong>Continuous student scores.</strong> Use a linear output activation, f(z) = z, so the network can predict a numerical value without compressing the range. For a score explicitly bounded between 0 and 100, a scaled sigmoid is another defensible design.</li>
      <li><strong>Positive or negative review.</strong> Use one sigmoid output, σ(z) = 1/(1 + e<sup>−z</sup>), to produce a value between 0 and 1 representing the positive class. Combine it with binary cross-entropy during training and a decision threshold at inference.</li>
      <li><strong>Neurons stop activating in a deep network.</strong> Use Leaky ReLU in hidden layers, f(z) = z for z ≥ 0 and f(z) = αz for z &lt; 0 with a small positive α. The negative side retains a gradient and helps prevent the dying-ReLU problem.</li>
    </ol>`,
  'dec25-7B': `
    <p>A <strong>taxonomy</strong> gives a hierarchy, like the library shelf path Science → Computer Science → AI. It supports consistent grouping and browsing from general to specific subjects.</p>
    <p>An <strong>ontology</strong> defines entities, properties, and relationships. It can say that a <em>Book</em> is <em>written by</em> an <em>Author</em>, <em>covers</em> a <em>Subject</em>, and has an <em>Edition</em>. A cognitive system can combine these links to answer “Which authors have written books about AI?” or integrate two catalogs even when they store these facts separately.</p>`
});

Object.assign(solutions, {
  'ucs712-1A': `
    <p>A CSP specifies variables, a domain of possible values for each, and constraints on allowed combinations. A solution assigns a value to every variable and satisfies all constraints.</p>
    <p><strong>Examples.</strong> In exam timetabling, assign each exam a room and time. Exams with common students cannot overlap and a room must fit its class. In map coloring, assign each region a color under an inequality constraint for every neighboring pair.</p>
    <p><strong>Challenges.</strong> Search can grow exponentially as the number of variables or domain sizes grows. Propagation can remove unsupported values yet leave a globally impossible problem, such as an odd cycle with only two colors. Real schedules may also have conflicting or changing requirements. Soft constraints, heuristics and incremental updates help represent those cases.</p>`,
  'ucs712-1B': `
    <p>Image analytics extracts structured information from visual data via classification, detection, segmentation or OCR. It can inspect large image streams consistently and help a team prioritize cases.</p>
    <ul><li><strong>Manufacturing:</strong> Flag defects on a line, reduce manual inspection and trace quality trends.</li><li><strong>Healthcare:</strong> Highlight suspicious areas on scans for specialist review and help triage work.</li><li><strong>Retail and logistics:</strong> Recognize empty shelves, read labels or identify damaged packages.</li><li><strong>Agriculture:</strong> Use drone imagery to map plant stress and target field inspections.</li></ul>
    <p>These uses can increase throughput and reduce rework. Systems need representative data and validation under changes such as lighting, camera angle and operating conditions.</p>`,
  'ucs712-2A': `
    <ol><li>Capture and link call audio, metadata and outcomes. Apply consent, access controls, retention and redaction of sensitive information.</li><li>Clean noise, separate speakers and transcribe the call with models suited to the supported accents and languages. Track confidence and audit low-confidence samples.</li><li>Extract sentiment by turn, detect recurring issue categories, and measure agent actions such as interruptions, adherence to policy and resolution.</li><li>Validate labels with human reviewers. Build dashboards for issue trends and coaching, and route urgent calls or recurring failures to the right team.</li></ol>
    <p>Earlier escalation and fixes to recurring problems can reduce repeat calls and improve resolution. Summaries and targeted coaching can save quality-review time. Track measures such as first-contact resolution, customer satisfaction and average handle time.</p>`,
  'ucs712-2B': `
    <p>Big Data analytics collects, stores and analyzes high-volume and varied data to find patterns. Cognitive computing uses these patterns as evidence, adds domain context, weighs competing hypotheses and incorporates feedback. For example, behavior patterns from transaction data can become evidence in a cognitive fraud decision.</p>
    <p><strong>Technologies.</strong> Distributed storage such as HDFS or cloud object storage, stream ingestion such as Kafka, distributed processing such as Spark, scalable databases, and ML and NLP for modeling structured and unstructured data.</p>
    <p><strong>Future scope.</strong> More decisions in real time and at the edge, broader multimodal analytics, and stronger explainability, privacy and data governance as systems are used in higher-stakes decisions.</p>`,
  'ucs712-3A': `
    <p><strong>Prepare the reviews.</strong> Deduplicate and redact personal details. Detect language and normalize Unicode, punctuation, spelling variants and product names. Keep negation and meaningful emoji. Use language-specific tokenization and lemmatization, or multilingual embeddings. If translating to a shared language, keep the original and validate sentiment and idioms on samples. Align dates, product IDs, categories and rating scales.</p>
    <p><strong>Analyze and present.</strong> Extract aspect-level sentiment, complaints, features and suggestions. Show sentiment over time and by product, market and feature. Rank complaints by frequency and severity, and include representative anonymous quotes and sample counts. A dashboard with drill-down lets teams distinguish widespread issues from small samples and prioritize fixes.</p>`,
  'ucs712-3B': `
    <p><strong>Prediction: species H.</strong> Both classes occur four times, so P(M) = P(H) = 1/2. Using conditional independence, multiply the prior by the four likelihoods for Green, 2 legs, Tall and No.</p>
    <table class="solution-table"><caption>Likelihoods from the eight training rows</caption><thead><tr><th scope="col">Class</th><th scope="col">Green</th><th scope="col">2 legs</th><th scope="col">Tall</th><th scope="col">No smell</th></tr></thead><tbody><tr><th scope="row">M</th><td>2/4</td><td>1/4</td><td>1/4</td><td>1/4</td></tr><tr><th scope="row">H</th><td>1/4</td><td>4/4</td><td>2/4</td><td>3/4</td></tr></tbody></table>
    <p>Unnormalized scores are <strong>1/256 for M</strong> and <strong>12/256 for H</strong>. Normalizing gives P(H | features) = 12/13 ≈ 92.31%. All relevant conditional counts are positive, so this calculation uses unsmoothed estimates.</p>`,
  'ucs712-4A': `
    <p>Label the six points P1–P6 in the order shown. Start with C1 = (185, 72) and C2 = (170, 56). For each point, use Euclidean distance d = √((x − cₓ)² + (y − cᵧ)²) and assign the point to its nearer centroid.</p>
    <p><strong>Iteration 1.</strong> Cluster 1 is {P1, P4, P5, P6}, and cluster 2 is {P2, P3}. Averaging within each yields C1 = (183.5, 72.25) and C2 = (169, 58).</p>
    <p><strong>Iteration 2.</strong> Using the updated centroids, the assignments remain {P1, P4, P5, P6} and {P2, P3}. The centroids stay at <strong>(183.5, 72.25)</strong> and <strong>(169, 58)</strong>. The simulation shows the distance comparison for each point in both iterations.</p>`,
  'ucs712-4B': `
    <p>A confusion matrix compares actual and predicted outcomes. For example, a spam classifier could yield:</p>
    <table class="solution-table"><caption>Example binary confusion matrix</caption><thead><tr><th scope="col">Actual class</th><th scope="col">Predicted spam</th><th scope="col">Predicted legitimate</th></tr></thead><tbody><tr><th scope="row">Spam</th><td>TP = 40</td><td>FN = 5</td></tr><tr><th scope="row">Legitimate</th><td>FP = 10</td><td>TN = 45</td></tr></tbody></table>
    <p>Accuracy = 85/100, precision = 40/50, and recall = 40/45.</p>
    <p>Deep learning is a subset of machine learning using multilayer neural networks. Traditional models such as logistic regression often use manually chosen features and can work well with smaller tabular datasets. Deep networks can learn layered features from raw images, speech and text and often need more data and computation.</p>`,
  'ucs712-5A': `
    <p>An ontology explicitly defines a domain's concepts, properties and relations, and may include axioms. A reasoner can infer additional facts, for example that every person treated for pneumonia is also treated for a respiratory condition when pneumonia is defined as a kind of respiratory condition.</p>
    <p><strong>Semantic interoperability.</strong> Systems can map different local labels to the same shared concepts and distinguish ambiguous terms. Hospitals can map “heart attack” and “myocardial infarction” together, making cross-system queries meaningful.</p>
    <p><strong>Challenges.</strong> Agreeing on definitions and scope requires domain experts. Local codes need mappings and maintenance as practices change. Context, ambiguous terms and exceptions are hard to model. Rich inference can be expensive at scale, and poor source data can still propagate mistakes.</p>`,
  'ucs712-5B': `
    <h5>Reinforcement learning for chess</h5><p>Represent the board and player to move as state, and legal moves as actions. Play games against itself or opponents, with terminal rewards such as +1 for a win, 0 for a draw and −1 for a loss. Use game outcomes to update a policy or value estimate, balancing exploration with strong moves. Evaluate on held-out opponents and positions.</p>
    <h5>Email spam filter</h5><p>Collect labeled spam and legitimate emails, deduplicate, and make train and test splits. Normalize text and extract features such as TF-IDF, sender and link signals. Train a classifier such as Naïve Bayes or logistic regression. Tune the decision threshold using precision and recall, with particular attention to legitimate mail mislabeled as spam. Deploy with review and user correction, and retrain as spam patterns change.</p>`,
  'ucs712-6A': `
    <p>A <strong>one-tailed</strong> test uses a directional alternative. To test whether a process improves mean battery life above 10 hours, use H₁: μ &gt; 10 and H₀: μ ≤ 10, calibrating the test at the boundary μ = 10. Place all of α in the upper tail. A <strong>two-tailed</strong> test asks about either direction, such as H₁: μ ≠ 10 against H₀: μ = 10. Place α/2 in each tail.</p>
    <p><strong>Watson question analysis</strong> parses the input to identify its focus, entities, constraints and likely answer type. <strong>Classification</strong> assigns a question type, such as person, place, time or broader intent, to guide candidate generation and evidence search. “Who wrote Hamlet?” signals a person as the expected answer.</p>`,
  'ucs712-6B': `
    <p><strong>Meta-reasoning</strong> monitors and controls a system's own reasoning. A system might notice that two diagnoses are similarly scored, judge its confidence too low, and request another test or switch methods.</p>
    <p><strong>Predictive analytics</strong> uses historical and current data to estimate a future outcome or an unknown value. A retailer can train a regression model on past sales, season, promotions and holidays and use it to forecast next week's demand. Compare forecasts with later outcomes and update the model when its errors grow.</p>`
});

Object.assign(solutions, {
  'summer-1A': `
    <ol><li><strong>Deductive.</strong> The general rule about all metals entails the result for iron.</li><li><strong>Abductive.</strong> Rain is proposed as a likely explanation for wet grass.</li><li><strong>Inductive.</strong> The system generalizes from observed crows to all crows.</li><li><strong>Non-monotonic.</strong> New evidence that Tweety is a penguin causes the earlier conclusion to be withdrawn.</li></ol>`,
  'summer-1B': `
    <p><strong>Monotonic reasoning.</strong> Adding premises preserves earlier entailments. From “all metals expand when heated” and “iron is a metal,” adding information about copper leaves the conclusion about iron in place.</p>
    <p><strong>Non-monotonic reasoning.</strong> Adding evidence can retract a default conclusion. From “birds usually fly” one may infer Tweety flies, then retract that inference on learning Tweety is a penguin.</p>
    <p>Real-time systems often act on incomplete observations and must revise decisions when conditions change. A monotonic model can still handle stable rules, but its inference relation cannot retract a previously entailed conclusion simply by adding information.</p>`,
  'summer-2A': `
    <p><strong>AI</strong> is the broader field of methods for tasks such as learning, perception and planning. An autonomous warehouse robot is an example. <strong>Cognitive computing</strong> emphasizes context, learning, reasoning with evidence, and supporting human judgment. A Watson-style assistant that ranks options and shows supporting evidence is an example.</p>
    <p><strong>Two benefits:</strong> (1) combines large, varied sources of evidence, (2) gives context-sensitive recommendations for people to evaluate. <strong>Two drawbacks:</strong> (1) knowledge and data can be expensive to curate and maintain, (2) errors or biases in the data can make recommendations unreliable.</p>`,
  'summer-2B': `
    <ol><li><strong>Question parsing.</strong> Identify the focus, key entities, restrictions and expected answer type. In “Who wrote Hamlet?” the expected type is person.</li><li><strong>Hypothesis generation.</strong> Search sources and retrieve plausible candidate answers, using the question and its expected answer type.</li><li><strong>Evidence scoring.</strong> Retrieve supporting passages and score each candidate on signals such as type match, relation match and source or passage quality.</li><li><strong>Confidence-based ranking.</strong> Combine the scores into an estimate of confidence, rank candidates, and return the strongest answer if confidence is adequate.</li></ol>`,
  'summer-3A': `
    <p><strong>Word tokens (8):</strong> The | women | were | singing | loudly | in | the | theatre. This convention excludes punctuation. A tokenizer that emits the final period as a token produces 9 tokens.</p>
    <p><strong>Stems and lemmas.</strong> Using Porter stemming, <em>playing → play</em> and <em>children → children</em>. The verb lemma of <em>playing</em> is <em>play</em>, and the noun lemma of <em>children</em> is <em>child</em>.</p>
    <p><strong>Stop words.</strong> With a typical case-insensitive English list, the stop-word occurrences are <em>The, were, in, the</em>. The distinct normalized forms are <em>the, were, in</em>.</p>`,
  'summer-3B': `
    <p><strong>Stemming</strong> trims word forms according to rules, for example <em>studies → studi</em> with Porter stemming. A limitation is that the resulting string need not be a dictionary word. <strong>Lemmatization</strong> uses vocabulary and morphology to return a dictionary form, for example <em>studies → study</em> as a verb or irregular <em>children → child</em> as a noun.</p>
    <p><strong>Lecture order:</strong> (1) phonology, (2) morphology, (3) lexical analysis, (4) syntactic analysis, (5) semantic analysis, (6) discourse integration, (7) pragmatic analysis.</p>`,
  'summer-4A': `
    <p><strong>One valid solution is (X, Y, Z) = (1, 2, 3).</strong> Use X → Y → Z and try values in ascending order.</p>
    <ol><li>Assign X = 1. Try Y = 1 and reject it for X = Y. Accept Y = 2.</li><li>Try Z = 1. It fails X &lt; Z. Try Z = 2. It fails Y ≠ Z. Try Z = 3. It satisfies both.</li></ol>
    <p>The ascending path has rejected trials and reaches a solution before any variable exhausts its domain. To see an exhausted branch, try X = 3 first: no Z can satisfy X &lt; Z, so after exhausting Y and Z the search must return to X. The descending-order trace shows this backtracking.</p>`,
  'summer-4B': `
    <p>A CSP is (V, D, C): variables V, their domains D, and constraints C. A solution chooses one value per variable and satisfies every constraint.</p>
    <ul><li><strong>Unary:</strong> X ≠ 3 restricts X alone.</li><li><strong>Binary:</strong> X &lt; Y relates two variables.</li><li><strong>Higher-order or ternary:</strong> X + Y = Z relates three variables.</li><li><strong>Global:</strong> AllDifferent(X₁, …, X₉) requires pairwise different values across an entire group, such as a Sudoku row.</li></ul>`,
  'summer-5': `
    <p>Let h be the hours studied and z = −64 + 2h. Logistic regression maps z to p = 1/(1 + e<sup>−z</sup>).</p>
    <ol><li><strong>At 33 hours:</strong> z = 2, so p = 1/(1 + e<sup>−2</sup>) ≈ <strong>0.8808</strong> (88.08%). With a 0.50 decision threshold the model predicts pass, matching the observed result of 1.</li><li><strong>For at least 95%:</strong> set z ≥ ln(0.95 / 0.05) = ln 19 ≈ 2.9444. Then h ≥ (64 + ln 19) / 2 ≈ <strong>33.4722 hours</strong>, or <strong>34 hours</strong> if study time is expressed in whole hours. At 34 hours p ≈ 0.9820.</li></ol>`,
  'summer-6A': `
    <p>Both documents have 5 tokens. An occurring word has TF = 1/5 and an absent word has TF = 0. Use the specified IDF = log₁₀(2 / df).</p>
    <table class="solution-table"><caption>TF-IDF for every term, grouped by equal values</caption><thead><tr><th scope="col">Terms</th><th scope="col">df</th><th scope="col">Doc 1</th><th scope="col">Doc 2</th></tr></thead><tbody>
      <tr><th scope="row">cognitive, systems</th><td>2</td><td>0</td><td>0</td></tr>
      <tr><th scope="row">learn, from, data</th><td>1</td><td>0.060206</td><td>0</td></tr>
      <tr><th scope="row">mimic, human, reasoning</th><td>1</td><td>0</td><td>0.060206</td></tr>
    </tbody></table>
    <p>The nonzero weight is (1/5) log₁₀ 2 ≈ 0.060206.</p>`,
  'summer-6B': `
    <p><strong>Document 1:</strong> learn, from and data tie for highest weight. <strong>Document 2:</strong> mimic, human and reasoning tie. Stop words were kept as the question instructed, so <em>from</em> remains in the first group.</p>
    <p>Zipf's law describes the tendency for word frequencies to decrease approximately as the inverse of frequency rank. A few common terms often appear across many documents and carry less information for distinguishing them. Here <em>cognitive</em> and <em>systems</em> appear in both documents, so df = N = 2 and log₁₀(N / df) = 0. Their TF-IDF is exactly zero under the printed formula.</p>`
});

Object.assign(solutions, {
  'aux-1': `
    <p>Sky has three values. AirTemp, Humidity, Wind, Water and Forecast each have two. EnjoySport is the target label.</p>
    <h5>Hypothesis-space size</h5>
    <p><strong>Semantic count: 973.</strong> There are 4 × 3⁵ = 972 tuples containing only concrete values and ?. All tuples with at least one ∅ accept no instance, so they contribute one additional meaning.</p>
    <p><strong>Syntactic count: 5,120.</strong> Each position can be a concrete value, ? or ∅. There are therefore 5 × 4⁵ written tuples. The syntactic count is larger because it counts every spelling of the all-negative hypothesis separately.</p>
    <h5>FIND-S trace</h5>
    <table class="solution-table"><caption>Hypotheses in the attribute order printed in the paper</caption>
      <thead><tr><th scope="col">Row</th><th scope="col">Hypothesis after the row</th></tr></thead>
      <tbody><tr><th scope="row">Start</th><td>(∅, ∅, ∅, ∅, ∅, ∅)</td></tr>
      <tr><th scope="row">1 · Yes</th><td>(Sunny, Warm, Normal, Strong, Warm, Same)</td></tr>
      <tr><th scope="row">2 · Yes</th><td>(Sunny, Warm, ?, ?, Warm, Same)</td></tr>
      <tr><th scope="row">3 · No</th><td>(Sunny, Warm, ?, ?, Warm, Same)</td></tr>
      <tr><th scope="row">4 · Yes</th><td>(?, Warm, ?, ?, ?, ?)</td></tr></tbody></table>
    <p><strong>Final hypothesis:</strong> (?, Warm, ?, ?, ?, ?). The negative third row is skipped, and only AirTemp remains fixed after all positive examples.</p>`,
  'aux-2A': `
    <p><strong>One solution:</strong> France violet, Spain blue, Switzerland blue, Italy rose.</p>
    <ol><li>Assign France blue. Spain cannot be blue, so try jade first. Switzerland cannot be blue either, so it must be rose.</li>
    <li>Italy can be blue or rose. Blue conflicts with France and rose conflicts with Switzerland. Backtrack. Switzerland has exhausted its colors. Trying the other admissible colors for Spain cannot resolve the France–Switzerland–Italy triangle, so eventually backtrack to France.</li>
    <li>Assign France violet. Spain can be blue and Switzerland can be blue because they do not share an edge. Italy rejects blue against Switzerland and takes rose.</li></ol>
    <p>The simulation tries each color in the order printed for its variable and records all rejections and returns.</p>`,
  'aux-2B': `
    <p><strong>Final domains:</strong> D(x₁) = {1}, D(x₂) = {2}, D(x₃) = {3}.</p>
    <ol><li>Revise x₁ against x₂ for x₁ &lt; x₂. Only 1 has support, from x₂ = 2. Delete 2 and 3.</li>
    <li>Revise x₂ against x₁. Only 2 is larger than the remaining x₁ value, so delete 1.</li>
    <li>Revise the two inequality arcs between x₂ and x₃. The value x₂ = 2 still has support at x₃ = 3. For x₃, remove 2 because x₂ only has 2. Recheck any affected arcs until the queue is empty.</li></ol>`,
  'aux-3A': `
    <p>Keep the case as printed and treat <em>don’t</em> as one token. The vocabulary in first-appearance order is <strong>I, think, therefore, am, Can, you, don’t, know, who</strong>.</p>
    <table class="solution-table"><caption>Bag-of-Words term counts in vocabulary order</caption>
      <thead><tr><th scope="col">Document</th><th scope="col">Count vector</th></tr></thead>
      <tbody><tr><th scope="row">D1</th><td>(2, 1, 1, 1, 0, 0, 0, 0, 0)</td></tr>
      <tr><th scope="row">D2</th><td>(0, 1, 0, 0, 1, 1, 0, 0, 0)</td></tr>
      <tr><th scope="row">D3</th><td>(3, 1, 1, 1, 0, 0, 2, 1, 1)</td></tr></tbody></table>
    <p><strong>Drawbacks.</strong> BoW discards word order and grammar, so it can miss relationships and the effect of negation. Different forms or synonyms occupy separate columns. A large vocabulary gives sparse vectors, and high-frequency words can dominate raw counts.</p>
    <p><strong>IDF = ln(3 / df).</strong> The term <em>think</em> appears in three documents and has IDF 0. <em>I, therefore, am</em> appear in two and have IDF ln(3/2) ≈ 0.4055. <em>Can, you, don’t, know, who</em> appear in one and have IDF ln 3 ≈ 1.0986. Repeated occurrences within a document affect BoW counts, but each document contributes at most one to df.</p>`,
  'aux-3B': `
    <p>The means are x̄ = 4.25 and ȳ = 17.5. The centered cross-product sum is 64.5 and the squared X deviation sum is 14.75. The least-squares slope is 64.5/14.75 = 258/59 and the intercept is −64/59.</p>
    <p><strong>Fitted line:</strong> ŷ = (258x − 64)/59 ≈ 4.3729x − 1.0847.</p>
    <table class="solution-table"><caption>Predictions and residuals e = y − ŷ</caption>
      <thead><tr><th scope="col">x</th><th scope="col">y</th><th scope="col">ŷ</th><th scope="col">e</th></tr></thead>
      <tbody><tr><th scope="row">2</th><td>8</td><td>7.6610</td><td>0.3390</td></tr>
      <tr><th scope="row">3</th><td>12</td><td>12.0339</td><td>−0.0339</td></tr>
      <tr><th scope="row">5</th><td>20</td><td>20.7797</td><td>−0.7797</td></tr>
      <tr><th scope="row">7</th><td>30</td><td>29.5254</td><td>0.4746</td></tr></tbody></table>
    <p><strong>Prediction MSE</strong> = Σe²/4 = 14/59 ≈ <strong>0.2373</strong> squared score units. The residual variance estimate uses n − 2 degrees of freedom and is 28/59 ≈ 0.4746.</p>`,
  'aux-4A': `
    <p>Test H₀: μ = 20 months against H₁: μ ≠ 20 months with a two-tailed one-sample t-test. The population standard deviation is unknown, n = 7, and df = 6. The small-sample test assumes an approximately normal population.</p>
    <p>The sample mean is 133/7 = 19. The sum of squared deviations from 19 is 82, so s = √(82/6) ≈ 3.6968 and the standard error is s/√7 ≈ 1.3973. This gives <strong>t = (19 − 20)/1.3973 ≈ −0.7157</strong>.</p>
    <p>Since |t| = 0.7157 is less than 3.707, <strong>fail to reject H₀ at the 1% level</strong>. The sample does not give enough evidence to contradict the manufacturer's claim.</p>`,
  'aux-4B.1': `
    <p>A <strong>more general hypothesis</strong> covers every instance covered by a more specific hypothesis and may cover additional instances. A <strong>more specific hypothesis</strong> restricts more attributes or matches a smaller subset. For example, (Sunny, ?) is more general than (Sunny, Warm), because it accepts every temperature on sunny days. The all-? tuple accepts every instance, and a tuple with ∅ accepts none.</p>`,
  'aux-4B.2': `
    <p><strong>Case-based reasoning</strong> retrieves a similar stored case, reuses or adapts its solution, revises it after testing and can retain the new case. A help desk might reuse the fix for a similar device issue.</p>
    <p><strong>Analogical reasoning</strong> transfers a relationship or structure from a familiar situation to a new one. For example, a traffic bottleneck can help explain limits on flow through a computer network. Both reuse prior knowledge, but analogy can work across different domains through a structural mapping.</p>`,
  'aux-4B.3': solutions['dec25-2A'],
  'aux-4B.4': `
    <p><strong>Artificial intelligence</strong> is the broader field of building systems that perceive, learn, plan or decide, such as a robot that autonomously plans a route. <strong>Cognitive computing</strong> emphasizes contextual interpretation, learning from evidence, and reasoning that can support human judgment. A Watson-style assistant can rank options and present the evidence behind its recommendations. Cognitive systems use AI methods and often emphasize collaboration or decision support.</p>`,
  'aux-5A': solutions['summer-5'],
  'aux-5B': `
    <ol><li><strong>Phonetics and phonology.</strong> Phonetics analyzes the speech sounds in “The dog barked loudly,” including their acoustic characteristics. Phonology identifies language-specific sound categories and patterns such as phonemes and stress.</li>
      <li><strong>Morphology.</strong> Break <em>unhappiness</em> into prefix <em>un-</em>, base <em>happy</em> and nominal suffix <em>-ness</em>. The written y changes to i before the suffix.</li>
      <li><strong>Lexical semantics.</strong> Identify the possible senses of <em>barked</em> and choose the dog's sharp vocalization in context. The word can also describe a person speaking sharply.</li>
      <li><strong>Syntax.</strong> “The cat” is the subject noun phrase, “chased” is the verb, and “the mouse” is the direct object noun phrase.</li>
      <li><strong>Semantic analysis.</strong> In “Mary gave John a book,” Mary is the giver or agent, a book is the transferred theme, and John is the recipient.</li></ol>`,
  'aux-6.1': `
    <p>A <strong>corpus</strong> is a collection of material, such as articles or transcripts, used for analysis or evidence. A <strong>taxonomy</strong> organizes concepts by hierarchy, for example Science → Computer Science → AI. An <strong>ontology</strong> defines domain concepts, attributes and relations, such as <em>Book writtenBy Author</em>. Together these resources supply evidence, organize it and help a system retrieve or infer related facts.</p>`,
  'aux-6.2': `
    <p><strong>Text analytics</strong> extracts structured insights from unstructured text. A typical workflow collects and cleans documents, tokenizes and normalizes them, represents the text with TF-IDF or embeddings, and then applies a method such as classification, entity recognition, sentiment scoring or topic discovery. A company can analyze reviews to track recurring complaints and sentiment by product.</p>`,
  'aux-6.3': `
    <p><strong>Image analytics</strong> converts visual inputs into usable information through tasks such as classification, object detection, segmentation or OCR. A workflow preprocesses the image, uses features or a trained vision model, and returns labels, locations or text. For example, an inspection camera can flag damaged components for a human to check.</p>`,
  'aux-6.4': `
    <p><strong>Common-sense reasoning</strong> uses everyday knowledge, context and defaults to make plausible inferences from incomplete information. A robot may infer that a wet floor is slippery and slow down. The default can be revised if it learns that the surface has high-grip treatment. Building broad, context-sensitive knowledge and handling exceptions are central challenges.</p>`
});
