import { ensureDaisyUIInShadow } from './inject-daisyui';

function countInjectedStyles(root: ShadowRoot): number {
  const adopted = root.adoptedStyleSheets?.length ?? 0;
  const fallback = root.querySelectorAll(
    'style[data-modus-wc-adopted-fallback]'
  ).length;
  return adopted + fallback;
}

describe('inject-daisyui', () => {
  it('should append only one adopted stylesheet when ensureDaisyUIInShadow is called twice', async () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: 'open' });

    await ensureDaisyUIInShadow(root, false);
    const afterFirst = countInjectedStyles(root);

    await ensureDaisyUIInShadow(root, false);
    const afterSecond = countInjectedStyles(root);

    expect(afterSecond).toBe(afterFirst);
    expect(afterSecond).toBeGreaterThanOrEqual(1);

    host.remove();
  });

  it('should not re-inject base bundle after container bundle in the same shadow root', async () => {
    const host = document.createElement('div');
    document.body.appendChild(host);
    const root = host.attachShadow({ mode: 'open' });

    await ensureDaisyUIInShadow(root, true);
    const afterContainer = countInjectedStyles(root);

    await ensureDaisyUIInShadow(root, false);
    const afterLeaf = countInjectedStyles(root);

    expect(afterLeaf).toBe(afterContainer);

    host.remove();
  });
});
