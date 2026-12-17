// Adsterra ads for the New Year site. Each banner loads in its own small frame,
// only when its spot is actually on screen (so hidden sections never load ads).
(() => {
  const B = {
    b320: ['a7953e8618d364f6d3be5b66bdc169d3', 320, 50],
    b300: ['cd083fa1ac8ee3b91bc02137eafc71c9', 300, 250],
    b728: ['f33d4fcb47bf07f534a68f9b52748290', 728, 90],
    b160: ['7a0c2cfd499e0ad6bbabe03eccb82887', 160, 600]
  };
  const NATIVE = '41bddfab780972596fbaaee435cf3bc5';
  const wide = innerWidth >= 768;

  function slot(kind, style){
    const d = document.createElement('div');
    d.className = 'adwrap';
    d.style.cssText = 'display:flex;justify-content:center;margin:22px auto;max-width:100%;overflow:hidden;position:relative;z-index:1;' + (style || '');
    d.dataset.ad = kind;
    io.observe(d);
    return d;
  }
  function fill(d){
    const kind = d.dataset.ad;
    if (kind === 'native') {
      const s = document.createElement('script');
      s.async = true; s.dataset.cfasync = 'false';
      s.src = 'https://bicea.org/21/' + NATIVE;
      const c = document.createElement('div'); c.id = 'container-' + NATIVE;
      d.append(s, c); return;
    }
    const [key, w, h] = B[kind];
    const f = document.createElement('iframe');
    f.width = w; f.height = h; f.scrolling = 'no'; f.title = 'Advertisement';
    f.style.cssText = 'border:0;display:block;max-width:100%';
    f.srcdoc = `<!DOCTYPE html><html><body style="margin:0"><script>atOptions={key:'${key}',format:'iframe',height:${h},width:${w},params:{}};<\/script><script src="https://bicea.org/22/${key}"><\/script></body></html>`;
    d.append(f);
  }
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.unobserve(e.target); fill(e.target); } }), {rootMargin: '200px'});

  const $ = s => document.querySelector(s);
  const after = (el, d) => el && el.after(d);
  const top = () => slot(wide ? 'b728' : 'b320', 'margin:12px auto');
  const p = location.pathname;

  if (p === '/' || p === '/index.html') {
    after($('nav'), top());
    after($('main.cards'), slot('b300'));
    after($('.trust'), slot('native'));
  } else if (p.startsWith('/ticket')) {
    after($('#f'), slot('b300'));          // maker, below the form
    $('#after')?.append(slot('b300'));     // receiver, only after scratching
    $('.ad-slot')?.append(slot('native'));
  } else if (p.startsWith('/report')) {
    after($('#f'), slot('b300'));          // maker, below the questions
    $('#view')?.append(slot('b300'));      // receiver, below the report card
    $('.ad-slot')?.append(slot('native'));
  }

  // tall side banners on very wide screens only
  if (innerWidth >= 1600 && !p.startsWith('/sky')) {
    for (const side of ['left', 'right']) {
      const d = slot('b160', `position:fixed;top:120px;${side}:16px;margin:0;width:160px;z-index:5`);
      document.body.append(d);
    }
  }
})();
