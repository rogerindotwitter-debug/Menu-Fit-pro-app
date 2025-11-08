import { state, signOut } from '../state.js';
import { categories } from '../data.js';

export function Header({ onNavigate }){
  const wrap = document.createElement('header');
  wrap.className = 'header';
  const isPro = state.user.isPro;
  const userName = state.user.name || 'Visitante';

  const navLinks = [
    { label:'Início', path:'/' },
    ...categories.map(c => ({ label:c.name + (c.free ? '' : ' '), path:c.path })),
    { label:'Bônus Pro ', path:'/bonus' }
  ];

  wrap.innerHTML = `
    <div class="header-inner container">
      <div class="brand">
        <div class="logo" aria-hidden="true"></div>
        <div>
          <div class="title">Menu Fit Pro</div>
          ${isPro ? `<span class="badge-pro">Pro Ativo </span>` : `<span class="badge-pro">Gratuito</span>`}
        </div>
      </div>
      <nav class="nav" role="navigation" aria-label="Principal">
        ${navLinks.map(link => `
          <a href="#${link.path}" data-path="${link.path}">${link.label}</a>
        `).join('')}
        ${state.user.authenticated ? `
          <button class="btn-ghost" id="btn-logout">Sair</button>
        ` : `
          <a class="btn-ghost" href="#/auth">Entrar</a>
        `}
      </nav>
    </div>
  `;

  wrap.querySelectorAll('a[data-path]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const path = a.getAttribute('data-path');
      onNavigate(path);
      // allow hash to change; no preventDefault
    });
  });
  const btnLogout = wrap.querySelector('#btn-logout');
  if(btnLogout){
    btnLogout.addEventListener('click', ()=>{
      signOut();
      onNavigate('/');
    });
  }

  // highlight active
  const current = location.hash.slice(1) || '/';
  wrap.querySelectorAll('a[data-path]').forEach(a=>{
    if(a.getAttribute('data-path') === current) a.classList.add('active');
  });

  return wrap;
}