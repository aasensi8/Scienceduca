const examples = [
  { start: 52000, coefficient: 5.2, exponent: 4, operation: '×', factor: 10000 },
  { start: 0.004, coefficient: 4, exponent: -3, operation: '÷', factor: 1000 },
  { start: 5, coefficient: 5, exponent: 0, operation: '×', factor: 1 },
];

const translations = {
  ca: {
    labels: ['Localitzem la xifra', 'Movem la coma', 'Escrivim el resultat', 'Comprovem el valor'],
    examples: [
      ['El 5 és la primera xifra diferent de zero.', 'Del final fins després del 5. Són quatre salts a l’esquerra i l’exponent és +4.'],
      ['El 4 és la primera xifra diferent de zero.', 'Fins després del 4. Són tres salts a la dreta i l’exponent és −3.'],
      ['El 5 ja és l’única xifra abans de la coma.', 'No cal moure-la. Amb zero salts, l’exponent és 0.'],
    ],
  },
  es: {
    labels: ['Localizamos la cifra', 'Movemos la coma', 'Escribimos el resultado', 'Comprobamos el valor'],
    examples: [
      ['El 5 es la primera cifra distinta de cero.', 'Del final hasta después del 5. Son cuatro saltos a la izquierda y el exponente es +4.'],
      ['El 4 es la primera cifra distinta de cero.', 'Hasta después del 4. Son tres saltos a la derecha y el exponente es −3.'],
      ['El 5 ya es la única cifra antes de la coma.', 'No hace falta moverla. Con cero saltos, el exponente es 0.'],
    ],
  },
  en: {
    labels: ['Find the digit', 'Move the decimal point', 'Write the result', 'Check the value'],
    examples: [
      ['5 is the first non-zero digit.', 'From the end to just after 5. Four places to the left give an exponent of +4.'],
      ['4 is the first non-zero digit.', 'To just after 4. Three places to the right give an exponent of −3.'],
      ['5 is already the only digit before the decimal point.', 'The point stays where it is. With zero moves, the exponent is 0.'],
    ],
  },
};

const list = document.querySelector('.worked-examples');

function renderExamples() {
  const pageLanguage = document.documentElement.lang;
  const lang = Object.hasOwn(translations, pageLanguage) ? pageLanguage : 'ca';
  const copy = translations[lang];
  const formatter = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 });
  const format = (number) => formatter.formatToParts(number)
    .map(({ type, value }) => type === 'group' && lang !== 'en' ? '\u202f' : value).join('');

  [...list.children].forEach((card, index) => {
    const example = examples[index];
    const [digit, move] = copy.examples[index];
    const heading = document.createElement('h4');
    heading.textContent = format(example.start);

    const result = document.createElement('span');
    result.className = 'worked-expression';
    const power = document.createElement('sup');
    power.textContent = String(example.exponent).replace('-', '−');
    result.append(`${format(example.coefficient)} × 10`, power);

    const check = document.createElement('span');
    check.className = 'worked-expression';
    const arithmetic = `${format(example.coefficient)} ${example.operation} ${format(example.factor)} = ${format(example.start)}`;
    check.textContent = example.exponent === 0 ? `10⁰ = 1 → ${arithmetic}` : arithmetic;

    const steps = document.createElement('ol');
    const explanations = [digit, move, result, check];
    for (const [step, label] of copy.labels.entries()) {
      const item = document.createElement('li');
      const title = document.createElement('strong');
      title.textContent = label;
      const detail = document.createElement('div');
      detail.append(explanations[step]);
      item.append(title, detail);
      steps.append(item);
    }
    card.replaceChildren(heading, steps);
  });
}

renderExamples();
const languageObserver = new MutationObserver(renderExamples);
languageObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
