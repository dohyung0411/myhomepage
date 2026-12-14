const timesForm = document.getElementById('times-form');
const timesTable = document.getElementById('times-table');

timesForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const number = Number(document.getElementById('times-number').value);
  const body = timesTable.tBodies[0];
  body.replaceChildren();

  for (let i = 1; i <= 9; i++) {
    const row = body.insertRow();
    row.insertCell().textContent = `${number} × ${i}`;
    row.insertCell().textContent = number * i;
  }

  timesTable.hidden = false;
  document.getElementById('times-status').textContent = `${number}단의 계산 결과입니다.`;
});
