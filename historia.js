// Edite os textos entre aspas. As letras iniciais das legendas escondem uma frase.
const historia = {
  para: "Carina",
  de: "Cauã",
  verso: "Você é meu céu, minha terra, meu lar.",
  carta: [
    "Eu abri o computador pra te mandar um “tô com saudade”. Só que a saudade era um pouquinho maior que a mensagem. Aí eu fiz esse céu.",
    "Fui escolher uma foto nossa e me perdi na galeria. Parei naquela em que a gente tá com a cara toda pintada. Depois na do sushi. Quando vi, eu tava aqui, sozinho, sorrindo pra tela igual a um bobo.",
    "Escolhi doze. Em cada uma, escrevi uma coisa que eu queria te dizer de pertinho. Então chega mais, meu amor. Hoje eu vou matar um pouquinho da saudade com você."
  ],
  fotos: Array.from({length:12}, (_, i) => "assets/fotos/" + String(i+1).padStart(2,"0") + ".webp"),
  // Rotação apenas na tela, em graus. A posição vertical define o recorte no quadrado.
  inteiras: [false,false,false,false,false,false,true,false,false,false,false,false],
  giros: [0,0,0,0,-90,0,0,0,90,90,-90,0],
  alturas: [39,30,25,7,50,0,48,50,50,50,50,22],
  legendas: [
    "Esse abraço", "Um par de palhaços", "Te encontrei no espelho", "Eu, você e o sushi",
    "A gente, bem de perto", "Minha parte favorita", "O filtro e o beijo", "Meu sinal de positivo",
    "Um sorriso desses", "Impossível ficar sério", "Te dou mais um", "O brilho daquela noite"
  ],
  bilhetes: [
    "Olha a sua mão no meu peito. É bem aí que dá aquele apertinho quando eu tô com saudade de você.",
    "Eu ia escrever uma coisa muito profunda aqui, mas olha a nossa cara, Carina. KKKKK. Que sorte a minha ter com quem ser tão bobo.",
    "Se eu passasse por esse espelho sozinho, nem ia parar. Com você ali, dá vontade de tirar a foto e guardar pra vida toda.",
    "Se você me perguntar como é uma noite perfeita, eu te mostro essa foto. A gente juntinho, uma bandeja de sushi e eu com esse sorrisinho de quem já tem tudo.",
    "A foto veio até de lado. Dei um jeito de virar. Agora, separar essas duas bochechas aí já é pedir demais.",
    "Nessa aqui eu tentei fazer pose de sério. Mas é só você encostar a cabeça em mim desse jeitinho que eu me derreto todo.",
    "Na primeira foto a gente inventa moda. Na segunda eu já tô te enchendo de beijo. Um resumo bem honesto de como é namorar comigo.",
    "Você fez biquinho pra câmera e eu mandei um joinha. Ainda bem que eu sei escrever, porque fazendo pose romântica eu deixo a desejar.",
    "Fiquei um tempão olhando o reflexo das luzinhas nos seus óculos. Aí reparei no seu sorriso e esqueci o que ia escrever.",
    "A gente apertou tanto uma bochecha na outra que quase virou uma pessoa só. E ainda assim eu olho pra essa foto e queria chegar mais perto.",
    "Eu queria que desse pra apertar essa foto e sair daí pra te dar outro beijo. Ainda não aprendi a programar essa parte.",
    "26 de dezembro, 22h17. Tinha uma árvore enorme acesa na praia e o que eu mais gosto nessa foto é a sua cabecinha encostada em mim."
  ],
  final: "De todas as coisas que eu já fiz com essas mãos, a minha favorita ainda é segurar a sua.",
  pedido: "Eu pedi mais uma vida. Só pra ter tempo de te conhecer de novo.",
  segredo: "Lembra da foto na praia, debaixo da árvore iluminada? Queria voltar ali por um minutinho. Dessa vez eu ia virar pro seu lado, te dar um beijo na testa e dizer que, entre todos os lugares que eu ainda quero conhecer, o meu preferido já é do seu lado.\n\nQuando a gente se encontrar, me abraça e fala baixinho “vi todas as estrelas”. Vou saber que esse é o abraço que eu tava esperando enquanto escrevia pra você."
};
if (typeof module !== 'undefined') module.exports = historia;
