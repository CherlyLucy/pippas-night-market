// lens.js — the magnifying lens: a brass-rimmed circle that follows the
// pointer over either panel and shows that spot at 2x. It clones the panel's
// SVG markup into an oversized inner layer and offsets it, so the enlarged
// view is pixel-identical art, markers included.

export const LENS_ZOOM = 2;
export const LENS_DIAMETER = 190;

export function createLens(stageElement) {
  const lens = document.createElement('div');
  lens.className = 'magnifier-lens';
  lens.setAttribute('aria-hidden', 'true');
  const inner = document.createElement('div');
  inner.className = 'magnifier-lens-inner';
  lens.appendChild(inner);
  const badge = document.createElement('span');
  badge.className = 'magnifier-lens-badge';
  badge.textContent = '2×';
  lens.appendChild(badge);
  stageElement.appendChild(lens);

  let currentPanel = null;

  function clonePanelArt(panelElement) {
    const svg = panelElement.querySelector('svg');
    if (!svg) return;
    inner.innerHTML = svg.outerHTML;
    const clone = inner.querySelector('svg');
    const rect = panelElement.getBoundingClientRect();
    clone.setAttribute('width', String(rect.width * LENS_ZOOM));
    clone.setAttribute('height', String(rect.height * LENS_ZOOM));
    clone.style.width = `${rect.width * LENS_ZOOM}px`;
    clone.style.height = `${rect.height * LENS_ZOOM}px`;
  }

  /** Show the lens centred at stage-relative (x, y) over the given panel. */
  function showAt(panelElement, x, y, panelLocalX, panelLocalY) {
    if (panelElement !== currentPanel) {
      currentPanel = panelElement;
      clonePanelArt(panelElement);
    }
    lens.style.display = 'block';
    lens.style.left = `${x - LENS_DIAMETER / 2}px`;
    lens.style.top = `${y - LENS_DIAMETER / 2}px`;
    inner.style.transform =
      `translate(${LENS_DIAMETER / 2 - panelLocalX * LENS_ZOOM}px, ` +
      `${LENS_DIAMETER / 2 - panelLocalY * LENS_ZOOM}px)`;
  }

  function hide() {
    lens.style.display = 'none';
    currentPanel = null;
  }

  /** Re-clone after markers change so found rings appear inside the lens. */
  function refresh() {
    if (currentPanel) clonePanelArt(currentPanel);
  }

  return { showAt, hide, refresh, element: lens };
}
