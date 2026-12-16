(() => {
  const toggle = document.getElementById('lang-toggle');
  const chapters = [...document.querySelectorAll('.case-section')];
  const chapterLinks = [...document.querySelectorAll('.case-nav a')];
  let activeChapter;
  const pictures = [...document.querySelectorAll('.case-cover img, .case-gallery img')];
  const copy = (zh, en) => document.body.dataset.lang === 'zh' ? zh : en;

  function applyLanguage(language) {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.body.dataset.lang = language;
    document.querySelectorAll('[data-zh][data-en]').forEach(node => {
      node.textContent = node.dataset[language];
    });
    toggle.textContent = copy('EN', '中文');
    toggle.setAttribute('aria-label', copy('Switch to English', '切换到中文'));
    document.querySelector('.case-nav').setAttribute('aria-label', copy('本页目录', 'On this page'));
    pictures.forEach(image => {
      image.alt = image.closest('figure').querySelector('figcaption').textContent;
      image.parentElement.setAttribute('aria-label', copy('放大查看 ', 'Enlarge ') + image.alt);
    });
    document.querySelectorAll('.resource img').forEach(image => {
      image.alt = image.closest('.resource').querySelector('h3').textContent;
    });
    localStorage.setItem('portfolio-language', language);
    highlightChapter();
  }

  function highlightChapter() {
    const atEnd = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const current = atEnd ? chapters.at(-1) : chapters.findLast(section => section.getBoundingClientRect().top <= 145);
    if (current === activeChapter) return;
    activeChapter = current;
    chapterLinks.forEach(link => {
      if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function setupViewer() {
    const dialog = document.createElement('dialog');
    dialog.className = 'viewer';
    dialog.setAttribute('aria-labelledby', 'viewer-caption');
    dialog.innerHTML = `
      <div class="viewer-toolbar">
        <span id="viewer-caption" aria-live="polite"></span>
        <button class="previous">←</button>
        <button class="next">→</button>
        <button class="zoom"></button>
        <button class="close" autofocus>×</button>
      </div>
      <div class="viewer-stage" tabindex="0"><img alt=""></div>`;
    document.body.append(dialog);
    const stage = dialog.querySelector('.viewer-stage');
    const preview = stage.querySelector('img');
    const zoom = dialog.querySelector('.zoom');
    const previous = dialog.querySelector('.previous');
    const next = dialog.querySelector('.next');
    const close = dialog.querySelector('.close');
    previous.hidden = next.hidden = pictures.length === 1;
    let index;

    function setZoom(expanded) {
      stage.classList.toggle('is-zoomed', expanded);
      zoom.textContent = expanded ? copy('适应窗口', 'Fit to screen') : copy('原始尺寸', 'Actual size');
      stage.scrollTo(0, 0);
    }

    function show(position) {
      index = (position + pictures.length) % pictures.length;
      const image = pictures[index];
      // Show the cached cover while the full-size artwork loads.
      preview.src = image.src || image.dataset.src;
      if (image.dataset.full) {
        const full = new Image();
        full.onload = () => {
          if (pictures[index] === image) preview.src = full.src;
        };
        full.src = image.dataset.full;
      }
      preview.alt = image.alt;
      const count = pictures.length > 1 ? `${index + 1} / ${pictures.length}　` : '';
      dialog.querySelector('#viewer-caption').textContent = count + image.alt;
      setZoom(false);
    }

    pictures.forEach((image, position) => {
      const trigger = document.createElement('button');
      trigger.className = 'expand-picture';
      trigger.setAttribute('aria-haspopup', 'dialog');
      image.replaceWith(trigger);
      trigger.append(image);
      trigger.onclick = () => {
        previous.setAttribute('aria-label', copy('上一张', 'Previous image'));
        next.setAttribute('aria-label', copy('下一张', 'Next image'));
        close.setAttribute('aria-label', copy('关闭', 'Close'));
        show(position);
        dialog.showModal();
      };
    });
    previous.onclick = () => show(index - 1);
    next.onclick = () => show(index + 1);
    close.onclick = () => dialog.close();
    zoom.onclick = () => setZoom(!stage.classList.contains('is-zoomed'));
    preview.onclick = event => {
      // Keep the selected detail in view, especially on tall project maps.
      const x = event.offsetX / preview.width;
      const y = event.offsetY / preview.height;
      setZoom(!stage.classList.contains('is-zoomed'));
      stage.scrollTo(x * preview.width - stage.clientWidth / 2, y * preview.height - stage.clientHeight / 2);
    };
    dialog.addEventListener('click', event => {
      if (event.target === dialog || event.target === stage) dialog.close();
    });
    dialog.addEventListener('keydown', event => {
      if (stage.classList.contains('is-zoomed')) return;
      if (event.key === 'ArrowLeft') show(index - 1);
      if (event.key === 'ArrowRight') show(index + 1);
    });
  }

  if (pictures.length) setupViewer();

  // Tall system maps can otherwise download several screens before the reader reaches them.
  const maps = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting) continue;
      target.src = target.dataset.src;
      maps.unobserve(target);
    }
  }, {rootMargin: '320px 0px'});
  document.querySelectorAll('#maps img[data-src]').forEach(image => maps.observe(image));
  toggle.addEventListener('click', () => applyLanguage(copy('en', 'zh')));
  applyLanguage(localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'zh');
  window.addEventListener('scroll', highlightChapter, { passive: true });
})();
