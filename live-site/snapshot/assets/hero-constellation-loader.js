(() => {
  const stage = document.getElementById('hero-constellation');
  const data = document.getElementById('constellation-agents');
  if (!stage || !data) return;
  let cleanup = null, observer = null, generation = 0;
  function stop() {
    generation++;
    if (cleanup) cleanup();
    cleanup = null;
    if (observer) observer.disconnect();
    observer = null;
  }
  async function start() {
    if (cleanup || !stage.isConnected) return;
    const current = ++generation;
    try {
      const [THREE, { mountConstellation }] = await Promise.all([
        import('/assets/vendor/three-0.128.0.module.js'),
        import('/assets/heroConstellation.js'),
      ]);
      if (current !== generation || !stage.isConnected) return;
      const palette = getComputedStyle(document.documentElement);
      cleanup = mountConstellation({
        THREE, stage, agents: JSON.parse(data.textContent).map((entry,index)=>[...entry,JSON.parse(document.getElementById('constellation-keywords')?.textContent || '[]')[index] || '']),
        getQuery: () => document.getElementById('agent-search')?.value || '',
        colorA: palette.getPropertyValue('--green').trim(),
        colorB: palette.getPropertyValue('--green-hover').trim(),
      });
      const canvas = stage.querySelector('canvas');
      if (!canvas) throw new Error('WebGL unavailable');
      canvas.tabIndex = -1;
      observer = new MutationObserver(() => { if (!stage.isConnected) stop(); });
      observer.observe(document.body, { childList: true, subtree: true });
    } catch {
      stop();
      stage.hidden = true;
      stage.closest('.hero')?.classList.remove('hero-with-constellation');
    }
  }
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', event => { if (event.persisted) start(); });
  if (document.readyState === 'complete') setTimeout(start, 0);
  else window.addEventListener('load', () => setTimeout(start, 0), { once: true });
})();
