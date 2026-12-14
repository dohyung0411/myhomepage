const target = document.getElementById('target');
const toggleButton = document.getElementById('toggle-target');
const styleStatus = document.getElementById('style-status');

document.getElementById('change-color').onclick = () => {
  target.style.color = 'red';
  styleStatus.textContent = '글자색을 빨강으로 변경했습니다.';
};

document.getElementById('change-size').onclick = () => {
  target.style.fontSize = '32px';
  styleStatus.textContent = '글자 크기를 32px로 변경했습니다.';
};

document.getElementById('change-bg').onclick = () => {
  target.style.backgroundColor = 'yellow';
  // 어두운 모드에서도 노란색 위의 글자가 읽히도록 기본 글자색을 바꿉니다.
  if (!target.style.color) target.style.color = '#101c34';
  styleStatus.textContent = '배경을 노랑으로 변경했습니다.';
};

function showTarget(show) {
  target.style.display = show ? 'block' : 'none';
  toggleButton.textContent = show ? '숨기기' : '보이기';
  toggleButton.setAttribute('aria-expanded', String(show));
}

toggleButton.onclick = () => {
  const show = target.style.display === 'none';
  showTarget(show);
  styleStatus.textContent = show ? '문장을 표시했습니다.' : '문장을 숨겼습니다.';
};

document.getElementById('reset-style').onclick = () => {
  showTarget(true);
  target.removeAttribute('style');
  styleStatus.textContent = '기본 스타일로 돌아왔습니다.';
};
