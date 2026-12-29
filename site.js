// Os textos ficam em historia.js. Aqui montamos a página e as interações.
const buscar = seletor => document.querySelector(seletor);
const secoes = [...document.querySelectorAll("main section")];
const menosMovimento = matchMedia("(prefers-reduced-motion: reduce)");
let pagina = 0;

document.title = "Para " + historia.para + " • Com amor, " + historia.de;
buscar("#iniciais span:first-child").textContent = historia.de[0];
buscar("#iniciais span:last-child").textContent = historia.para[0];
buscar("#nome span").textContent = historia.para;
buscar("#verso").textContent = historia.verso;
buscar("#dedicatoria").textContent = historia.final;
document.querySelectorAll(".autor").forEach(el => el.textContent = historia.de);
for (const trecho of historia.carta) {
  const p = document.createElement("p");
  p.textContent = trecho;
  buscar("#paragrafos").append(p);
}

// Navegação sem recarregar a página, para manter a música tocando.
const barras = ["Capa", "Carta", "Álbum", "Memória", "Quebra-cabeça", "Declaração"].map((nome, indice) => {
  const botao = document.createElement("button");
  botao.setAttribute("aria-label", nome);
  botao.title = nome;
  botao.onclick = () => mostrar(indice);
  buscar("#barras").append(botao);
  return botao;
});

function mostrar(indice, moverFoco = true) {
  pagina = (indice + secoes.length) % secoes.length;
  secoes.forEach((secao, i) => {
    secao.hidden = i !== pagina;
    barras[i].setAttribute("aria-current", String(i === pagina));
  });
  document.body.classList.toggle("lendo", pagina > 0);
  buscar("#atual").textContent = String(pagina + 1).padStart(2, "0");
  if (moverFoco) {
    window.scrollTo(0, 0);
    secoes[pagina].querySelector("h1,h2").focus({preventScroll:true});
  }
}
buscar("#iniciais").onclick = () => mostrar(0);
buscar("#voltar").onclick = () => mostrar(pagina - 1);
document.querySelectorAll("#avancar,.proxima").forEach(el => {
  el.onclick = () => mostrar(pagina + 1);
});
document.addEventListener("keydown", evento => {
  if (buscar("#janela").open) return;
  if (evento.altKey || evento.metaKey || evento.ctrlKey) return;
  if (evento.key === "ArrowRight") mostrar(pagina + 1);
  if (evento.key === "ArrowLeft") mostrar(pagina - 1);
});
mostrar(0, false);

// A música só começa com um gesto da pessoa.
const trilha = buscar("#trilha");
const musica = buscar("#musica");
trilha.volume = .68;
musica.onclick = async () => {
  if (!trilha.paused) return trilha.pause();
  try {
    await trilha.play();
  } catch {
    buscar("#rotulo").textContent = "Tentar de novo";
  }
};
function atualizarSom() {
  musica.setAttribute("aria-pressed", String(!trilha.paused));
  buscar("#rotulo").textContent = trilha.paused ? "Tocar música" : "Pausar música";
}
trilha.onplaying = trilha.onpause = atualizarSom;

const tela = buscar("#tela");
if (document.fullscreenEnabled) {
  tela.hidden = false;
  tela.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      tela.hidden = true;
    }
  };
  document.onfullscreenchange = () => {
    const cheia = Boolean(document.fullscreenElement);
    tela.title = cheia ? "Sair da tela cheia" : "Tela cheia";
    tela.setAttribute("aria-label", tela.title);
    tela.querySelector("path").setAttribute("d", cheia ?
      "M9 4v5H4m16 0h-5V4M4 15h5v5m6 0v-5h5" :
      "M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5");
  };
}

// Cada ponto coincide com uma das curvas da constelação no HTML.
const pontos = [[29,35],[97,18],[163,38],[234,19],[302,35],[371,19],
                [371,90],[302,104],[234,85],[163,103],[97,82],[29,100]];
