(() => {
  const $ = selector => document.querySelector(selector);
  const links = [...document.querySelectorAll('.pages a')];
  const home = !!$('.hero');
  const current = home ? links[0] : links.find(a => a.pathname.endsWith(document.body.dataset.page));
  current?.setAttribute('aria-current', 'page');
  if (!home && current) {
    $('.crumb span').textContent = current.textContent;
    $('.crumb').hidden = false;
  }

  const menu = $('.menu');
  const setMenu = open => {
    if (menu.getAttribute('aria-expanded') === String(open)) return;
    menu.setAttribute('aria-expanded', open);
    menu.querySelector('path').setAttribute('d', open ? 'M5 5l14 14M5 19 19 5' : 'M3 5h18M3 12h18M3 19h18');
    $('#panel').scrollTop = 0;
  };
  menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
  document.addEventListener('click', event => {
    if (event.target.closest('a') || !event.target.closest('.rail')) setMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.rail')) setMenu(false);
  });

  // Keep the outline close to the text on large monitors and inside the menu on phones.
  const outline = $('.outline');
  const headings = [...document.querySelectorAll('article h2, article h3')];
  const items = headings.map(h => {
    const link = document.createElement('a');
    link.href = '#' + h.id;
    link.textContent = h.textContent;
    if (h.tagName === 'H3') link.className = 'sub';
    outline.lastElementChild.append(link);
    return link;
  });
  const narrow = matchMedia('(max-width: 1100px)');
  function placeOutline() {
    $(home || narrow.matches ? '#panel' : '.stage').append(outline);
    outline.hidden = !items.length;
  }
  narrow.onchange = placeOutline;
  placeOutline();
  for (const h of [$('h1'), ...headings]) {
    if (!h?.id) continue;
    const link = document.createElement('a');
    link.href = '#' + h.id;
    link.className = 'anchor';
    link.setAttribute('aria-label', 'Link to ' + h.textContent);
    link.textContent = '#';
    h.append(link);
  }

  let active;
  function markSection() {
    const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const index = last ? items.length - 1 : headings.findLastIndex(h => h.getBoundingClientRect().top <= 114);
    if (active === items[index]) return;
    active?.removeAttribute('aria-current');
    active = items[index];
    if (!active) return;
    active.setAttribute('aria-current', 'location');
    if (!home && !narrow.matches) {
      const offset = active.offsetTop - outline.scrollTop;
      if (offset < 0 || offset + active.offsetHeight > outline.clientHeight)
        outline.scrollTop = active.offsetTop - outline.clientHeight / 3;
    }
  }
  addEventListener('scroll', markSection, {passive: true});
  addEventListener('resize', markSection);

  // Native table semantics inside a separately scrollable region.
  const tableObserver = new ResizeObserver(entries => {
    for (const {target} of entries) {
      const fits = target.scrollWidth <= target.clientWidth;
      target.previousElementSibling.hidden = fits;
      target.tabIndex = fits ? -1 : 0;
    }
  });
  document.querySelectorAll('article table').forEach(table => {
    const wrap = document.createElement('div');
    wrap.className = 'table-scroll';
    const note = document.createElement('div');
    note.className = 'table-note';
    note.textContent = '↔  Scroll sideways for more columns';
    note.hidden = true;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-label', table.querySelector('tr').textContent.trim().replace(/\s+/g,' '));
    table.before(note, wrap);
    wrap.append(table);
    tableObserver.observe(wrap);
  });

  // Full-resolution originals remain ordinary links without the viewer.
  const viewer = $('#viewer');
  document.querySelectorAll('article p > img:only-child').forEach(img => {
    img.loading = 'lazy';
    if (/\/(Showcase\/.*|Showcase|StoneFall|Impact|Tap)\.(jpg|png)$/.test(img.src)) {
      img.width = 1600;
      img.height = 900;
    }
    const a = document.createElement('a');
    a.href = img.src;
    a.className = 'photo';
    img.before(a);
    a.append(img);
  });
  document.querySelectorAll('.photo, figure a, .enlarge').forEach(a => {
    a.onclick = event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const img = new Image();
      img.src = a.href;
      img.alt = (a.querySelector('img') || $('.scene')).alt;
      const caption = a.nextElementSibling?.lastChild?.textContent ||
        a.parentElement.nextElementSibling?.querySelector(':scope > em:only-child')?.textContent;
      $('#viewer p').textContent = caption || img.alt;
      $('#viewer div').replaceChildren(img);
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Actual size');
      img.setAttribute('aria-pressed', 'false');
      img.onclick = () => img.setAttribute('aria-pressed', img.classList.toggle('actual'));
      img.onkeydown = e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          img.click();
        }
      };
      viewer.showModal();
    };
  });

  if (home) {
    const photos = [...document.querySelectorAll('figure')];
    const controls = $('.controls');
    let first = 0;
    function page(step) {
      const count = getComputedStyle($('#gallery')).gridTemplateColumns.split(' ').length;
      const pages = Math.ceil(photos.length / count);
      first = (Math.floor(first / count) + step + pages) % pages * count;
      photos.forEach((f,i) => f.hidden = i < first || i >= first + count);
      $('output').textContent = (first / count + 1) + ' / ' + pages;
    }
    controls.hidden = false;
    $('.controls button').onclick = () => page(-1);
    $('.controls button:last-child').onclick = () => page(1);
    addEventListener('resize', () => page(0));
    page(0);
  }

  const finder = $('#finder');
  const input = $('#finder input');
  const results = $('.results');
  function search() {
    const terms = input.value.toLowerCase().trim().split(/\s+/);
    results.replaceChildren();
    for (const link of links) {
      const name = link.textContent;
      const key = link.pathname.split('/').pop().split('.')[0] || 'index';
      for (const [title, id] of [['', ''], ...(input.value.trim() ? sections[key] || [] : [])]) {
        if (!terms.every(t => (name + ' ' + title).toLowerCase().includes(t))) continue;
        const a = document.createElement('a');
        a.href = link.href;
        if (title) {
          a.hash = id;
          const small = document.createElement('small');
          small.textContent = name;
          a.append(small);
        }
        a.append(title || name);
        a.onclick = () => finder.close();
        results.append(a);
      }
    }
    if (!results.childElementCount) results.textContent = 'No matching pages or headings.';
    results.scrollTop = 0;
  }
  function showSearch() {
    input.value = '';
    search();
    finder.showModal();
  }
  input.oninput = search;
  input.onkeydown = e => {
    if (e.key === 'Enter') results.querySelector('a')?.click();
    if (e.key === 'ArrowDown') results.querySelector('a')?.focus();
  };
  document.querySelectorAll('.find').forEach(b => b.onclick = showSearch);
  document.querySelectorAll('dialog').forEach(d => {
    d.querySelector('button').onclick = () => d.close();
    d.onclick = e => { if (e.target === d) d.close(); };
  });
  document.addEventListener('keydown', e => {
    if (finder.open || viewer.open) return;
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
    if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      showSearch();
    }
  });
  document.body.classList.add('ready');
  markSection();
})();
