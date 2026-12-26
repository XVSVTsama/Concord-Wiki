(() => {
  const nodes = Array.from(document.querySelectorAll('pre.mermaid'));
  if (!nodes.length || !window.mermaid) return;

  const root = document.documentElement;
  const sources = nodes.map((node) => node.textContent.trim());
  const language = (root.lang || 'zh').split('-')[0];
  const viewLabels = {
    zh: '解析流程图',
    en: 'Resolution flow diagram',
    ru: 'Схема разрешения имён',
  };
  const viewLabel = viewLabels[language] || viewLabels.en;

  const shells = nodes.map((pre) => {
    const existing = pre.closest('.atlas');
    if (existing) return existing;
    const shell = document.createElement('div');
    shell.className = 'atlas';
    pre.parentNode.insertBefore(shell, pre);
    shell.appendChild(pre);
    return shell;
  });
  nodes.forEach((node) => {
    node.setAttribute('aria-label', node.getAttribute('aria-label') || viewLabel);
  });

  function vars() {
    const styles = getComputedStyle(root);
    const get = (name) => styles.getPropertyValue(name).trim();
    return {
      background: get('--bg'),
      primaryColor: get('--panel'),
      primaryTextColor: get('--fg'),
      primaryBorderColor: get('--gold'),
      lineColor: get('--muted'),
      secondaryColor: get('--panel-subtle'),
      tertiaryColor: get('--bg-elevated'),
      edgeLabelBackground: get('--bg-elevated'),
      textColor: get('--fg'),
      nodeBorder: get('--gold'),
      mainBkg: get('--panel'),
      nodeBkg: get('--panel'),
      clusterBkg: get('--bg-elevated'),
      clusterBorder: get('--edge-strong') || get('--gold'),
      defaultLinkColor: get('--muted'),
      titleColor: get('--fg'),
      fontFamily: get('--sans') || 'sans-serif',
      readerSize: get('--reader-size') || '16px',
    };
  }

  function config() {
    const themeVariables = vars();
    const installed = parseFloat(themeVariables.readerSize) || 16;
    delete themeVariables.readerSize;
    const scale = installed / 16;
    const round = (value) => Math.round(value * scale);
    themeVariables.fontSize = (14 * scale).toFixed(2) + 'px';
    return {
      startOnLoad: false,
      theme: 'base',
      themeVariables,
      fontFamily: themeVariables.fontFamily,
      flowchart: {
        htmlLabels: true,
        curve: 'basis',
        useMaxWidth: true,
        padding: round(12),
        wrappingWidth: round(230),
        nodeSpacing: round(28),
        rankSpacing: round(34),
      },
    };
  }

  function fitShell() {
    shells.forEach((shell) => {
      const main = shell.closest('.document-main');
      const width = main ? main.clientWidth : shell.parentElement.clientWidth;
      if (width) shell.style.width = width + 'px';
    });
  }
  fitShell();
  window.addEventListener('resize', fitShell);
  requestAnimationFrame(fitShell);
  if (typeof ResizeObserver === 'function' && shells.length) {
    const main = shells[0].closest('.document-main');
    if (main) new ResizeObserver(fitShell).observe(main);
  }

  let generation = 0;
  let queued = null;
  async function render() {
    const current = ++generation;
    nodes.forEach((node, index) => {
      node.removeAttribute('data-processed');
      node.textContent = sources[index];
      node.setAttribute('aria-busy', 'true');
    });
    try {
      mermaid.initialize(config());
      await mermaid.run({ nodes });
    } catch (error) {
      console.error('[mermaid] render failed', error);
    }
    if (current === generation) {
      nodes.forEach((node) => node.removeAttribute('aria-busy'));
      fitShell();
    }
  }

  function schedule() {
    if (queued !== null) clearTimeout(queued);
    queued = setTimeout(() => {
      queued = null;
      render();
    }, 80);
  }

  render();
  new MutationObserver(schedule).observe(root, {
    attributes: true,
    attributeFilter: ['data-theme', 'data-tone', 'data-reader-mode', 'data-density'],
  });
  document.addEventListener('concord:theme', schedule);
  document.addEventListener('concord:reader', schedule);
})();
