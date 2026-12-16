(() => {
  const screens = window.CITY_WALK_SCREENS;
  if (!Array.isArray(screens)) return;
  const currentFolder = location.pathname.split('/').slice(-2, -1)[0];
  const current = screens.findIndex((screen) => screen.folder === currentFolder);
  if (current < 0) return;

  const style = document.createElement('style');
  style.textContent = `
    #city-walk-nav { position: fixed; z-index: 9999; right: 14px; bottom: max(14px, env(safe-area-inset-bottom)); font: 14px/1.4 system-ui, sans-serif; }
    #city-walk-nav button, #city-walk-nav a { font: inherit; }
    #city-walk-nav-toggle { border: 1px solid #d6dfd0; border-radius: 999px; padding: 10px 14px; background: #f8f6ee; color: #35583b; box-shadow: 0 5px 18px #1f332633; cursor: pointer; font-weight: 700; }
    #city-walk-nav-panel { display: none; position: absolute; right: 0; bottom: 52px; width: min(300px, calc(100vw - 28px)); max-height: min(65vh, 500px); overflow: auto; padding: 14px; border: 1px solid #d6dfd0; border-radius: 18px; background: #fbfaf5; color: #263b2b; box-shadow: 0 12px 36px #1f332633; }
    #city-walk-nav-panel[data-open="true"] { display: block; }
    #city-walk-nav-panel strong { display: block; margin-bottom: 10px; }
    #city-walk-nav-panel .actions { display: flex; gap: 8px; margin-bottom: 10px; }
    #city-walk-nav-panel a { display: block; color: inherit; text-decoration: none; }
    #city-walk-nav-panel .actions a { flex: 1; padding: 9px 10px; border-radius: 10px; background: #e7eee2; text-align: center; }
    #city-walk-nav-panel .screen-link { padding: 7px 8px; border-radius: 8px; }
    #city-walk-nav-panel .screen-link:hover, #city-walk-nav-panel .screen-link[aria-current="page"] { background: #e7eee2; }
    @media (prefers-reduced-motion: reduce) { #city-walk-nav * { scroll-behavior: auto !important; } }
  `;
  document.head.append(style);

  const nav = document.createElement('aside');
  nav.id = 'city-walk-nav';
  const toggle = document.createElement('button');
  toggle.id = 'city-walk-nav-toggle';
  toggle.type = 'button';
  toggle.textContent = '浏览页面';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'city-walk-nav-panel');
  const panel = document.createElement('div');
  panel.id = 'city-walk-nav-panel';
  panel.setAttribute('aria-label', '页面导航');
  const heading = document.createElement('strong');
  heading.textContent = `页面 ${current + 1} / ${screens.length}`;
  const actions = document.createElement('div');
  actions.className = 'actions';
  const home = document.createElement('a');
  home.href = '../../index.html';
  home.textContent = '回到目录';
  actions.append(home);
  if (current > 0) {
    const previous = document.createElement('a');
    previous.href = `../../stitch_interactive_ui_generator/${screens[current - 1].folder}/code.html`;
    previous.textContent = '上一页';
    actions.append(previous);
  }
  if (current < screens.length - 1) {
    const next = document.createElement('a');
    next.href = `../../stitch_interactive_ui_generator/${screens[current + 1].folder}/code.html`;
    next.textContent = '下一页';
    actions.append(next);
  }
  panel.append(heading, actions);
  screens.forEach((screen, index) => {
    const link = document.createElement('a');
    link.className = 'screen-link';
    link.href = `../../stitch_interactive_ui_generator/${screen.folder}/code.html`;
    link.textContent = `${String(index + 1).padStart(2, '0')} · ${screen.title}`;
    if (index === current) link.setAttribute('aria-current', 'page');
    panel.append(link);
  });
  toggle.addEventListener('click', () => {
    const open = panel.dataset.open !== 'true';
    panel.dataset.open = String(open);
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.append(toggle, panel);
  document.body.append(nav);
})();
