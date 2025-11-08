export class Router {
  constructor() {
    this.routes = new Map();
    this.notFound = null;
    window.addEventListener('hashchange', () => this.resolve());
  }
  register(path, handler) { this.routes.set(path, handler); }
  setNotFound(handler){ this.notFound = handler; }
  navigate(path){ if(location.hash !== `#${path}`) location.hash = `#${path}`; else this.resolve(); }
  current(){ return location.hash.slice(1) || '/'; }
  resolve(){
    const path = this.current();
    const handler = this.routes.get(path);
    if(handler){ handler(); }
    else if(this.notFound){ this.notFound(path); }
  }
}

