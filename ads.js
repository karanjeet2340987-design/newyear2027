// Adsterra ads for the New Year site. Each banner loads in its own small frame,
// only when its spot is actually on screen (so hidden sections never load ads).
(() => {
  const B = {
    b320: ['a51f3780de7ed584c1e0334bdb7e921d', 320, 50],
    b300: ['559e8dc49107bf31d4fb69e95a002cb3', 300, 250],
    b728: ['cf4ec5feade03db4b0b756c3289f4cb0', 728, 90],
    b160: ['fa0a5df49e232964cd294584aafb9b3c', 160, 600]
  };
  const NATIVE = 'e522de4a6724063ce2bf9b1a503796eb';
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
