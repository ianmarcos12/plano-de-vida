/* Biblioteca de exercícios do Plano de Vida.
   Ângulos em graus. Pernas e braços: 0 = para baixo, positivo = para frente. Tronco: 0 = em pé, positivo = inclinado para frente.
   th = coxa, sh = canela, ft = pé, ua = braço, fa = antebraço, [esquerdo, direito]. hd = cabeça olhando para cima (compensação). */
window.EXERCICIOS = [
 { id: "caminhada", nome: "Caminhada na esteira", curto: "Caminhada", tipo: "cardio", grupo: "Cardio", icone: "🚶", clip: "andar", esteira: true, beltSpeed: .55, period: 1.2,
   musc: ["coxas", "panturrilhas", "gluteos"],
   passos: [["Postura alta", "Olhe para frente e solte os ombros. Não se apoie no corrimão."], ["Passo firme", "Pise com o calcanhar e empurre com a ponta do pé."], ["Braços soltos", "Balance os braços junto com as pernas, de lados opostos."]],
   erros: ["Segurar com força no corrimão", "Inclinar o corpo para frente"], facil: "Menos velocidade e sem inclinação.", dificil: "Inclinação de 5% a 8%.", dose: "30 a 40 min, ritmo em que dá para conversar." },
 { id: "trote", nome: "Trote leve", curto: "Trote", tipo: "cardio", grupo: "Cardio", icone: "🏃", clip: "trotar", esteira: true, beltSpeed: 1.1, period: .75,
   musc: ["coxas", "panturrilhas", "gluteos", "core"],
   passos: [["Passos curtos", "Pise por baixo do corpo, sem esticar a perna na frente."], ["Cotovelos dobrados", "Braços a 90°, ombros soltos."], ["Respire no ritmo", "Se faltar ar, volte a caminhar sem parar a esteira."]],
   erros: ["Passada longa que trava o joelho", "Pisar com muita força"], facil: "Trote de 30 segundos e caminhada de 2 min.", dificil: "Trote de 3 min e caminhada de 1 min.", dose: "Intervalos: trote + caminhada, conforme a fase." },
 { id: "agacha", nome: "Agachamento", curto: "Agachamento", tipo: "forca", grupo: "Pernas", icone: "🦵", ancora: "foot_l", period: 3.2,
   musc: ["coxas", "gluteos", "core"],
   A: { tr: 2, th: [0, 0], sh: [0, 0], ft: [90, 90], ua: [8, 8], fa: [18, 18], hd: 0 },
   B: { tr: 40, th: [82, 82], sh: [-18, -18], ft: [90, 90], ua: [86, 86], fa: [90, 90], hd: 14 },
   passos: [["Pés abertos", "Na largura dos ombros, pontas levemente para fora."], ["Sente para trás", "Como se fosse sentar numa cadeira. Joelhos seguem a direção dos pés."], ["Suba empurrando o chão", "Costas retas, calcanhar no chão o tempo todo."]],
   erros: ["Joelhos fechando para dentro", "Calcanhar saindo do chão", "Costas arredondadas"], facil: "Agache até encostar numa cadeira e levante.", dificil: "Com uma mochila com peso nos braços.", dose: "2 × 12 → 3 × 12 com mochila." },
 { id: "afundo", nome: "Afundo", curto: "Afundo", tipo: "forca", grupo: "Pernas", icone: "🧎", ancora: "foot_l", period: 3.4,
   musc: ["coxas", "gluteos", "panturrilhas"],
   A: { tr: 2, th: [2, -2], sh: [0, -3], ft: [90, 90], ua: [8, -8], fa: [18, -18], hd: 0 },
   B: { tr: 4, th: [86, -6], sh: [0, -98], ft: [90, 22], ua: [22, -22], fa: [50, -25], hd: 4 },
   passos: [["Passo largo", "Dê um passo à frente e mantenha o tronco reto."], ["Desça reto", "Os dois joelhos formam cerca de 90°."], ["Empurre para subir", "Joelho da frente alinhado ao pé. Troque a perna."]],
   erros: ["Passo curto demais", "Joelho da frente passando muito da ponta do pé"], facil: "Apoie a mão numa parede e desça menos.", dificil: "Com mochila nas costas.", dose: "2 × 8 por perna → 3 × 10." },
 { id: "ponte", nome: "Ponte de glúteo", curto: "Ponte", tipo: "forca", grupo: "Glúteos", icone: "🌉", ancora: "foot_l", period: 3.0,
   musc: ["gluteos", "coxas", "core"],
   A: { tr: -90, th: [145, 145], sh: [35, 35], ft: [90, 90], ua: [88, 88], fa: [88, 88], hd: 0 },
   B: { tr: -112, th: [112, 112], sh: [40, 40], ft: [90, 90], ua: [88, 88], fa: [88, 88], hd: 0 },
   passos: [["Deite de barriga para cima", "Joelhos dobrados e pés apoiados no chão."], ["Suba o quadril", "Aperte o glúteo até formar uma linha do ombro ao joelho."], ["Desça devagar", "Sem relaxar de vez no chão entre uma repetição e outra."]],
   erros: ["Arquear demais a lombar para subir", "Subir só com a força da coxa"], facil: "Suba menos e segure 1 segundo.", dificil: "Uma perna só.", dose: "2 × 15 → 3 × 15 com pausa de 2 s no alto." },
 { id: "remada", nome: "Remada com mochila", curto: "Remada", tipo: "forca", grupo: "Costas", icone: "🎒", ancora: "foot_l", period: 3.0,
   musc: ["costas", "bracos", "ombros"],
   A: { tr: 62, th: [22, 22], sh: [-8, -8], ft: [90, 90], ua: [4, 4], fa: [8, 8], hd: 35 },
   B: { tr: 62, th: [22, 22], sh: [-8, -8], ft: [90, 90], ua: [-72, -72], fa: [-8, -8], hd: 35 },
   passos: [["Incline o tronco", "Joelhos levemente dobrados, quadril para trás e coluna reta."], ["Segure a mochila", "Braços soltos para baixo, mochila com peso."], ["Puxe para o quadril", "Cotovelos para trás, juntando as escápulas. Desça devagar."]],
   erros: ["Arredondar a coluna", "Subir o tronco para puxar"], facil: "Apoie uma mão na cadeira e faça um braço de cada vez.", dificil: "Mochila mais pesada.", dose: "2 × 10 leve → 3 × 12 com 5 kg." },
 { id: "flexao", nome: "Flexão", curto: "Flexão", tipo: "forca", grupo: "Peito", icone: "💪", ancora: "ball_l", period: 3.0, maoPlana: true,
   musc: ["peito", "ombros", "bracos", "core"],
   A: { tr: 73, th: [-73, -73], sh: [-73, -73], ft: [10, 10], ua: [0, 0], fa: [0, 0], hd: 50 },
   B: { tr: 80.7, th: [-80.7, -80.7], sh: [-80.7, -80.7], ft: [10, 10], ua: [-60, -60], fa: [20, 20], hd: 50 },
   passos: [["Mãos no chão", "Um pouco mais largas que os ombros. Corpo em linha reta."], ["Desça controlando", "Cotovelos a cerca de 45° do corpo."], ["Empurre o chão", "Para facilitar, apoie as mãos numa cadeira ou os joelhos no chão."]],
   erros: ["Quadril caindo ou subindo demais", "Cotovelos abertos para os lados"], facil: "Mãos na parede ou numa cadeira.", dificil: "Pés elevados numa cadeira.", dose: "2 × 8 inclinada → 3 × 8 no chão." },
 { id: "prancha", nome: "Prancha", curto: "Prancha", tipo: "tempo", grupo: "Abdômen", icone: "🧘", ancora: "ball_l", period: 4.0, maoPlana: true,
   musc: ["core", "ombros", "gluteos"],
   A: { tr: 85, th: [-85, -85], sh: [-85, -85], ft: [10, 10], ua: [0, 0], fa: [90, 90], hd: 50 },
   B: { tr: 85.8, th: [-85.8, -85.8], sh: [-85.8, -85.8], ft: [10, 10], ua: [0, 0], fa: [90, 90], hd: 50 },
   passos: [["Antebraços no chão", "Cotovelos embaixo dos ombros."], ["Corpo em linha", "Da cabeça aos calcanhares, abdômen firme."], ["Respire normal", "Não prenda o ar. Pare se a lombar doer."]],
   erros: ["Quadril alto demais", "Lombar caída", "Prender a respiração"], facil: "Apoie os joelhos no chão.", dificil: "Levante uma perna de cada vez.", dose: "3 × 20 s → 3 × 45 s." },
 { id: "abdominal", nome: "Abdominal", curto: "Abdominal", tipo: "forca", grupo: "Abdômen", icone: "🔥", ancora: "foot_l", period: 2.6,
   musc: ["core"],
   A: { tr: -90, th: [145, 145], sh: [35, 35], ft: [90, 90], ua: [86, 86], fa: [86, 86], hd: 0 },
   B: { tr: -55, th: [145, 145], sh: [35, 35], ft: [90, 90], ua: [70, 70], fa: [70, 70], hd: 0 },
   passos: [["Deitado, joelhos dobrados", "Mãos leves atrás da cabeça."], ["Suba só o tronco", "Olhe para o teto, sem puxar o pescoço."], ["Desça devagar", "Controle a descida, sem soltar o corpo."]],
   erros: ["Puxar o pescoço com as mãos", "Subir com impulso"], facil: "Suba menos e cruze os braços no peito.", dificil: "Segure 2 s no alto.", dose: "2 × 12 → 3 × 15." }
];
window.MUSCULOS = { ombros: "Ombros", peito: "Peito", costas: "Costas", bracos: "Braços", core: "Abdômen", gluteos: "Glúteos", coxas: "Coxas", panturrilhas: "Panturrilhas" };
/* Para que serve cada exercício (texto curto e direto) */
(function () {
  const bom = {
    caminhada: [["flame", "Queima gordura sem estressar o corpo"], ["heart-pulse", "Melhora o fôlego e o coração"], ["shield-check", "Quase não machuca: ótimo para começar"]],
    trote: [["flame", "Gasta mais energia do que caminhar"], ["heart-pulse", "Aumenta seu condicionamento rápido"], ["zap", "Ajuda a perder gordura da barriga"]],
    agacha: [["dumbbell", "Fortalece coxas e glúteos, os músculos maiores do corpo"], ["flame", "Gasta muita energia por repetição"], ["shield-check", "Protege joelhos e costas no dia a dia"]],
    afundo: [["dumbbell", "Trabalha cada perna separada"], ["target", "Melhora equilíbrio e firmeza"], ["flame", "Forte para glúteos e coxas"]],
    ponte: [["dumbbell", "Acorda e fortalece o glúteo"], ["shield-check", "Alivia a lombar de quem passa muito tempo sentado"], ["target", "Ajuda a firmar o quadril"]],
    remada: [["dumbbell", "Fortalece as costas e deixa os ombros mais para trás"], ["shield-check", "Melhora a postura de quem usa muito computador"], ["trending-up", "Complementa o peito: o corpo fica equilibrado"]],
    flexao: [["dumbbell", "Peito, ombros e braço em um só movimento"], ["target", "Também trabalha o abdômen para manter o corpo reto"], ["trending-up", "Fácil de progredir: parede, cadeira, chão"]],
    prancha: [["target", "Firma a barriga e o tronco todo"], ["shield-check", "Protege a coluna"], ["timer", "Pouco tempo, muito resultado"]],
    abdominal: [["target", "Fortalece a parte da frente da barriga"], ["dumbbell", "Ajuda a definir quando a gordura baixar"], ["shield-check", "Dá firmeza ao tronco"]]
  };
  window.EXERCICIOS.forEach(e => { e.bom = bom[e.id] || []; });
})();
