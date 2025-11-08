import { foods } from '../data.js';
import { FoodTable } from '../components/foodTable.js';
import { state } from '../state.js';
import { openPaywall } from '../components/paywall.js';

export function CategoryPage({ key, title, free, navigate }){
  const guard = !free && !state.user.isPro;
  if(guard){
    openPaywall({ onUpgrade: ()=> navigate('/checkout') });
  }

  const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('section');
  header.className = 'hero';
  header.innerHTML = `<h1 style="color:#B066FF">${title}</h1>`;

  const table = FoodTable({
    items: foods[key] || [],
    nutrientLabel: 'Nutriente Principal (g)'
  });

  container.appendChild(header);
  container.appendChild(table);
  return container;
}

