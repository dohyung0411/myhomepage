const track = document.getElementById('track');
const car = document.getElementById('car');
const coordinates = document.getElementById('car-coordinates');
const step = 10;
const directions = {
  37: [-step, 0],
  38: [0, -step],
  39: [step, 0],
  40: [0, step]
};
const arrowKeys = {ArrowLeft: 37, ArrowUp: 38, ArrowRight: 39, ArrowDown: 40};
let x = 100;
let y = 100;

function drawCar() {
  const maxX = Math.max(0, track.clientWidth - car.offsetWidth);
  const maxY = Math.max(0, track.clientHeight - car.offsetHeight);
  x = Math.min(maxX, Math.max(0, x));
  y = Math.min(maxY, Math.max(0, y));
  car.style.left = `${x}px`;
  car.style.top = `${y}px`;
  coordinates.textContent = `좌표 (${x}, ${y})`;
}

function moveCar(keyCode) {
  const [dx, dy] = directions[keyCode];
  x += dx;
  y += dy;
  drawCar();
}

window.onload = () => {
  drawCar();
  window.onkeydown = (event) => {
    const keyCode = arrowKeys[event.key] || event.keyCode;
    if (!directions[keyCode] || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    moveCar(keyCode);
  };
};

window.addEventListener('resize', drawCar);
document.querySelectorAll('.car-keys button').forEach((button) => {
  button.onclick = () => moveCar(Number(button.dataset.key));
});
document.getElementById('reset-car').onclick = () => {
  x = 100;
  y = 100;
  drawCar();
};
