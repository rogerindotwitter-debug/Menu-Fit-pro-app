export const categories = [
  { key:'proteins', name:'Proteínas', path:'/proteinas', icon:'icon_protein.png', free:true },
  { key:'fiber', name:'Fibras', path:'/fibras', icon:'icon_fiber.png', free:false },
  { key:'carbs', name:'Carboidratos', path:'/carboidratos', icon:'icon_carbs.png', free:false },
  { key:'fats', name:'Gorduras Boas', path:'/gorduras', icon:'icon_fat.png', free:false },
];

export const foods = {
  proteins: [
    { name:'Frango (peito)', portion:'100 g cozido', nutrient:31, calories:165, img:'food_chicken.png' },
    { name:'Salmão', portion:'100 g', nutrient:25, calories:208, img:'food_salmon.png' },
    { name:'Ovos', portion:'2 unidades', nutrient:13, calories:155, img:'food_eggs.png' },
    { name:'Iogurte Grego', portion:'170 g', nutrient:17, calories:100, img:'food_yogurt.png' },
    { name:'Lentilhas', portion:'100 g cozidas', nutrient:9, calories:116, img:'food_lentils.png' }
  ],
  fiber: [
    { name:'Aveia', portion:'40 g', nutrient:4, calories:150, img:'food_oats.png' },
    { name:'Brócolis', portion:'100 g', nutrient:2.6, calories:34, img:'food_broccoli.png' },
    { name:'Maçãs', portion:'1 unidade', nutrient:4.4, calories:95, img:'food_apple.png' },
    { name:'Feijão', portion:'100 g cozido', nutrient:6.4, calories:127, img:'food_beans.png' },
    { name:'Amêndoas', portion:'28 g', nutrient:3.5, calories:164, img:'food_almonds.png' }
  ],
  carbs: [
    { name:'Batata Doce', portion:'100 g', nutrient:20, calories:86, img:'food_sweetpotato.png' },
    { name:'Arroz Integral', portion:'100 g cozido', nutrient:23, calories:111, img:'food_brownrice.png' },
    { name:'Banana', portion:'1 unidade', nutrient:23, calories:105, img:'food_banana.png' },
    { name:'Quinoa', portion:'100 g cozida', nutrient:21, calories:120, img:'food_quinoa.png' }
  ],
  fats: [
    { name:'Abacate', portion:'100 g', nutrient:15, calories:160, img:'food_avocado.png' },
    { name:'Azeite de Oliva', portion:'1 colher de sopa', nutrient:14, calories:119, img:'food_oliveoil.png' },
    { name:'Nozes', portion:'28 g', nutrient:18, calories:185, img:'food_walnuts.png' },
    { name:'Sementes de Chia', portion:'28 g', nutrient:9, calories:138, img:'food_chia.png' }
  ]
};

export const bonusNav = [
  { key:'burn', title:'Exercícios para Queimar Calorias', path:'/bonus/burn', icon:'icon_burn.png' },
  { key:'flex', title:'Exercícios de Flexibilidade', path:'/bonus/flex', icon:'icon_flex.png' },
  { key:'cardio', title:'Melhores Cardios', path:'/bonus/cardio', icon:'icon_cardio.png' }
];

export const exercises = {
  burn: [
    { name:'Burpees', level:'Intermediário', prescription:'3 séries de 12-15', visual:'ex_burpees.png', details:['Aterre suave','Mantenha o core ativo','Respire ritmado'] },
    { name:'Polichinelos', level:'Iniciante', prescription:'3 x 45s', visual:'ex_jumpingjacks.png', details:['Pés na largura dos ombros','Movimento fluido de braços'] },
    { name:'Pular Corda', level:'Intermediário', prescription:'10-15 minutos', visual:'ex_jumprope.png', details:['Saltos baixos','Postura ereta'] },
    { name:'Mountain Climbers', level:'Intermediário', prescription:'3 x 30-45s', visual:'ex_mountain.png', details:['Punhos sob ombros','Quadril estável'] }
  ],
  flex: [
    { name:'Along. Isquiotibiais', level:'Iniciante', prescription:'3 x 30s perna', visual:'ex_hamstring.png', details:['Coluna neutra','Não force dor'] },
    { name:'Gato-Vaca', level:'Iniciante', prescription:'2 x 60s', visual:'ex_catcow.png', details:['Movimento controlado','Respiração guiada'] },
    { name:'Along. Quadríceps', level:'Iniciante', prescription:'3 x 30s perna', visual:'ex_quads.png', details:['Joelhos alinhados','Apoie-se se preciso'] },
    { name:'Rotação de Torso', level:'Iniciante', prescription:'2 x 45s', visual:'ex_torso.png', details:['Rotação suave','Quadril estável'] }
  ],
  cardio: [
    { name:'Corrida HIIT', level:'Avançado', prescription:'10 x 30s forte / 60s leve', visual:'ex_hiit.png', details:['Aquecimento prévio','Controle de respiração'] },
    { name:'Ciclismo', level:'Intermediário', prescription:'30-45 min', visual:'ex_cycling.png', details:['Cadência estável','Altura do banco ajustada'] },
    { name:'Natação', level:'Intermediário', prescription:'20-30 min', visual:'ex_swim.png', details:['Técnica eficiente','Respire bilateralmente'] },
    { name:'Remo', level:'Intermediário', prescription:'15-25 min', visual:'ex_row.png', details:['Empurre com pernas','Postura neutra'] }
  ]
};