buscar("#estrelas polyline").setAttribute("points",pontos.map(p=>p.join(",")).join(" "));
pontos.forEach(([x,y], indice) => {
  const estrela = document.createElement("button");
  estrela.className = "estrela";
  estrela.style.left = x / 400 * 100 + "%";
  estrela.style.top = y / 120 * 100 + "%";
  estrela.setAttribute("aria-label", "Bilhete " + (indice + 1));
  estrela.setAttribute("aria-pressed", "false");
  estrela.innerHTML = '<svg aria-hidden="true"><use href="#brilho"/></svg>';
  estrela.onclick = () => verFoto(indice);
  buscar("#estrelas").append(estrela);
});

// Detalhes do céu e das pétalas.
const ceu = buscar("#ceu");
if (!menosMovimento.matches) {
  for (let i = 0; i < 85; i++) {
    const luz = document.createElement("i");
    if (i < 70) {
      luz.style.left = Math.random() * 95 + "%";
      luz.style.top = Math.random() * 46 + "%";
      luz.style.width = luz.style.height = (1 + Math.random() * 1.8) + "px";
      luz.style.animationDuration = (1 + Math.random() * 3) + "s";
    } else {
      luz.className = "petala";
      luz.style.left = (15 + Math.random() * 115) + "%";
      luz.style.animationDuration = (13 + Math.random() * 16) + "s";
    }
    luz.style.animationDelay = -Math.random() * 25 + "s";
    ceu.append(luz);
  }
}

buscar("#pedido").onclick = () => {
  buscar("#recado").textContent = historia.pedido;
  if (menosMovimento.matches || !ceu.animate || ceu.querySelector(".meteoro")) return;
  for (let i = 0; i < 22; i++) {
    const risco = document.createElement("div");
    risco.className = "meteoro";
    risco.style.cssText = "position:absolute;width:140px;height:2px;background:linear-gradient(90deg,transparent,#ffe4d3);filter:drop-shadow(0 0 5px pink);opacity:0";
    risco.style.left = Math.random() * 120 + "%";
    risco.style.top = (Math.random() * 60 - 12) + "%";
    ceu.append(risco);
    const queda = risco.animate([
      {transform:"rotate(150deg)", opacity:0},
      {opacity:1, offset:.3},
      {transform:"translate(-65vw,37.5vw) rotate(150deg)", opacity:0}
    ], {duration:1200 + Math.random() * 950, delay:Math.random() * 2650});
    queda.onfinish = () => risco.remove();
  }
};

// Álbum. Os espaços sem fotos usam as ilustrações de assets/album.png.
const imagens = historia.fotos;
const arte = "assets/album.png";
function retrato(elemento, indice, inteira = false) {
  const foto = imagens[indice];
  const giro = foto ? historia.giros[indice] || 0 : 0;
  elemento.style.rotate = giro + 'deg';
  inteira = inteira || historia.inteiras[indice];
  const posicao = inteira ? 'center' : '50% ' + (historia.alturas[indice] ?? 50) + '%';
  elemento.style.backgroundImage = 'url(' + JSON.stringify(foto || arte) + ')';
  elemento.style.backgroundSize = foto ? (inteira ? 'contain' : 'cover') : '300% 200%';
  elemento.style.backgroundPosition = foto ? posicao :
    (indice % 5 % 3 * 50) + '% ' + Math.floor(indice % 5 / 3) * 100 + '%';
}
const visitadas = new Set();
const segredoAlbum = buscar('#mensagem-oculta');
let atual = 0;
function verFoto(indice) {
  atual = (indice + imagens.length) % imagens.length;
  visitadas.add(atual);
  const completa = visitadas.size === imagens.length;
  segredoAlbum.hidden = !completa;
  buscar('.dica').textContent = completa ? 'Você acendeu todas as estrelas. ♡' :
    'Toque nas estrelas pra revelar um segredo. ' + visitadas.size + ' de ' + imagens.length;
  const imagem = buscar("#ampliar .imagem");
  retrato(imagem, atual);
  if (!menosMovimento.matches && imagem.animate) {
    imagem.animate([{opacity:.45},{opacity:1}],{duration:420});
  }
  buscar("#legenda").textContent = historia.legendas[atual];
  buscar("#bilhete").textContent = historia.bilhetes[atual];
  buscar("#contador-foto").textContent = (atual+1) + ' / ' + imagens.length;
  document.querySelectorAll('.estrela').forEach((botao, i) => {
    botao.setAttribute('aria-pressed', String(i === atual));
    if (i === atual) botao.classList.add('lida');
  });
}
buscar('#anterior-foto').onclick = () => verFoto(atual - 1);
buscar('#proxima-foto').onclick = () => verFoto(atual + 1);
verFoto(0);

