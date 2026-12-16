(() => {
  const $ = selector => document.querySelector(selector);
  const work = $('#work');
  const more = $('#more');
  const search = $('#search');
  const dialog = $('#preview');
  const filters = $('.filters');
  const views = [...document.querySelectorAll('[data-view]')];
  const t = pair => pair[document.body.dataset.lang === 'zh' ? 0 : 1];
  const icon = name => '<svg class="icon" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  const topics = {
    all: ['全部', 'All'], play: ['可试玩', 'Playable'], game: ['系统与玩法', 'Systems'],
    level: ['关卡与叙事', 'Levels & story'], research: ['研究与工具', 'Research & tools'], xr: ['XR 交互', 'XR']
  };
  const labels = {
    play:['立即试玩','Play now'], case:['设计案例','Case study'], study:['交互专题','Interactive study'],
    support:['好友支援演示','Try support'], watch:['观看演示','Watch demo'], tool:['启动工具','Open tool'],
    docs:['研究文档','Research files'], notes:['下载说明','Download notes'], repo:['项目源码','View source'],
    splatoon:['斯普拉遁 3','Splatoon 3'], winds:['燕云十六声','Where Winds Meet']
  };
  const formats = {
    play:['试玩','Play'], case:['案例','Study'], interactive:['交互','Explore'],
    watch:['视频','Video'], files:['文档','Files'], repo:['源码','Code'], text:['简介','Brief']
  };
  const formatOf = {play:'play',case:'case',study:'interactive',tool:'interactive',watch:'watch',docs:'files',notes:'files',repo:'repo',splatoon:'files'};
  const groups = ['game','level','research','xr'];
  for (const p of projects) {
    p.areas = p.topics.split(' ');
    p.formats = Object.keys(p.links).map(key => formatOf[key]).filter(Boolean);
    if (!p.formats.length) p.formats.push('text');
  }
  const url = new URL(location.href);
  let view = views.find(btn => btn.dataset.view === url.searchParams.get('view'))?.dataset.view || 'grid';
  let filter = Object.keys(topics).find(key => url.searchParams.get('topic') === key) || 'all';
  let expanded = url.searchParams.has('more');
  search.value = url.searchParams.get('q') || '';
  let matches, selected;
  function update() {
    for (const [key,value] of Object.entries({ view:view !== 'grid' && view, topic:filter !== 'all' && filter, q:search.value, more:expanded && '1' })) {
      if (value) url.searchParams.set(key,value);
      else url.searchParams.delete(key);
    }
    url.hash = location.hash;
    if (url.protocol !== 'file:') history.replaceState(null,'',url);
    render();
  }
  const covers = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.src = target.dataset.src;
      covers.unobserve(target);
    }
  }, {rootMargin: '200px 0px'});
  function cover(p, preview = false) {
    if (p.poster) return '<div class="poster">' + p.poster + '</div>';
    const folder = p.links.play && !preview ? 'thumbs' : 'homepage';
    const image = `<img ${preview ? 'src' : 'data-src'}="image/${folder}/${p.cover}.webp" alt="" decoding="async">`;
    return p.id === 'fgo' ? '<div class="study-art"><b>Fate/<br>Grand Order</b>' + image + '</div>' : image;
  }
  function actions(p) {
    return Object.entries(p.links).map(([key,href]) => {
      const blank = !href.startsWith('cases/') && key !== 'notes';
      const target = blank ? 'target="_blank" rel="noreferrer"' : key === 'notes' ? 'download' : '';
      return '<a href="' + href + '" ' + target + '>' + t(labels[key]) + icon(blank ? 'arrow-up-right' : key === 'notes' ? 'arrow-down' : 'arrow-right') + '</a>';
    }).join('');
  }
  function card(p) {
    const badge = p.links.play ? '<span class="badge">' + icon('gamepad-2') + t(topics.play) + '</span>' : '';
    return `<article class="work-card ${p.id}">
      <div class="cover">${cover(p)}${badge}</div>
      <div class="work-copy">
        <div class="meta">${t(p.meta)}</div>
        <h3><button data-open="${p.id}" aria-haspopup="dialog">${t(p.title)}${icon('arrow-up-right')}</button></h3>
        <p>${t(p.intro)}</p>
      </div>
      <div class="actions">${actions(p) || '<button data-open="' + p.id + '">' + t(['项目简介','Project brief']) + icon('arrow-right') + '</button>'}</div>
    </article>`;
  }
  function render() {
    views.forEach(button => button.setAttribute('aria-pressed', button.dataset.view === view));
    for (const button of filters.children) button.setAttribute('aria-pressed', button.dataset.filter === filter);
    const query = search.value.trim().toLowerCase();
    matches = projects.filter(p => {
      const included = filter === 'all' || p.areas.includes(filter) || (filter === 'play' && p.links.play);
      const keywords = [p.id,p.title,p.meta,p.intro,p.detail,p.keywords,p.links.play && '游戏原型 玩法原型 可试玩 playable prototype',
        ...p.areas.map(key=>topics[key]),...p.formats.map(key=>formats[key])];
      const text = keywords.flat().join(' ').toLowerCase();
      // English prefixes keep "ink" from matching "think" or "link".
      return included && (/^[a-z]+$/.test(query)
        ? text.split(/[^a-z0-9]+/).some(word => word.startsWith(query))
        : text.includes(query));
    });
    $('#results').textContent = matches.length + t([' 个作品', ' projects']);
    more.hidden = view !== 'grid' || matches.length <= 6 || filter !== 'all' || !!query;
    more.innerHTML = (expanded ? t(['收起作品','Show fewer']) : t(['查看其余 ','Show ']) + (matches.length - 6) + t([' 件作品',' more projects'])) + icon('chevron-down');
    more.setAttribute('aria-expanded', expanded);
    work.className = view;
    observer.disconnect();
    covers.disconnect();
    if (!matches.length) {
      work.innerHTML = '<div class="empty">' + t(['没有匹配的作品。','No projects match. ']) + '<button id="reset">' + t(['清除筛选','Clear filters']) + '</button></div>';
    } else if (view === 'map') {
      renderMap();
    } else {
      work.innerHTML = (more.hidden || expanded ? matches : matches.slice(0,6)).map(card).join('');
    }
    document.querySelectorAll('img[data-src]:not([src])').forEach(image => covers.observe(image));
  }

  // Map each project's design topics on the left and its available materials on the right.
  function renderMap() {
    const activeGroups = groups.filter(g => matches.some(p => p.areas.includes(g)));
    const activeFormats = Object.keys(formats).filter(f => matches.some(p => p.formats.includes(f)));
    const groupButtons = (keys, dictionary, field) => keys.map(key => {
      const count = matches.filter(p => p[field].includes(key)).length;
      return `<button data-node="${key}">${t(dictionary[key])} <small>${count}</small></button>`;
    }).join('');
    const nodes = matches.map(p => '<button data-open="' + p.id + '" data-group="' + p.areas[0] + '">' + t(p.title) + '</button>').join('');
    work.innerHTML = `<div class="map-guide">${t(['选择两侧的节点高亮关联，点击中间的作品查看详情。','Select a node on either side to trace links. Open a project in the centre for details.'])}</div>
      <div class="map-head"><span>${t(['设计方向','Discipline'])}</span><span>${t(['作品','Projects'])} · ${matches.length}</span><span>${t(['查看方式','Materials'])}</span></div>
      <div class="diagram">
        <svg aria-hidden="true"></svg>
        <div>${groupButtons(activeGroups,topics,'areas')}</div>
        <div class="nodes">${nodes}</div>
        <div>${groupButtons(activeFormats,formats,'formats')}</div>
      </div>`;
    const diagram = $('.diagram');
    const buttons = [...diagram.querySelectorAll('button')];
    let pinned;
    function mark(node) {
      const related = matches.filter(p => !node || p.id === node.dataset.open || p.areas.includes(node.dataset.node) || p.formats.includes(node.dataset.node));
      const connected = new Set(related.flatMap(p => [p.id,...p.areas,...p.formats]));
      diagram.classList.toggle('highlight', !!node);
      buttons.forEach(btn => {
        btn.classList.toggle('lit', connected.has(btn.dataset.open || btn.dataset.node));
        if (btn.dataset.node) btn.setAttribute('aria-pressed', pinned === btn);
      });
      diagram.querySelectorAll('path').forEach(el => el.classList.toggle('lit', connected.has(el.dataset.id)));
    }
    for (const btn of buttons) {
      btn.onpointerenter = event => { if (event.pointerType === 'mouse') mark(btn); };
      btn.onpointerleave = () => mark(pinned);
      btn.onfocus = () => mark(btn);
      btn.onblur = () => mark(pinned);
      if (btn.dataset.node) btn.onclick = () => {
        pinned = pinned === btn ? null : btn;
        mark(pinned);
      };
    }
    function draw() {
      const origin = diagram.getBoundingClientRect();
      const box = selector => diagram.querySelector(selector).getBoundingClientRect();
      const edges = [];
      for (const p of matches) {
        const middle = box('[data-open="' + p.id + '"]');
        for (const key of [...p.areas,...p.formats]) {
          const side = box('[data-node="' + key + '"]');
          const [a,b] = middle.left < side.left ? [middle,side] : [side,middle];
          const x1 = a.right - origin.left, x2 = b.left - origin.left, mid = (x1+x2)/2;
          const y1 = a.top + a.height/2 - origin.top, y2 = b.top + b.height/2 - origin.top;
          edges.push(`<path data-id="${p.id}" data-group="${p.areas[0]}" d="M${x1},${y1} C${mid},${y1} ${mid},${y2} ${x2},${y2}"/>`);
        }
      }
      diagram.querySelector('svg').innerHTML = edges.join('');
      mark(pinned);
    }
    redraw = draw;
    observer.observe(diagram);
  }
  let redraw;
  const observer = new ResizeObserver(() => { if ($('.diagram')) redraw(); });
  // Preview navigation follows the list that opened the dialog.
  let sequence;
  function show(list, index) {
    sequence = list;
    selected = index;
    const p = list[index];
    const nav = sequence.length === 1 ? '' : `<button data-dir="-1" aria-label="${t(['上一个','Previous'])}">${icon('chevron-left')}</button>
      <span>${selected+1} / ${sequence.length}</span><button data-dir="1" aria-label="${t(['下一个','Next'])}">${icon('chevron-right')}</button>`;
    dialog.innerHTML = `<div class="preview-wrap ${p.id}">
      <div class="preview-nav">${nav}<button id="close-preview" autofocus aria-label="${t(['关闭','Close'])}">${icon('x')}</button></div>
      <div class="preview-art">${cover(p, true)}</div>
      ${p.links.play ? '<button id="swap-art" aria-pressed="false">' + t(['查看实机画面','See gameplay']) + '</button>' : ''}
      <div class="preview-body" aria-live="polite">
        <div class="meta">${p.areas.map(key => t(topics[key])).join(' / ')}　·　${t(p.meta)}</div>
        <h3 id="preview-title">${t(p.title)}</h3>
        <p>${t(p.detail)}</p>
        <div class="actions">${actions(p)}</div>
      </div></div>`;
    if (p.links.play) {
      const swap = $('#swap-art');
      swap.onclick = () => {
        const gameplay = swap.getAttribute('aria-pressed') === 'false';
        swap.setAttribute('aria-pressed', gameplay);
        swap.textContent = gameplay ? t(['查看概念封面','See cover']) : t(['查看实机画面','See gameplay']);
        $('.preview-art img').src = gameplay ? 'image/thumbs/' + p.id + '-play.webp' : 'image/homepage/' + p.cover + '.webp';
      };
    }
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function move(dir) {
    show(sequence, (selected + dir + sequence.length) % sequence.length);
    dialog.querySelector('[data-dir="' + dir + '"]').focus();
  }
  dialog.onclick = event => {
    if (event.target === dialog || event.target.closest('#close-preview')) dialog.close();
    const dir = event.target.closest('[data-dir]');
    if (dir) move(Number(dir.dataset.dir));
  };
  dialog.onkeydown = e => {
    if (sequence.length > 1 && ['ArrowLeft','ArrowRight'].includes(e.key)) move(e.key === 'ArrowLeft' ? -1 : 1);
  };
  const cards = [...document.querySelectorAll('[data-skill]')];
  const examples = cards.map(card => projects.find(p => p.id === card.dataset.skill));
  cards.forEach((card, index) => card.onclick = () => show(examples, index));
  work.onclick = event => {
    const item = event.target.closest('[data-open]');
    if (item) show(matches, matches.findIndex(p => p.id === item.dataset.open));
    if (event.target.id === 'reset') {
      search.value = '';
      filter = 'all';
      update();
      search.focus({preventScroll:true});
    }
  };
  more.onclick = () => {
    expanded = !expanded;
    update();
    if (!expanded) $('#projects').scrollIntoView();
    else work.children[6].querySelector('button').focus({preventScroll:true});
  };
  views.forEach(btn => btn.onclick = () => { view = btn.dataset.view; update(); });
  filters.onclick = event => {
    const btn = event.target.closest('button');
    if (!btn) return;
    filter = btn.dataset.filter;
    expanded = false;
    update();
  };
  search.oninput = () => { expanded = false; update(); };
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !dialog.open && !event.ctrlKey && !event.altKey && !event.metaKey && !event.target.matches('input,textarea')) {
      event.preventDefault();
      $('#projects').scrollIntoView();
      search.focus({preventScroll:true});
    }
  });
  document.addEventListener('languagechange', () => {
    views.forEach(button => button.title = button.textContent);
    search.placeholder = t(['搜索作品','Search projects']);
    search.setAttribute('aria-label',search.placeholder);
    filters.innerHTML = Object.entries(topics).map(([key,label]) =>
      '<button data-filter="' + key + '">' + (key === 'play' ? icon('gamepad-2') : '') + t(label) +
      (key === 'all' ? '<span>' + projects.length + '</span>' : '') + '</button>').join('');
    render();
  });
})();
