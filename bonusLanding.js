import { bonusNav } from '../data.js';
import { state } from '../state.js';
import { openPaywall } from '../components/paywall.js';

export function BonusLanding({ navigate }){
  if(!state.user.isPro){
    openPaywall({ onUpgrade: ()=> navigate('/checkout') });
  }
  const container = document.createElement('div');
  container.className = 'container';

  const head = document.createElement('section');
  head.className = 'hero';
  head.innerHTML = `
    <h1 style="color:#B066FF">Sua Área de Bônus Menu Fit Pro 💎</h1>
    <p>Parabéns por ser Pro! Aproveite estes guias de exercícios exclusivos para potencializar seus resultados.</p>
  `;

  const grid = document.createElement('div');
  grid.className = 'grid';

  bonusNav.forEach(item=>{
    const card = document.createElement('a');
    card.href = `#${item.path}`;
    card.className = 'card';
    card.innerHTML = `
      <div class="icon"><img src="./assets/${item.icon}" width="28" height="28" alt="${item.title}"/></div>
      <div>
        <h3>${item.title}</h3>
        <p>Conteúdo exclusivo Pro</p>
      </div>
      <div class="cta">Abrir guia</div>
    `;
    grid.appendChild(card);
  });

  container.appendChild(head);
  container.appendChild(grid);
  return container;
}

