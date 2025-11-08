import { setUser, state } from '../state.js';

export function AuthPage({ navigate }){
  const wrap = document.createElement('div');
  wrap.className = 'center-wrap';

  const card = document.createElement('div');
  card.className = 'modal';
  card.style.maxWidth = '520px';

  card.innerHTML = `
    <div class="tabs" role="tablist" aria-label="Autenticação">
      <button class="active" id="tab-login" aria-selected="true">Entrar</button>
      <button id="tab-signup" aria-selected="false">Criar Conta</button>
    </div>
    <div id="panel-login" role="tabpanel" style="margin-top:14px;">
      <form class="form" id="form-login">
        <div class="input">
          <label>Email</label>
          <input type="email" required placeholder="voce@email.com" />
        </div>
        <div class="input">
          <label>Senha</label>
          <input type="password" required placeholder="••••••••" />
        </div>
        <div style="display:flex; justify-content:flex-end;">
          <a href="#" id="forgot" style="color:#B066FF; font-size:13px;">Esqueci minha senha</a>
        </div>
        <button class="btn btn-primary" type="submit">Entrar</button>
        <div class="helper">Ou continue com</div>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button type="button" class="btn btn-ghost" id="google"><img src="./assets/icon_google.png" width="18" height="18" alt="Google"/> Google</button>
          <button type="button" class="btn btn-ghost" id="apple"><img src="./assets/icon_apple.png" width="18" height="18" alt="Apple"/> Apple</button>
        </div>
      </form>
    </div>
    <div id="panel-signup" role="tabpanel" hidden style="margin-top:14px;">
      <form class="form" id="form-signup">
        <div class="input">
          <label>Nome</label>
          <input type="text" required placeholder="Seu nome" />
        </div>
        <div class="input">
          <label>Email</label>
          <input type="email" required placeholder="voce@email.com" />
        </div>
        <div class="input">
          <label>Senha</label>
          <input type="password" required placeholder="Crie uma senha" />
        </div>
        <button class="btn btn-primary" type="submit">Criar Conta</button>
      </form>
    </div>
    <div class="footer-note">As credenciais serão conectadas ao Supabase (UI pronta).</div>
  `;

  const tabLogin = card.querySelector('#tab-login');
  const tabSignup = card.querySelector('#tab-signup');
  const panelLogin = card.querySelector('#panel-login');
  const panelSignup = card.querySelector('#panel-signup');

  function setTab(which){
    const loginActive = which==='login';
    tabLogin.classList.toggle('active', loginActive);
    tabSignup.classList.toggle('active', !loginActive);
    panelLogin.hidden = !loginActive;
    panelSignup.hidden = loginActive;
    tabLogin.setAttribute('aria-selected', String(loginActive));
    tabSignup.setAttribute('aria-selected', String(!loginActive));
  }
  tabLogin.addEventListener('click', ()=> setTab('login'));
  tabSignup.addEventListener('click', ()=> setTab('signup'));

  // Mock submit handlers (replace with Supabase auth)
  card.querySelector('#form-login').addEventListener('submit', (e)=>{
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    setUser({ authenticated:true, isPro:false, email, name: email.split('@')[0] });
    navigate('/');
  });
  card.querySelector('#form-signup').addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    setUser({ authenticated:true, isPro:false, email, name });
    navigate('/');
  });
  card.querySelector('#google').addEventListener('click', ()=>{
    // placeholder for Supabase OAuth
    setUser({ authenticated:true, isPro:false, name:'Google User', email:'google@user' });
    navigate('/');
  });
  card.querySelector('#apple').addEventListener('click', ()=>{
    setUser({ authenticated:true, isPro:false, name:'Apple User', email:'apple@user' });
    navigate('/');
  });

  wrap.appendChild(card);
  return wrap;
}