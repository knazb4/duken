console.log('script.js подключен');

// ===== Данные: 12 товаров витрины — готовы =====
// цена — в тенге
const PRODUCTS = [
  { id: 1, name: 'Тетрадь', category: 'Канцелярия', price: 450 },
  { id: 2, name: 'Сок', category: 'Напитки', price: 690 },
  { id: 3, name: 'Шоколад', category: 'Сладости', price: 820 },
  { id: 4, name: 'Ручка', category: 'Канцелярия', price: 250 },
  { id: 5, name: 'Вода', category: 'Напитки', price: 300 },
  { id: 6, name: 'Печенье', category: 'Сладости', price: 540 },
  { id: 7, name: 'Пенал', category: 'Канцелярия', price: 1900 },
  { id: 8, name: 'Чай', category: 'Напитки', price: 1250 },
  { id: 9, name: 'Зефир', category: 'Сладости', price: 760 },
  { id: 10, name: 'Маркер', category: 'Канцелярия', price: 380 },
  { id: 11, name: 'Кофе', category: 'Напитки', price: 2400 },
  { id: 12, name: 'Халва', category: 'Сладости', price: 990 },
];

// ===== Случайные товары для замеров — готово =====
// одно и то же число seed — одни и те же «случайные» данные
function makeRandom(seed) {
  let x = seed;
  return () => {
    x = (x * 16807) % 2147483647;
    return x / 2147483647;
  };
}

function makeProducts(count, seed) {
  const random = makeRandom(seed);
  const list = [];
  for (let i = 1; i <= count; i++) {
    const price = 1400 + Math.floor(random() * 600);
    const name = `Товар ${i}`;
    list.push({ id: i, name: name, category: 'Разное', price: price });
  }
  return list;
}

// ===== Состояние: порядок на витрине =====
const state = { list: [...PRODUCTS] };

// ===== Элементы =====
const statsEl = document.querySelector('#stats');
const methods = document.querySelector('#methods');
const resultEl = document.querySelector('#result');
const rowsEl = document.querySelector('#rows');
const logBody = document.querySelector('#log');
const toast = document.querySelector('#toast');

// ===== Способы сортировки: заполним по шагам =====
const METHOD_NAMES = {
  bubble: 'Пузырьком',
  selection: 'Выбором',
  insertion: 'Вставками',
  builtin: 'Встроенный sort',
};
const SORTERS = {};

// ===== Шаг 1: обмен двух товаров =====
function swap(list, i, j) {
  const temp = list[i];
  list[i] = list[j];
  list[j] = temp;
}

// ===== Кнопка «Наоборот» =====
const reverseBtn = document.querySelector('#reverse');

reverseBtn.addEventListener('click', () => {
  console.log('нажали «Наоборот»');

  const list = [...state.list];
  let swaps = 0;

  for (let i = 0; i < Math.floor(list.length / 2); i++) {
    swap(list, i, list.length - 1 - i);
    swaps++;
  }

  state.list = list;
  resultEl.textContent = `Наоборот: перестановок ${swaps}`;

  console.log(`Наоборот, перестановок: ${swaps}`);

  render();
});

// ===== Шаг 2: сортировка пузырьком =====
function bubbleSort(input) {
  const list = [...input];

  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < list.length - 1; i++) {
    let swapped = false;

    for (let j = 0; j < list.length - 1 - i; j++) {
      comparisons++;

      if (list[j].price > list[j + 1].price) {
        swap(list, j, j + 1);
        swaps++;
        swapped = true;
      }
    }

    if (!swapped) {
      break;
    }
  }

  return {
    list,
    comparisons,
    swaps
  };
}

SORTERS.bubble = bubbleSort;

// ===== Шаг 4: сортировка выбором =====
function selectionSort(input) {
  const list = [...input];

  let comparisons = 0;
  let swaps = 0;

  for (let i = 0; i < list.length - 1; i++) {
    let min = i;

    for (let j = i + 1; j < list.length; j++) {
      comparisons++;

      if (list[j].price < list[min].price) {
        min = j;
      }
    }

    if (min !== i) {
      swap(list, i, min);
      swaps++;
    }
  }

  return {
    list,
    comparisons,
    swaps
  };
}

SORTERS.selection = selectionSort;

// ===== Шаг 5: сортировка вставками =====
function insertionSort(input) {
  const list = [...input];

  let comparisons = 0;
  let swaps = 0;

  for (let i = 1; i < list.length; i++) {
    let j = i;

    while (j > 0) {
      comparisons++;

      if (list[j - 1].price <= list[j].price) {
        break;
      }

      swap(list, j - 1, j);
      swaps++;
      j--;
    }
  }

  return {
    list,
    comparisons,
    swaps
  };
}

SORTERS.insertion = insertionSort;

// ===== Шаг 6: встроенный sort =====
function builtinSort(input) {
  let comparisons = 0;

  const list = [...input].sort((a, b) => {
    comparisons++;
    return a.price - b.price;
  });

  return {
    list,
    comparisons
  };
}

