const swatch = document.querySelector('#swatch');
const label = document.querySelector('#label');
const code = document.querySelector('#code');
const message = document.querySelector('#message');
const picker = document.querySelector('#picker');

// どんな色の書き方（#0bd・red・rgb(...) など）でも #rrggbb の形に直す
// canvas（お絵かき用の部品）に色を渡すと、#rrggbb に直して返してくれる性質を使う
const canvas = document.createElement('canvas').getContext('2d');
function toHex(color) {
  canvas.fillStyle = '#000000';
  canvas.fillStyle = color;
  return canvas.fillStyle;
}

// 背景が明るい色なら黒い字、暗い色なら白い字にする
function textColorFor(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  if (brightness > 140) {
    return '#000';
  } else {
    return '#fff';
  }
}

// 色を画面に出す（四角の色・四角の中の文字・ピッカー）
function showColor(color) {
  const hex = toHex(color);
  swatch.style.backgroundColor = color;
  label.textContent = color;
  label.style.color = textColorFor(hex);
  if (hex.startsWith('#')) {
    picker.value = hex;
  }
}

// ① コードを打つ → 色が出る
code.addEventListener('input', () => {
  let value = code.value.trim();
  // スマホで # を打つのは面倒なので、0bd や 00bbdd だけでも通す
  if (/^([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value)) {
    value = '#' + value;
  }
  if (CSS.supports('color', value)) {
    showColor(value);
    message.textContent = `${value} はこの色です`;
    message.classList.remove('error');
  } else {
    message.textContent = '色として読めません';
    message.classList.add('error');
  }
});

// ② 色を選ぶ → コードが出る
picker.addEventListener('input', () => {
  code.value = picker.value;
  showColor(picker.value);
  message.textContent = `${picker.value} はこの色です`;
  message.classList.remove('error');
});

// ホーム画面に追加したとき、電波がなくても開けるようにする
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js');
}
