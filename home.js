import { categories, bonusNav } from '../data.js';
import { state } from '../state.js';
import { openPaywall } from '../components/paywall.js';

export function HomePage({ navigate }){
  const container = document.createElement('div');
  container.className = 'container';

  const hero = document.createElement('section');
  hero.className = 'hero';
  hero.innerHTML = `
    <h1>Seu Guia para uma Alimentação Inteligente</h1>
    <p>Descubra alimentos por macronutriente e faça escolhas conscientes.</p>
  `;

  const grid = document.createElement('div');
  grid.className = 'grid';

  categories.forEach(cat=>{
    const card = document.createElement('a');
    card.href = `#${cat.path}`;
    card.className = 'card';
    card.setAttribute('role','button');
    card.innerHTML = `
      <div class="icon"><img src="./assets/${cat.icon}" width="28" height="28" alt="${cat.name}"/></div>
      <div>
        <h3>${cat.name}${cat.free ? '' : ' 🔒'}</h3>
        <p>${cat.free ? 'Acesso livre' : 'Conteúdo Pro'}</p>
      </div>
      <div class="cta">Explorar</div>
    `;
    card.addEventListener('click', (e)=>{
      if(!cat.free && !state.user.isPro){
        e.preventDefault();
        openPaywall({
          onUpgrade: ()=> navigate('/checkout')
        });
      }
    });
    grid.appendChild(card);
  });

  if(state.user.isPro){
    const bonusCard = document.createElement('a');
    bonusCard.href = '#/bonus';
    bonusCard.className = 'card';
    bonusCard.innerHTML = `
      <div class="icon" style="background:linear-gradient(135deg, var(--primary), #B066FF);"><img src="./assets/icon_diamond.png" width="28" height="28" alt="Bônus Pro"/></div>
      <div>
        <h3 style="color:#B066FF">Área Bônus Pro: Guias de Exercícios 💎</h3>
        <p>Conteúdo exclusivo para potencializar seus resultados.</p>
      </div>
      <div class="cta">Entrar</div>
    `;
    grid.appendChild(bonusCard);
  }

  container.appendChild(hero);
  container.appendChild(grid);
  return container;
}

