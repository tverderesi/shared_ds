import { contrastRatio, declarations, presets, renderCss } from './tokens.mjs';

const editor = document.querySelector('#editor');
const styleInput = document.querySelector('#style');
const preview = document.querySelector('#preview');
const css = document.querySelector('#css-output');
const recipe = document.querySelector('#recipe');
const includeShadcn = document.querySelector('#include-shadcn');
const status = document.querySelector('#status');
const contrast = document.querySelector('#contrast-list');
const tooltipSpecimen = document.querySelector('.tooltip-specimen');
const saved = new Map();
let style = 'shadcn';

function render() {
  const values = Object.fromEntries(Object.keys(presets[style]).map((key) => [key, editor.elements[key].value]));
  saved.set(style, values);
  for (const [name, value] of Object.entries(declarations(values))) preview.style.setProperty(name, value);
  recipe.disabled = style === 'custom';
  if (style !== 'custom' && !recipe.href.endsWith(`/${style}.css`)) recipe.href = `./styles/${style}.css`;
  document.querySelector('#radius-value').value = `${values.radius}px`;
  document.querySelector('#text-value').value = `${values.textSize}px`;
  document.querySelector('#leading-value').value = Number(values.leading).toFixed(2);
  document.querySelector('#weight-value').value = values.weight;
  document.querySelector('#shadcn-option').hidden = style !== 'shadcn';
  css.value = renderCss(style, values, { includeShadcnTokens: includeShadcn.checked });
  status.textContent = '';

  contrast.replaceChildren(...[
    ['Primary', values.primary, values.onPrimary],
    ['Secondary', values.secondary, values.onSecondary],
    ['Tooltip', values.tooltip, values.onTooltip],
  ].map(([label, a, b]) => {
    const ratio = contrastRatio(a, b);
    const item = document.createElement('li');
    item.toggleAttribute('data-fail', ratio < 4.5);
    item.textContent = `${label} ${ratio.toFixed(2)}:1 ${ratio < 4.5 ? '· low' : '· passes'}`;
    return item;
  }));
}

function load(values) {
  for (const [key, value] of Object.entries(values)) editor.elements[key].value = value;
  render();
}

includeShadcn.addEventListener('change', render);
editor.addEventListener('submit', (event) => event.preventDefault());
editor.addEventListener('input', (event) => {
  if (event.target !== styleInput) render();
});
styleInput.addEventListener('change', () => {
  style = styleInput.value;
  load(saved.get(style) ?? presets[style]);
});
document.querySelector('#reset').addEventListener('click', () => {
  load(presets[style]);
  status.textContent = 'Recipe reset.';
});
document.querySelector('#surface').addEventListener('change', (event) => {
  preview.dataset.surface = event.target.value;
});
tooltipSpecimen.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') tooltipSpecimen.dataset.dismissed = '';
});
tooltipSpecimen.addEventListener('focusout', () => delete tooltipSpecimen.dataset.dismissed);
tooltipSpecimen.addEventListener('pointerleave', () => delete tooltipSpecimen.dataset.dismissed);

document.querySelector('#copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(css.value);
    status.textContent = 'CSS copied.';
  } catch {
    css.focus();
    css.select();
    status.textContent = 'Clipboard unavailable. The CSS is selected for manual copying.';
  }
});

document.querySelector('#download').addEventListener('click', () => {
  const href = URL.createObjectURL(new Blob([css.value], { type: 'text/css;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = href;
  link.download = 'tessellate.css';
  link.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
  status.textContent = 'CSS download started.';
});

load(presets[style]);
