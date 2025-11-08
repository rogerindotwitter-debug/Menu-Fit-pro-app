export function FoodTable({ items, nutrientLabel='Nutriente Principal (g)' }){
  const wrap = document.createElement('div');
  wrap.innerHTML = `
    <div class="sort-group">
      <button class="sort-btn" data-sort="name">Ordenar por Nome</button>
      <button class="sort-btn" data-sort="nutrient">Ordenar por Nutriente</button>
      <span class="helper">Dica: toque nos botões para reordenar</span>
    </div>
    <div class="table-wrap">
      <table class="table">
        <thead>
          <tr>
            <th>Alimento (Nome)</th>
            <th>Imagem</th>
            <th>Porção Sugerida</th>
            <th style="color:#B066FF;">${nutrientLabel}</th>
            <th>Calorias</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
  `;
  const tbody = wrap.querySelector('tbody');
  let data = [...items];

  function renderRows(){
    tbody.innerHTML = data.map(item => `
      <tr>
        <td>${item.name}</td>
        <td><img src="./assets/${item.img}" alt="${item.name}" width="44" height="44" style="border-radius:10px; border:1px solid rgba(255,255,255,0.2); background:#111;"/></td>
        <td><span class="pill">${item.portion}</span></td>
        <td style="color:#B066FF; font-weight:600;">${item.nutrient}</td>
        <td>${item.calories}</td>
      </tr>
    `).join('');
  }
  renderRows();

  wrap.querySelectorAll('.sort-btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const key = btn.dataset.sort;
      data.sort((a,b)=>{
        if(key==='name') return a.name.localeCompare(b.name,'pt-BR');
        if(key==='nutrient') return (b.nutrient||0) - (a.nutrient||0);
        return 0;
      });
      renderRows();
    });
  });

  return wrap;
}