const janela = buscar('#janela');
buscar('#fechar').onclick = () => janela.close();
janela.onclick = e => { if (e.target === janela) janela.close(); };
function abrirJanela(carta) {
  buscar('#mosaico').hidden = true;
  buscar('#foto-inteira').hidden = carta;
  buscar('#janela article').hidden = !carta;
  if (!carta) retrato(buscar('#foto-inteira'), atual, true);
  janela.showModal();
}
buscar('#ampliar').onclick = () => abrirJanela(false);

// Os jogos são opcionais. A carta final sempre fica disponível.
const vitorias = new Set();
// A sexta ilustração é o envelope que guarda o bilhete dos jogos.
const envelope = buscar('#abrir-segredo .imagem');
envelope.style.backgroundImage = 'url('+JSON.stringify(arte)+')';
envelope.style.backgroundSize = '300% 200%';
envelope.style.backgroundPosition = '100% 100%';
buscar('#segredo').textContent = historia.segredo;
function atualizarPremio() {
  const ganhou = vitorias.size === 2;
  buscar('#premio').textContent = ganhou ? "Abrir o bilhete secreto" : "Um bilhete secreto";
  buscar('#condicao').textContent = ganhou ? "É só seu. ♡" :
    "Complete os dois jogos pra abrir. " + vitorias.size + " de 2";
  buscar('#abrir-segredo').onclick = () => {
    if (ganhou) abrirJanela(true);
    else mostrar(vitorias.has('pares') ? 4 : 3);
  };
}
atualizarPremio();
function vencer(jogo) {
  vitorias.add(jogo);
  atualizarPremio();
  const seguir = buscar(jogo === 'pares' ? '#memoria .proxima' : '#quebra .proxima');
  seguir.firstChild.textContent = vitorias.size === 2 ? 'Ver minha surpresa' :
    jogo === 'pares' ? 'Próximo jogo' : 'Uma última coisa';
  seguir.onclick = () => mostrar(vitorias.size === 2 ? 5 : jogo === 'pares' ? 4 : 5);
  if (vitorias.size === 2) {
    document.querySelectorAll('.jogo .proxima').forEach(b => {
      b.firstChild.textContent = 'Ver minha surpresa';
      b.onclick = () => mostrar(5);
    });
  }
}
function misturar(lista) {
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return lista;
}

// Jogo da memória
let pausa;
function prepararPares() {
  clearTimeout(pausa);
  const mesa = buscar('#pares');
  mesa.replaceChildren();
  let primeira = null, ocupado = false, pares = 0, tentativas = 0;
  function placar() {
    buscar('#pontos').textContent = pares === 4 ? 'Achei meu par. É você! ♡' :
      pares + '/4 pares · ' + tentativas + (tentativas === 1 ? ' jogada' : ' jogadas');
  }
  placar();
  misturar([0,1,2,3,0,1,2,3]).forEach((indice, i) => {
    const carta = document.createElement('button');
    carta.innerHTML = '<span class="costas"><svg><use href="#coracao"/></svg></span><span class="imagem"></span>';
    const frente = carta.lastElementChild;
    retrato(frente, indice);
    frente.textContent = ['I','II','III','IV'][indice];
    carta.dataset.par = indice;
    function virar(aberta) {
      carta.classList.toggle('virada', aberta);
      carta.setAttribute('aria-label','Carta '+(i+1)+(aberta ? ', foto '+(indice+1) : ', fechada'));
    }
    virar(false);
    carta.onclick = () => {
      if (ocupado || carta.classList.contains('virada')) return;
      virar(true);
      if (!primeira) { primeira = {carta,virar}; return; }
      tentativas++;
      if (primeira.carta.dataset.par === carta.dataset.par) {
        pares++;
        primeira.carta.disabled = carta.disabled = true;
        primeira = null;
        if (pares === 4) vencer('pares');
      } else {
        ocupado = true;
        pausa = setTimeout(() => {
          primeira.virar(false);
          virar(false);
          ocupado = false;
          primeira = null;
        }, 950);
      }
      placar();
    };
    mesa.append(carta);
  });
}
buscar('#embaralhar').onclick = prepararPares;
prepararPares();

