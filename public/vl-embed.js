(function () {
  const params = new URLSearchParams(window.location.search);
  const isEmbedded = params.get('embed') === '1' || window.self !== window.top;
  if (isEmbedded) {
    document.documentElement.classList.add('vl-embedded');
  }

  function applyLargeText(isLarge) {
    document.documentElement.classList.toggle('large-text', Boolean(isLarge));
    if (document.body) {
      document.body.classList.toggle('large-text', Boolean(isLarge));
    }
  }

  try {
    applyLargeText(localStorage.getItem('visionlearn_large_text') === 'true');
  } catch {
    // Ignore storage errors
  }

  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin) return;
    if (event.data && event.data.type === 'visionlearn-font') {
      applyLargeText(event.data.large);
      reportHeight();
    }
  });

  function reportHeight() {
    if (!isEmbedded || !document.body) return;
    const h = Math.max(
      document.body.scrollHeight,
      document.body.offsetHeight,
      document.documentElement.scrollHeight
    );
    window.parent.postMessage({ type: 'visionlearn-height', height: h }, window.location.origin);
  }

  window.addEventListener('DOMContentLoaded', function () {
    try {
      applyLargeText(localStorage.getItem('visionlearn_large_text') === 'true');
    } catch {
      // Ignore storage errors
    }
    reportHeight();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(function () {
        reportHeight();
      });
      ro.observe(document.body);
    }
    setTimeout(reportHeight, 120);
    setTimeout(reportHeight, 450);
  });

  window.addEventListener('load', reportHeight);
})();
