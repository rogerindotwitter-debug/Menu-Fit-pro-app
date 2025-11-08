import { Router } from './router.js';
import { onUserChange, state } from './state.js';
import { Header } from './components/header.js';
import { HomePage } from './pages/home.js';
import { CategoryPage } from './pages/category.js';
import { BonusLanding } from './pages/bonusLanding.js';
import { ExercisePage } from './pages/exercisePage.js';
import { AuthPage } from './pages/auth.js';
import { CheckoutPage } from './pages/checkout.js';

import { categories } from './data.js';

const appRoot = document.getElementById('app');
const router = new Router();

function render(pageEl){
  appRoot.innerHTML = '';
  const header = Header({ onNavigate: navigate });
  appRoot.appendChild(header);
  appRoot.appendChild(pageEl);
}

function navigate(path){
  router.navigate(path);
}

router.register('/', ()=>{
  render(HomePage({ navigate }));
});

for(const cat of categories){
  router.register(cat.path, ()=>{
    render(CategoryPage({
      key: cat.key,
      title: `Alimentos Ricos em ${cat.name}`,
      free: !!cat.free,
      navigate
    }));
  });
}

router.register('/bonus', ()=>{
  render(BonusLanding({ navigate }));
});
router.register('/bonus/burn', ()=>{
  render(ExercisePage({ key:'burn', title:'Exercícios para Queimar Calorias', navigate }));
});
router.register('/bonus/flex', ()=>{
  render(ExercisePage({ key:'flex', title:'Exercícios de Flexibilidade', navigate }));
});
router.register('/bonus/cardio', ()=>{
  render(ExercisePage({ key:'cardio', title:'Melhores Cardios', navigate }));
});

router.register('/auth', ()=>{
  render(AuthPage({ navigate }));
});

router.register('/checkout', ()=>{
  render(CheckoutPage({ navigate }));
});

router.setNotFound(()=>{
  navigate('/');
});

onUserChange(()=> router.resolve());

window.addEventListener('DOMContentLoaded', ()=> {
  if(!location.hash) location.hash = '#/';
  router.resolve();
});

