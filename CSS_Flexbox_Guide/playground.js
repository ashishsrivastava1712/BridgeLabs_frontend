/*
 * Author : Ashish Srivastava
 * Date   : 06/12/2026
 * Module : Flexbox Playground Controller (DOC02)
 * Logic  : Synchronizes select/range control values with live Flexbox container
 *          styles and renders the corresponding CSS declaration block.
 */

const canvasEl = document.getElementById('playgroundContainer');
const snippetEl = document.getElementById('cssOutput');
const gapReadoutEl = document.getElementById('gapDisplay');

const controlInputs = {
  direction: document.getElementById('flexDirection'),
  wrap: document.getElementById('flexWrap'),
  justify: document.getElementById('justifyContent'),
  alignItems: document.getElementById('alignItems'),
  alignContent: document.getElementById('alignContent'),
  gap: document.getElementById('gapValue'),
};

// Reads current control values and applies them to the preview container
function syncFlexCanvas() {
  const flexDirection = controlInputs.direction.value;
  const flexWrap = controlInputs.wrap.value;
  const justifyContent = controlInputs.justify.value;
  const alignItems = controlInputs.alignItems.value;
  const alignContent = controlInputs.alignContent.value;
  const gapPx = `${controlInputs.gap.value}px`;

  canvasEl.style.flexDirection = flexDirection;
  canvasEl.style.flexWrap = flexWrap;
  canvasEl.style.justifyContent = justifyContent;
  canvasEl.style.alignItems = alignItems;
  canvasEl.style.alignContent = alignContent;
  canvasEl.style.gap = gapPx;
  gapReadoutEl.textContent = gapPx;

  snippetEl.textContent = [
    '.flex-canvas {',
    '  display: flex;',
    `  flex-direction: ${flexDirection};`,
    `  flex-wrap: ${flexWrap};`,
    `  justify-content: ${justifyContent};`,
    `  align-items: ${alignItems};`,
    `  align-content: ${alignContent};`,
    `  gap: ${gapPx};`,
    '}',
  ].join('\n');
}

Object.values(controlInputs).forEach((inputEl) => {
  inputEl.addEventListener('input', syncFlexCanvas);
  inputEl.addEventListener('change', syncFlexCanvas);
});

syncFlexCanvas();
