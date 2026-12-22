/* Athens West Studios: tiny runtime for the page logic in each page's inline script. */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) {
      Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch);
      // batch several state changes from one event into a single render
      if (this._store && !this._queued) {
        this._queued = true;
        queueMicrotask(() => { this._queued = false; this._store.v = this.renderVals(); });
      }
    }
    forceUpdate() { if (this._store) this._store.v = this.renderVals(); }
  }
  window.DCLogic = DCLogic;

  // Keyboard and screen-reader support for the film viewer and the phone menu.
  function overlays() {
    const FOC = 'a[href], button:not([disabled]), input:not([type=hidden]), select, textarea, [tabindex]:not([tabindex="-1"])';
    let active = null, opener = null;
    const current = () => document.querySelector('[role=dialog]') || document.getElementById('mnav');
    const toggle = () => document.querySelector('[aria-controls=mnav]');
    const scope = () => active && active.id === 'mnav' ? [toggle(), ...active.querySelectorAll(FOC)] : active ? [...active.querySelectorAll(FOC)] : [];
    const sync = () => {
      const el = current();
      if (el && el !== active) {
        opener = active ? opener : document.activeElement; active = el;
        document.documentElement.style.overflow = 'hidden';
        const first = el.querySelector(FOC); if (first) first.focus({ preventScroll: true });
      } else if (!el && active) {
        active = null; document.documentElement.style.overflow = '';
        if (opener && document.contains(opener)) opener.focus({ preventScroll: true });
        opener = null;
      }
    };
    new MutationObserver(sync).observe(document.getElementById('app'), { childList: true, subtree: true });
    document.addEventListener('keydown', (e) => {
      if (!active) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        if (active.id === 'mnav') { const t = toggle(); if (t) t.click(); }
        else { const c = active.querySelector('[aria-label^=Close]'); (c || active).click(); }
      } else if (e.key === 'Tab') {
        const f = scope().filter((x) => x && x.offsetParent !== null);
        if (!f.length) return;
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && (i <= 0)) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && (i === -1 || i === f.length - 1)) { e.preventDefault(); f[0].focus(); }
      }
    });
  }

  // Text and blocks rise into view as they enter the screen (all browsers).
  function reveal() {
    const root = document.getElementById('app');
    if (!('IntersectionObserver' in window)) { root.querySelectorAll('.rv').forEach((e) => e.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      let i = 0;
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.style.setProperty('--d', (i++ * 0.09).toFixed(2) + 's');
        en.target.classList.add('in'); io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    const scan = () => root.querySelectorAll('.rv:not([data-rvo])').forEach((e) => { e.setAttribute('data-rvo', ''); io.observe(e); });
    scan(); new MutationObserver(scan).observe(root, { childList: true, subtree: true });
  }

  // Home page: the logo appears first, then settles into the header (once per visit).
  function intro(then) {
    const h = document.documentElement, box = document.getElementById('aw-intro');
    if (!h.classList.contains('aw-intro') || !box) { then(); return; }
    const mark = box.querySelector('.m'), target = document.getElementById('aw-logo');
    let done = false;
    const finish = () => {
      if (done) return; done = true;
      h.classList.remove('aw-intro', 'aw-intro-out', 'aw-intro-rm');
      then();
    };
    const fly = () => {
      if (h.classList.contains('aw-intro-rm')) { h.classList.add('aw-intro-out'); setTimeout(finish, 550); return; }
      if (!target) { finish(); return; }
      const a = mark.getBoundingClientRect(), t = target.getBoundingClientRect();
      mark.style.transform = 'translate(' + (t.left - a.left) + 'px,' + (t.top - a.top) + 'px) scale(' + (t.width / a.width) + ')';
      h.classList.add('aw-intro-out');
      setTimeout(finish, 1000);
    };
    const skip = () => { clearTimeout(timer); finish(); };
    const timer = setTimeout(fly, 1500);
    box.addEventListener('click', skip, { once: true });
    window.addEventListener('keydown', skip, { once: true });
  }

  window.AW = {
    start(Component) {
      const app = document.getElementById('app');
      const tpl = document.getElementById('aw-tpl');
      // The page ships fully rendered for search engines and no-JavaScript visitors.
      // With JavaScript, swap in the live template before the first paint and take over.
      if (tpl) app.replaceChildren(tpl.content.cloneNode(true));
      const comp = new Component({});
      const store = PetiteVue.reactive({ v: comp.renderVals() });
      comp._store = store; AW.comp = comp;
      PetiteVue.createApp(store).mount('#app');
      overlays();
      window.AW_READY = true;
      intro(reveal);
      if (comp.componentDidMount) comp.componentDidMount();
      window.addEventListener('pagehide', () => comp.componentWillUnmount && comp.componentWillUnmount());
    }
  };
})();
