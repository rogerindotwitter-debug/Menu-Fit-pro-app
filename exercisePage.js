import { exercises } from '../data.js';
import { ExerciseGrid } from '../components/exerciseGrid.js';
import { state } from '../state.js';
import { openPaywall } from '../components/paywall.js';

export function ExercisePage({ key, title, navigate }){
  if(!state.user.isPro){
    openPaywall({ onUpgrade: ()=> navigate('/checkout') });
  }
  const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('section');
  header.className = 'hero';
  header.innerHTML = `<h1 style="color:#B066FF">${title} 💎</h1>`;

  const grid = ExerciseGrid({ items: exercises[key] || [] });

  container.appendChild(header);
  container.appendChild(grid);
  return container;
}

