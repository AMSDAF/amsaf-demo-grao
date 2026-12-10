import { seta } from '../lib/html.mjs';
import { fotos } from '../data/fotos.mjs';

const autores = {};
for (const f of Object.values(fotos)) (autores[f.autor] ??= []).push(f);
const lista = Object.entries(autores).sort((a, b) => b[1].length - a[1].length);

const creditos = `
<section class="texto">
  <h1>Créditos</h1>
  <p>A Grão &amp; Afeto é uma cafeteria fictícia, criada pela <a href="https://amsaf.com.br" rel="noopener">AMSAF</a> para demonstrar o serviço de site comercial. Nomes, produtos, preços, sítios, bilhetes, endereço e contatos são inventados.</p>
  <h2>Fotografias</h2>
  <p>Todas vêm do Unsplash, sob a <a href="https://unsplash.com/license" rel="noopener">Licença Unsplash</a>, que permite uso comercial. Receberam recorte e um leve ajuste de cor. Os fotógrafos e as pessoas retratadas não têm relação com este projeto.</p>
  <ul class="autores">${lista.map(([a, l]) => `<li><a href="https://unsplash.com/@${a}" rel="noopener">@${a}</a> <span>${l.map((f, i) => `<a href="https://unsplash.com/photos/${f.pagina}" rel="noopener" aria-label="Foto ${i + 1} de ${a}">${i + 1}</a>`).join(' ')}</span></li>`).join('')}</ul>
  <h2>Fontes</h2>
  <p>Calistoga, da Sorkin Type, e Alegreya Sans, da Huerta Tipográfica. Ambas sob a SIL Open Font License 1.1. O texto da licença está em <a href="/licencas.txt">licencas.txt</a>.</p>
</section>`;

const erro = `
<section class="texto"><h1>Essa mesa não existe.</h1><p>A página mudou de lugar ou nunca esteve aqui. O café continua no mesmo endereço.</p><div class="acoes"><a class="botao" href="/">Voltar ao início</a><a class="ligacao" href="/cardapio/">Ver o cardápio ${seta}</a></div></section>`;

export default [
  { caminho: '/creditos/', titulo: 'Créditos', descricao: 'Créditos e licenças do site demonstrativo Grão & Afeto.', corpo: creditos, classe: 'p-texto' },
  { caminho: '/404', arquivo: '404.html', titulo: 'Página não encontrada', descricao: 'Página não encontrada.', corpo: erro, classe: 'p-texto' },
];
