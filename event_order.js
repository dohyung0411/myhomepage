const orderForm = document.getElementById('order-form');
const choices = [...document.getElementsByClassName('menu-check')];
const quantities = [...document.getElementsByClassName('menu-qty')];
const address = document.getElementById('address');
const totalField = document.getElementById('total');
const receipt = document.getElementById('receipt');
const won = new Intl.NumberFormat('ko-KR');

function calculateOrder() {
  let total = 0;
  const items = [];
  const invalid = [];

  choices.forEach((choice, i) => {
    if (!choice.checked) return;
    const quantity = quantities[i].valueAsNumber;
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 99) {
      invalid.push(quantities[i]);
      return;
    }
    const subtotal = Number(choice.value) * quantity;
    total += subtotal;
    items.push(`${choice.dataset.menu} × ${quantity} · ${won.format(subtotal)}원`);
  });

  return {total, items, invalid};
}

function recalc() {
  totalField.value = calculateOrder().total;
  receipt.hidden = true;
}

orderForm.onchange = recalc;
orderForm.oninput = recalc;

function checkAddress() {
  if (address.value.trim()) return true;
  window.alert('배달 주소를 입력해 주세요.');
  address.focus();
  return false;
}

address.onblur = (event) => {
  // 주문 버튼은 submit 단계에서, 초기화 버튼은 reset 단계에서 처리합니다.
  if (event.relatedTarget?.form === orderForm && ['submit', 'reset'].includes(event.relatedTarget.type)) return;
  if (event.relatedTarget?.closest('nav, a, #theme-toggle')) return;
  checkAddress();
};

orderForm.onsubmit = (event) => {
  event.preventDefault();
  const {total, items, invalid} = calculateOrder();
  if (invalid.length) {
    window.alert('선택한 메뉴의 수량을 1~99 사이의 정수로 입력해 주세요.');
    invalid[0].focus();
    return;
  }
  if (total === 0) {
    window.alert('메뉴를 선택해 주세요.');
    return;
  }
  if (!checkAddress()) return;

  window.alert(`주문 완료! 총액: ${won.format(total)}원`);
  document.getElementById('receipt-detail').textContent = [
    ...items, `총액 ${won.format(total)}원`
  ].join('\n');
  receipt.hidden = false;
};

orderForm.onreset = () => {
  totalField.value = '0';
  receipt.hidden = true;
};
