export function openPaywall({ onClose, onUpgrade }){
  const root = document.getElementById('modal-root');
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.innerHTML = `
    <div class="modal" role="dialog" aria-modal="true">
      <h3>Desbloqueie o Menu Fit Pro Completo!</h3>
      <p>Acesse todas as categorias de alimentos, navegação sem limites e a nova Área de Bônus Pro com guias de exercícios exclusivos.</p>
      <ul class="helper">
        <li>- Proteínas, Fibras, Carboidratos e Gorduras Boas</li>
        <li>- Atualizações contínuas</li>
        <li>- Área Bônus Pro 💎</li>
      </ul>
      <div style="display:flex; gap:10px; margin-top:14px; flex-wrap:wrap;">
        <button class="btn btn-primary" id="go-pro">QUERO SER PRO - R$ 27,90/mês</button>
        <button class="btn btn-ghost" id="close">Agora não</button>
      </div>
      <div class="footer-note" aria-hidden="true">
        Cancelamento simples a qualquer momento.
      </div>
    </div>
  `;
  root.appendChild(backdrop);

  function cleanup(){ backdrop.remove(); onClose && onClose(); }
  backdrop.addEventListener('click', (e)=>{ if(e.target === backdrop) cleanup(); });
  backdrop.querySelector('#close').addEventListener('click', cleanup);
  backdrop.querySelector('#go-pro').addEventListener('click', ()=>{
    cleanup();
    onUpgrade && onUpgrade();
  });
}