SORTERS.builtin = builtinSort;

// ===== Шаг 8: 1000 случайных товаров =====

const ORDER = [
  ['bubble', 'Пузырьком', bubbleSort],
  ['selection', 'Выбором', selectionSort],
  ['insertion', 'Вставками', insertionSort],
  ['builtin', 'Встроенный sort', builtinSort]
];

// ===== Шаг 9: три вида данных =====

function dataKinds() {
  const random = makeProducts(200, 7);

  const sorted = [...random].sort((a, b) => a.price - b.price);

  const reversed = [...sorted].reverse();

  return [
    { label: 'случайные', list: random },
    { label: 'по порядку', list: sorted },
    { label: 'наоборот', list: reversed }
  ];
}

function showBenchResult(method, res) {
  showResult(method, '1000 случайных', res);
}

const benchBtn = document.querySelector('#bench');
const compareBtn = document.querySelector('#compare');
const compareOut = document.querySelector('#compare-out');

compareBtn.addEventListener('click', () => {
  logBody.innerHTML = '';

  const kinds = dataKinds();

  const methods = [
    ['insertion', insertionSort],
    ['selection', selectionSort],
    ['bubble', bubbleSort]
  ];

  const bestResults = [];

  kinds.forEach((kind) => {
    let best = null;

    methods.forEach(([method, sorter]) => {
      const res = sorter(kind.list);

      showResult(method, kind.label, res);

      const work = res.comparisons + res.swaps;

      if (best === null || work < best.work) {
        best = {
          method,
          work
        };
      }
    });

    bestResults.push(
      `${kind.label} — ${METHOD_NAMES[best.method]}`
    );
  });

  compareOut.textContent =
    `Меньше работы: ${bestResults.join(', ')}`;
});
const benchOut = document.querySelector('#bench-out');

benchBtn.addEventListener('click', () => {
  const big = makeProducts(1000, 7);
  const parts = [];

  ORDER.forEach(([method, name, sorter]) => {
    const res = sorter(big);

    showBenchResult(method, res);

    parts.push(
      `${name}: сравнений ${res.comparisons}, перестановок ${
        res.swaps === undefined ? '—' : res.swaps
      }`
    );
  });

  benchOut.textContent = parts.join('\n');
});

// ===== Шаг 7: сортировка по отделам =====
function byCategoryThenPrice(a, b) {
  const categoryCompare = a.category.localeCompare(b.category);

  if (categoryCompare !== 0) {
    return categoryCompare;
  }

  return a.price - b.price;
}

const categoriesBtn = document.querySelector('#categories');

categoriesBtn.addEventListener('click', () => {
  const list = [...state.list].sort(byCategoryThenPrice);

  state.list = list;

  console.log('По отделам:', list.map(item => item.name).join(', '));

  resultEl.textContent = 'Сортировка по отделам и цене';

  render();
});

// ===== Вывод: витрина, строка замера, сообщение — готово =====
function formatPrice(price) {
  return `${price} ₸`;
}

function makeRow(cells) {
  const tr = document.createElement('tr');
  cells.forEach((text) => {
    const td = document.createElement('td');
    td.textContent = text;
    tr.append(td);
  });
  return tr;
}

function render() {
  rowsEl.innerHTML = '';
  state.list.forEach((r, i) => {
    const cells = [i + 1, r.name, r.category, formatPrice(r.price)];
    rowsEl.append(makeRow(cells));
  });
}

function showResult(method, label, res) {
  const swaps = res.swaps === undefined ? '—' : res.swaps;
  resultEl.textContent = `${METHOD_NAMES[method]}: сравнений ` +
    `${res.comparisons} · перестановок ${swaps}`;
  logBody.append(makeRow([METHOD_NAMES[method], label,
    res.comparisons, swaps]));
  console.log(`${METHOD_NAMES[method]} (${label}):`,
    `сравнений ${res.comparisons}, перестановок ${swaps}`);
}

let toastTimer = 0;

function showToast(text) {
  toast.textContent = text;
  toast.classList.add('is-visible');
  console.log('Сообщение:', text);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2500);
}

// ===== Кнопки способов: способ — в data-sort =====
methods.addEventListener('click', (event) => {
  const btn = event.target.closest('[data-sort]');
  if (btn === null) {
    return;
  }
  const method = btn.dataset.sort;
  const sorter = SORTERS[method];
  if (sorter === undefined) {
    showToast(`«${METHOD_NAMES[method]}» пока не написан`);
    return;
  }
  const res = sorter(state.list);
  state.list = res.list;
  showResult(method, `${res.list.length} товаров`, res);
  render();
});

// ===== Сбросить: исходный порядок =====
document.querySelector('#reset').addEventListener('click', () => {
  state.list = [...PRODUCTS];
  resultEl.textContent = 'Исходный порядок';
  render();
});

// ===== Запуск =====
statsEl.textContent = `Товаров: ${PRODUCTS.length}`;
render();
