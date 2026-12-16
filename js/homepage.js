(() => {
  const $ = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const copy = (zh, en) => document.body.dataset.lang === 'zh' ? zh : en;
  const header = $('.site-header');
  const menu = $('#menu');
  const links = all('#nav a');

  function toggleMenu(open) {
    header.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', open);
    menu.querySelector('use').setAttribute('href', open ? '#i-x' : '#i-menu');
  }
  menu.onclick = () => toggleMenu(!header.classList.contains('open'));
  document.addEventListener('click', e => {
    if (!menu.contains(e.target) && header.classList.contains('open')) toggleMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && header.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });
  function highlight() {
    header.classList.toggle('scrolled', scrollY > 15);
    const current = [...links, $('.contact-btn')].findLast(link => $(link.hash).getBoundingClientRect().top <= 125);
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', highlight, { passive: true });
  highlight();
  if (location.hash === '#farewell') $('.extras').open = true;
  $('.extras').ontoggle = e => {
    const video = $('#farewell');
    if (e.target.open) video.poster = video.dataset.poster;
    else video.pause();
  };

  const games = projects.filter(project => project.links.play);
  let index = 0;
  const device = $('.device');
  const screen = $('#screen');
  const dots = games.map((game, i) => {
    const dot = document.createElement('button');
    dot.onclick = () => select(i);
    $('.slots').append(dot);
    return dot;
  });
  function select(position) {
    index = (position + games.length) % games.length;
    const game = games[index];
    screen.href = $('.a-key').href = game.links.play;
    const art = screen.querySelector('img');
    const src = 'image/thumbs/' + game.cover + '.webp';
    if (art.getAttribute('src') !== src) art.src = src;
    art.alt = copy(...game.title);
    art.style.objectPosition = '50% ' + (game.crop || '50%');
    screen.title = $('.a-key').title = copy('试玩', 'Play ') + art.alt;
    $('.a-key').setAttribute('aria-label', screen.title);
    dots.forEach((dot, i) => {
      dot.title = copy(...games[i].title);
      dot.setAttribute('aria-label', dot.title);
      dot.setAttribute('aria-pressed', index === i);
    });
  }
  all('[data-step]').forEach(btn => btn.onclick = () => select(index + Number(btn.dataset.step)));
  $('.arcade').onkeydown = e => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      select(index + (e.key === 'ArrowLeft' ? -1 : 1));
      if (dots.includes(e.target)) dots[index].focus();
    }
  };

  const scene = $('.scene');
  const motion = matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover)');
  scene.onpointermove = e => {
    if (!motion.matches) return;
    const r = scene.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    device.style.transform = 'rotateX(' + (-12 * y) + 'deg) rotateY(' + (16 * x) + 'deg)';
    scene.style.setProperty('--dx', 24 * x + 'px');
    scene.style.setProperty('--dy', 24 * y + 'px');
  };
  scene.onpointerleave = () => {
    device.style.transform = '';
    scene.removeAttribute('style');
  };

  const sky = $('.sky');
  for (let i = 0; i < 78; i++) {
    const point = document.createElement('i');
    point.style.cssText = 'left:' + (i * 61 % 101) + '%;top:' + ((i * 89 + i * i) % 97) +
      '%;animation-delay:-' + (i % 13) + 's';
    sky.append(point);
  }
  $('#copy').onclick = async () => {
    const address = $('.mail a');
    const status = $('#copy-status');
    try {
      await navigator.clipboard.writeText(address.textContent);
      status.textContent = copy('已复制', 'Copied');
    } catch {
      window.getSelection().selectAllChildren(address);
      status.textContent = copy('请复制所选邮箱', 'Copy the selected address');
    }
    setTimeout(() => status.textContent = '', 2200);
  };

  function applyLanguage(lang) {
    document.body.dataset.lang = lang;
    document.documentElement.lang = copy('zh-CN', 'en');
    all('[data-zh][data-en]').forEach(el => el.textContent = el.dataset[lang]);
    $('#lang-toggle span').textContent = copy('EN', '中文');
    $('#lang-toggle').setAttribute('aria-label', copy('Switch to English', '切换至中文'));
    $('#copy').title = copy('复制邮箱', 'Copy email');
    $('#copy').setAttribute('aria-label', $('#copy').title);
    all('[data-step]').forEach(btn => {
      btn.title = btn.dataset.step === '1' ? copy('下一款游戏', 'Next game') : copy('上一款游戏', 'Previous game');
      btn.setAttribute('aria-label', btn.title);
    });
    select(index);
    localStorage.setItem('portfolio-language', lang);
    document.dispatchEvent(new Event('languagechange'));
  }
  $('#lang-toggle').onclick = () => applyLanguage(copy('en', 'zh'));
  applyLanguage(localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'zh');
})();
