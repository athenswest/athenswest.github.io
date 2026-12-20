/* Athens West Studios: tiny runtime for the page logic in each page's inline script. */
(function () {
  class DCLogic {
    constructor(props) { this.props = props || {}; this.state = {}; }
    setState(patch) {
      Object.assign(this.state, typeof patch === 'function' ? patch(this.state) : patch);
      if (this._store) this._store.v = this.renderVals();
    }
    forceUpdate() { if (this._store) this._store.v = this.renderVals(); }
  }
  window.DCLogic = DCLogic;
  window.AW = {
    start(Component) {
      const comp = new Component({});
      const store = PetiteVue.reactive({ v: comp.renderVals() });
      comp._store = store;
      PetiteVue.createApp(store).mount('#app');
      if (comp.componentDidMount) comp.componentDidMount();
      window.addEventListener('pagehide', () => comp.componentWillUnmount && comp.componentWillUnmount());
    }
  };
})();
