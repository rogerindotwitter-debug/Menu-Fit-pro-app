import { setUser, state } from '../state.js';

export function CheckoutPage({ navigate }){
  const container = document.createElement('div');
  container.className = 'container';

  const header = document.createElement('section');
  header.className = 'hero';
  header.innerHTML = `
    <h1 style="color:#B066FF">Checkout Seguro</h1>
    <p>Plano Menu Fit Pro — R$ 27,90/mês</p>
  `;

  const card = document.createElement('div');
  card.className = 'modal';
  card.innerHTML = `
    <div style="display:flex; gap:12px; align-items:center; margin-bottom:10px;">
      <div class="icon" style="background:linear-gradient(135deg, var(--primary), #B066FF);"><img src="./assets/icon_diamond.png" width="24" height="24" alt="Pro"/></div>
      <div>
        <div><strong>Assinatura Pro</strong></div>
        <div class="helper">Acesso total a todas as categorias e Área Bônus Pro 💎</div>
      </div>
    </div>

    <form class="form" id="form-checkout">
      <div class="input">
        <label>Nome no Cartão</label>
        <input type="text" required placeholder="Como aparece no cartão"/>
      </div>
      <div class="input">
        <label>Número do Cartão</label>
        <input type="text" inputmode="numeric" placeholder="•••• •••• •••• ••••" required />
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <div class="input">
          <label>Validade</label>
          <input type="text" inputmode="numeric" placeholder="MM/AA" required />
        </div>
        <div class="input">
          <label>CVC</label>
          <input type="text" inputmode="numeric" placeholder="CVC" required />
        </div>
      </div>
      <button class="btn btn-primary" type="submit">Finalizar Pagamento</button>
      <div class="helper" style="display:flex; gap:8px; align-items:center; margin-top:6px;">
        <img src="./assets/icon_stripe.png" width="48" height="20" alt="Stripe" />
        <span>Pagamento processado pela Stripe. Conexão segura.</span>
      </div>
    </form>
  `;

  // Mock handler to activate Pro (replace with Stripe flow)
  card.querySelector('#form-checkout').addEventListener('submit', (e)=>{
    e.preventDefault();
    // Simula sucesso
    setUser({ authenticated:true, isPro:true });
    navigate('/bonus');
  });

  container.appendChild(header);
  container.appendChild(card);
  return container;
}

