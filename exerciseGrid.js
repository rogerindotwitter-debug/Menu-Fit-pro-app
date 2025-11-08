const GIFS = {
  'Burpees': 'https://media.giphy.com/media/3o6Zt481isNVuQI1GM/giphy.gif',
  'Polichinelos': 'https://media.giphy.com/media/3oEdv3UQmJ2Vw3zFVe/giphy.gif',
  'Pular Corda': 'https://media.giphy.com/media/1rNW9N5r2nJ2g/giphy.gif',
  'Mountain Climbers': 'https://media.giphy.com/media/3ohs7T1j7k1v3Aq3Yc/giphy.gif',
  'Corrida HIIT': 'https://media.giphy.com/media/l4FGyN8uGN9JGnRfc/giphy.gif',
  'Ciclismo': 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif',
  'Natação': 'https://media.giphy.com/media/3oz8xIslo9VgX7bHpW/giphy.gif',
  'Remo': 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif',
  'Along. Isquiotibiais': 'https://media.giphy.com/media/3o6Zt6ML6B2P6i9Fyg/giphy.gif',
  'Gato-Vaca': 'https://media.giphy.com/media/3o6Zt8z1bQwq2kGkwo/giphy.gif',
  'Along. Quadríceps': 'https://media.giphy.com/media/3o6Zt3mYw9zFMVvX2A/giphy.gif',
  'Rotação de Torso': 'https://media.giphy.com/media/3o6Zt9rUQmXyqH6XkE/giphy.gif'
};
const EFFORT = {
  'Burpees': '12-15 Cal/Min', 'Polichinelos': '8-10 Cal/Min', 'Pular Corda': '10-12 Cal/Min',
  'Mountain Climbers': '10-12 Cal/Min', 'Corrida HIIT': 'Alta Intensidade (15+ METs)',
  'Ciclismo': 'Moderada (6-8 METs)', 'Natação': 'Moderada (6-8 METs)',
  'Remo': '8-10 Cal/Min', 'Along. Isquiotibiais': 'Baixo (Recuperação)',
  'Gato-Vaca': 'Baixo (Recuperação)', 'Along. Quadríceps': 'Baixo (Recuperação)',
  'Rotação de Torso': 'Baixo (Recuperação)'
};

export function ExerciseGrid({ items }){
  const wrap = document.createElement('div');
  const controls = document.createElement('div');
  controls.className = 'sort-group';
  controls.innerHTML = `
    <input class="input-search" placeholder="Buscar exercício" aria-label="Buscar"/>
    <select class="select-difficulty" aria-label="Filtrar por dificuldade">
      <option value="">Todos níveis</option>
      <option>Iniciante</option><option>Intermediário</option><option>Avançado</option>
    </select>
    <select class="select-effort" aria-label="Filtrar por esforço">
      <option value="">Todas métricas</option>
      <option value="cal">Cal/Min</option><option value="mets">METs</option>
      <option value="low">Baixo</option><option value="mod">Moderada</option><option value="high">Alta</option>
    </select>
  `;
  wrap.appendChild(controls);

  const grid = document.createElement('div'); grid.className = 'grid'; wrap.appendChild(grid);

  function matchesEffortTag(text, tag){
    if(!tag) return true;
    const t = text.toLowerCase();
    if(tag==='cal') return t.includes('cal/min');
    if(tag==='mets') return t.includes('mets');
    if(tag==='low') return t.includes('baixo');
    if(tag==='mod') return t.includes('moderada');
    if(tag==='high') return t.includes('alta');
    return true;
  }

  function render(list){
    grid.innerHTML = '';
    list.forEach(ex => {
      const name = ex.name;
      const gif = GIFS[name];
      const effort = EFFORT[name] || '—';
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <div style="display:grid; gap:8px;">
          <div class="media"><img src="${gif || `./assets/${ex.visual}`}" alt="${name}" style="width:100%; height:auto; border-radius:12px; border:1px solid rgba(127,0,255,0.4);" /></div>
          <span class="metric-badge" aria-label="Métrica de esforço">${effort}</span>
          <h3 style="color:#B066FF">${name}</h3>
          <p>${ex.prescription}</p>
          <span class="pill">Nível: ${ex.level}</span>
          <div class="cta" style="opacity:0.9;">Ver detalhes</div>
        </div>
      `;
      card.addEventListener('click', ()=> openExerciseModal({ ...ex, effort, gif }));
      grid.appendChild(card);
    });
  }

  const input = controls.querySelector('.input-search');
  const selDiff = controls.querySelector('.select-difficulty');
  const selEff = controls.querySelector('.select-effort');

  function applyFilters(){
    const q = input.value.trim().toLowerCase();
    const d = selDiff.value;
    const e = selEff.value;
    const filtered = items.filter(ex=>{
      const name = ex.name.toLowerCase();
      const effort = (EFFORT[ex.name] || '').toLowerCase();
      return (!q || name.includes(q)) && (!d || ex.level===d) && matchesEffortTag(effort, e);
    });
    render(filtered);
  }

  input.addEventListener('input', applyFilters);
  selDiff.addEventListener('change', applyFilters);
  selEff.addEventListener('change', applyFilters);

  render(items);
  return wrap;
}

function openExerciseModal(ex){
  const root = document.getElementById('modal-root');
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <h3>${ex.name} 💎</h3>
      <span class="metric-badge" style="margin:6px 0 10px;">${ex.effort}</span>
      <div style="display:flex; gap:12px; align-items:flex-start; margin:10px 0 14px; flex-wrap:wrap;">
        <img src="${ex.gif || `./assets/${ex.visual}`}" alt="${ex.name}" width="220" style="border-radius:12px; border:1px solid rgba(127,0,255,0.4);" />
        <div>
          <p>${ex.prescription} — <span class="pill">Nível: ${ex.level}</span></p>
          <div class="helper">Siga o passo-a-passo abaixo com atenção à postura.</div>
        </div>
      </div>
      <ol style="margin:0 0 14px 18px;">
        ${ex.details.map(d=>`<li>${d}</li>`).join('')}
      </ol>
      <div style="display:flex; gap:10px; justify-content:flex-end;">
        <button class="btn btn-ghost" id="close">Fechar</button>
      </div>
    </div>
  `;
  root.appendChild(backdrop);
  function close(){ backdrop.remove(); }
  backdrop.addEventListener('click', (e)=>{ if(e.target === backdrop) close(); });
  backdrop.querySelector('#close').addEventListener('click', close);
}