// Quebra-cabeça com trocas livres. Usa a última foto escolhida.
const fotoPuzzle = imagens.length-1;
const desenho = fotoPuzzle < 0 ? 4 : fotoPuzzle;
const tabuleiro = buscar('#pecas');
let selecionada = null;
const ordem = misturar([0,1,2,3,4,5,6,7,8]);
if (ordem.every((n,i) => n === i)) ordem.reverse();
function pintarPecas() {
  const acertos = ordem.filter((n,i) => n === i).length;
  const pronto = acertos === 9;
  tabuleiro.classList.toggle('resolvido',pronto);
  buscar('#montagem').textContent = pronto ? 'Juntinhos outra vez! ♡' : acertos + '/9 no lugar';
  [...tabuleiro.children].forEach((botao, i) => {
    const n = ordem[i];
    const parte = botao.firstElementChild;
    retrato(parte, desenho);
    parte.style.left = -(n % 3) * 100 + '%';
    parte.style.top = -Math.floor(n / 3) * 100 + '%';
    botao.lastElementChild.textContent = n+1;
    botao.setAttribute('aria-label','Posição '+(i+1)+', peça '+(n+1));
    botao.setAttribute('aria-pressed', String(i === selecionada));
    botao.disabled = pronto;
  });
  if (pronto) {
    buscar('#dica').hidden = true;
    vencer('pecas');
  }
}
ordem.forEach((_, i) => {
  const botao = document.createElement('button');
  botao.innerHTML = '<span class="imagem"></span><small></small>';
  botao.onclick = () => {
    if (selecionada === null) selecionada = i;
    else {
      [ordem[i], ordem[selecionada]] = [ordem[selecionada], ordem[i]];
      selecionada = null;
    }
    pintarPecas();
  };
  tabuleiro.append(botao);
});
buscar('#dica').onclick = function () {
  const ativo = tabuleiro.classList.toggle('numerado');
  this.setAttribute('aria-pressed',String(ativo));
  this.textContent = ativo ? 'Ocultar números' : 'Mostrar números';
};
pintarPecas();


// As legendas das fotos também formam uma declaração.
const letras = historia.legendas.map(texto => Array.from(texto.trim())[0]?.toUpperCase() || '♡');
const frase = letras.join('');
buscar('#iniciais-fotos').textContent = frase === 'EUTEAMOMUITO' ? 'Eu te amo muito' : letras.join(' ');
if (frase !== 'EUTEAMOMUITO') buscar('#mosaico p:last-child').textContent = 'Doze lembranças de nós dois. ♡';
segredoAlbum.onclick = () => {
  buscar('#foto-inteira').hidden = true;
  buscar('#janela article').hidden = true;
  buscar('#mosaico').hidden = false;
  const grade = buscar('#miniaturas');
  grade.replaceChildren();
  letras.forEach((letra,i) => {
    const quadro = document.createElement('div');
    quadro.innerHTML = '<span class="imagem"></span><b></b>';
    quadro.lastElementChild.textContent = letra;
    quadro.style.animationDelay = (i * .105) + 's';
    retrato(quadro.firstElementChild,i);
    grade.append(quadro);
  });
  janela.showModal();
};

// Deslize a polaroide para passar as fotos.
let inicio = null;
const papel = buscar('.polaroide');
papel.addEventListener('touchstart', e => {
  inicio = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
papel.addEventListener('touchend', e => {
  if (!inicio || !e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - inicio.clientX;
  const dy = e.changedTouches[0].clientY - inicio.clientY;
  inicio = null;
  if (Math.abs(dx)>40 && Math.abs(dx)>Math.abs(dy)*1.3) {
    if(e.cancelable) e.preventDefault();
    verFoto(atual+(dx<0 ? 1 : -1));
  }
}, {passive:false});
