// Execute "node gerar.cjs" após editar o projeto. Os dois arquivos de saída
// são independentes, com fontes, imagens, música e textos incluídos.
const fs = require('node:fs');
const path = require('node:path');
const ler = nome => fs.readFileSync(path.join(__dirname, nome), 'utf8');
const gravar = (nome,dados) => fs.writeFileSync(path.join(__dirname,nome), dados);
function incluir(nome) {
  const tipos = {'.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.ttf':'font/ttf','.mp3':'audio/mpeg'};
  const tipo = tipos[path.extname(nome).toLowerCase()];
  if (!tipo) throw new Error('Verifique a extensão do arquivo ' + nome);
  return 'data:' + tipo + ';base64,' + fs.readFileSync(path.join(__dirname,nome)).toString('base64');
}

const licencas = ['caveat','cormorant-garamond','dm-sans']
  .map(fonte => ler('assets/'+fonte+'-OFL.txt')).join('\n');
const estilo = ler('estilo.css').replace(/url\((assets\/[^)]+)\)/g, (_, arq) => 'url('+incluir(arq)+')');
const historia = require('./historia.js');
historia.fotos = historia.fotos.map(nome => nome ? incluir(nome) : '');
const jsonSeguro = obj => JSON.stringify(obj).replaceAll('<','\\u003c');
const js = ler('site.js').replace('"assets/album.png"', () => JSON.stringify(incluir('assets/album.png')));
const modelo = ler('index.html')
  .replace('<link rel="stylesheet" href="estilo.css">', () => '<style>/*\n'+licencas+'\n*/\n'+estilo+'</style>')
  .replace(/<script defer[^>]*><\/script>/g, '')
  .replace('assets/luar.mp3', incluir('assets/luar.mp3'))
  .replace('</body>', () => '<script>const historia = __DADOS_DO_ALBUM__;\n'+js+'\n</script>\n</body>');
gravar('Para-Carina-V3.html',modelo.replace('__DADOS_DO_ALBUM__',()=>jsonSeguro(historia)));
const editor = ler('editor-base.html')
  .replace('/*DADOS*/null',()=>jsonSeguro(historia))
  .replace('/*MODELO*/null',()=>jsonSeguro(modelo));
gravar('Montar-Album-V3.html',editor);
console.log('Prontos: Para-Carina-V3.html e Montar-Album-V3.html');
