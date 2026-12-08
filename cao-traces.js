for (const question of questions) {
  if (!question.runs.length) continue;
  traceFactories[question.id] = () => question.runs.map(([name,frames]) => ({
    name,
    steps:frames.map(([title,description],index) => step(title,description,
      ['Step','Working'],frames.slice(0,index+1)))
  }));
}
