// Read the paper-specific steps using the shared Exam Desk walkthrough controls.
for (const question of questions) {
  if (!question.trace?.length) continue;
  traceFactories[question.id] = current => [{
    name: current.subtopic,
    steps: current.trace
  }];
}
