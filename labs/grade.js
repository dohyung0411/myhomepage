const gradeForm = document.getElementById('grade-form');
const gradeResult = document.getElementById('grade-result');
const gradeGuide = gradeResult.textContent;

gradeForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const scores = new FormData(gradeForm).getAll('score').map(Number);
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  const thresholds = [[90, 'A'], [80, 'B'], [70, 'C'], [60, 'D'], [0, 'F']];
  const [, grade] = thresholds.find(([minimum]) => average >= minimum);
  gradeResult.textContent = `평균 ${average.toFixed(2)}점 · 등급 ${grade}`;
});

gradeForm.addEventListener('reset', () => {
  gradeResult.textContent = gradeGuide;
});
