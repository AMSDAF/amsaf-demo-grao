// Produtos, descrições e preços fictícios.
// tags: sl = sem leite, sg = sem glúten, v = vegano. `par` aponta para o produto que acompanha bem.
export const categorias = [
  {
    id: 'cafes', nome: 'Cafés especiais', curto: 'Cafés', campo: 'creme', capa: 'p-cappuccino',
    frase: 'Grãos de três sítios, torrados toda terça. Pergunte o que está no moinho.',
    itens: [
      { id: 'espresso', foto: 'p-espresso', nome: 'Espresso da casa', preco: 9, desc: 'Chocolate ao leite, melaço e um finzinho de laranja.', mais: 'Uma dose de 30 ml, servida com água com gás. Se quiser mais corpo, peça ristretto.', tags: ['sl', 'sg', 'v'], par: 'cookie' },
      { id: 'coado', foto: 'p-coado', nome: 'Coado na hora', preco: 18, desc: 'Filtro de papel, 300 ml, passado na sua frente.', mais: 'Você escolhe o grão da semana e a gente passa no balcão. Rende duas xícaras pequenas, e a segunda costuma ser a melhor.', tags: ['sl', 'sg', 'v'], par: 'pao-de-queijo' },
      { id: 'cappuccino', foto: 'p-cappuccino', nome: 'Cappuccino', preco: 17, desc: 'Espresso duplo e leite vaporizado até virar veludo.', mais: 'Sem canela nem chocolate, a menos que você peça. Pode ser com leite de aveia, por mais R$ 4.', tags: ['sg'], par: 'rolinho-de-canela' },
      { id: 'flat-white', foto: 'p-flat', nome: 'Flat white', preco: 18, desc: 'Mais café, menos espuma, 160 ml.', mais: 'Para quem gosta de leite, mas não quer perder o café de vista.', tags: ['sg'], par: 'bolinho-de-laranja' },
      { id: 'latte', foto: 'p-latte', nome: 'Latte de baunilha do Cerrado', preco: 21, desc: 'Xarope feito aqui, com fava inteira.', mais: 'A baunilha do Cerrado é mais amadeirada e menos doce. Servido na caneca grande, para segurar com as duas mãos.', tags: ['sg'], par: 'croissant' },
      { id: 'mocha', foto: 'p-mocha', nome: 'Mocha de cacau baiano', preco: 22, desc: 'Cacau 70%, espresso e leite cremoso.', mais: 'O cacau é derretido no espresso antes do leite entrar. Doce na medida, sem chantili.', tags: ['sg'], par: 'cheesecake' },
      { id: 'prensa', foto: 'p-prensa', nome: 'Prensa para dois', preco: 26, desc: 'Meio litro de café encorpado e nenhuma pressa.', mais: 'Vai para a mesa com a ampulheta: quatro minutos até abaixar o êmbolo. Dá tempo de escolher o bolo.', tags: ['sl', 'sg', 'v'], par: 'bolo-de-banana' },
    ],
  },
  {
    id: 'geladas', nome: 'Bebidas geladas', curto: 'Geladas', campo: 'mata', capa: 'p-pessego',
    frase: 'Para a tarde que esquentou, ou para quem toma gelado até em julho.',
    itens: [
      { id: 'cold-brew', foto: 'p-coldbrew', nome: 'Cold brew', preco: 18, desc: 'Dezoito horas de extração a frio. Doce sem açúcar.', mais: 'Feito na véspera, em pouca quantidade. Quando acaba, só no dia seguinte.', tags: ['sl', 'sg', 'v'], par: 'bolinho-de-laranja' },
      { id: 'latte-gelado', foto: 'p-gelado', nome: 'Latte gelado', preco: 19, desc: 'Espresso duplo, leite e gelo de café, que não agua.', mais: 'O gelo é feito com o próprio espresso. O último gole tem o mesmo gosto do primeiro.', tags: ['sg'], par: 'cookie' },
      { id: 'cafe-com-creme', foto: 'p-creme', nome: 'Café com creme de canela', preco: 23, desc: 'Café gelado sob um creme batido, levemente salgado.', mais: 'Não misture. Beba pela borda, para o creme e o café chegarem juntos.', tags: ['sg'], par: 'bolo-de-chocolate' },
      { id: 'soda-de-pessego', foto: 'p-pessego', nome: 'Soda de pêssego', preco: 19, desc: 'Pêssego em calda da casa, limão e água com gás.', mais: 'Sem cafeína. Na época da fruta, vem com pêssego fresco espetado no copo.', tags: ['sl', 'sg', 'v'], par: 'croissant' },
      { id: 'mate', foto: 'p-mate', nome: 'Mate com laranja', preco: 15, desc: 'Mate tostado, suco de laranja e muito gelo.', mais: 'Adoçado de leve com melado. Dá para pedir sem.', tags: ['sl', 'sg', 'v'], par: 'tostado' },
      { id: 'matcha', foto: 'p-matcha', nome: 'Matcha com leite de castanha', preco: 25, desc: 'Batido na hora, com leite de castanha-de-caju.', mais: 'O leite de castanha é feito aqui, toda manhã. Mexa antes do primeiro gole.', tags: ['sl', 'sg', 'v'], par: 'bolo-de-banana' },
    ],
  },
  {
    id: 'confeitaria', nome: 'Confeitaria artesanal', curto: 'Doces', campo: 'trigo', capa: 'p-canela',
    frase: 'Sai do forno ao longo do dia. O cheiro avisa antes da gente.',
    itens: [
      { id: 'pao-de-queijo', foto: 'p-queijo', nome: 'Pão de queijo', preco: 16, desc: 'Porção com quatro, de queijo curado e polvilho azedo.', mais: 'Casca firme, miolo que estica. Sai às 8h, às 10h30 e às 15h.', tags: ['sg'], par: 'coado' },
      { id: 'croissant', foto: 'p-croissant', nome: 'Croissant de manteiga', preco: 15, desc: 'Três dias de massa, vinte minutos de forno.', mais: 'Folhado à mão. Peça aquecido, com geleia da semana, por mais R$ 5.', tags: [], par: 'latte' },
      { id: 'rolinho-de-canela', foto: 'p-canela', nome: 'Rolinho de canela', preco: 19, desc: 'Massa macia, açúcar mascavo e a borda crocante.', mais: 'O do meio da assadeira é o mais disputado. Se quiser, é só pedir esse.', tags: [], par: 'cappuccino' },
      { id: 'bolinho-de-laranja', foto: 'p-laranja', nome: 'Bolinho de laranja', preco: 18, desc: 'Amêndoas, calda de laranja e creme batido.', mais: 'Receita da avó de uma das sócias, com menos açúcar e a mesma teimosia.', tags: ['sg'], par: 'flat-white' },
      { id: 'bolo-de-banana', foto: 'p-banana', nome: 'Bolo de banana', preco: 16, desc: 'Banana bem madura, aveia e nozes. Sem ovo, sem leite.', mais: 'Fatia grossa, tostada na chapa. É o nosso bolo de todo dia.', tags: ['sl', 'v'], par: 'prensa' },
      { id: 'bolo-de-chocolate', foto: 'p-chocolate', nome: 'Bolo de chocolate com cereja', preco: 24, desc: 'Duas camadas de ganache e uma cereja no alto.', mais: 'Também sai inteiro, por encomenda, com dois dias de antecedência.', tags: [], par: 'cafe-com-creme' },
      { id: 'cheesecake', foto: 'p-cheesecake', nome: 'Cheesecake de frutas vermelhas', preco: 24, desc: 'Assado devagar, com calda da casa.', mais: 'A calda muda conforme a fruta: morango, amora ou jabuticaba.', tags: [], par: 'mocha' },
      { id: 'cookie', foto: 'p-cookie', nome: 'Cookie de chocolate', preco: 13, desc: 'Gotas de chocolate 60% e flor de sal.', mais: 'Crocante fora, macio dentro. O tamanho certo para um espresso.', tags: [], par: 'espresso' },
    ],
  },
  {
    id: 'brunch', nome: 'Brunch', curto: 'Brunch', campo: 'creme', capa: 'p-abacate',
    frase: 'Servido até as 15h. Aos domingos, enquanto a gente estiver aberto.',
    itens: [
      { id: 'torrada-de-abacate', foto: 'p-abacate', nome: 'Torrada de abacate', preco: 38, desc: 'Pão de centeio, abacate, dois ovos pochês e azeite de ervas.', mais: 'O pão é de fermentação natural, feito aqui. Dá para trocar os ovos por tomate assado.', tags: ['sl'], par: 'coado' },
      { id: 'benedito', foto: 'p-benedict', nome: 'Ovo Benedito', preco: 42, desc: 'Pernil desfiado, ovo pochê e molho holandês no brioche.', mais: 'O nosso jeito de chamar o beneditino. O pernil passa a noite no forno.', tags: [], par: 'cappuccino' },
      { id: 'croissant-com-ovos', foto: 'p-ovos', nome: 'Croissant com ovos mexidos', preco: 36, desc: 'Ovos cremosos, queijo de cabra e brotos.', mais: 'Os ovos são mexidos em fogo baixo e param antes de secar.', tags: [], par: 'flat-white' },
      { id: 'tostado', foto: 'p-tostado', nome: 'Tostado de três queijos', preco: 29, desc: 'Meia cura, muçarela e requeijão de corte na chapa.', mais: 'Acompanha um potinho de conserva de abóbora com pimenta.', tags: [], par: 'mate' },
      { id: 'panquecas', foto: 'p-panqueca', nome: 'Panquecas com amora', preco: 37, desc: 'Três panquecas altas e calda quente de amora.', mais: 'Serve bem duas pessoas com pouca fome, ou uma com muita.', tags: [], par: 'cappuccino' },
      { id: 'rabanada', foto: 'p-rabanada', nome: 'Rabanada de brioche', preco: 36, desc: 'Creme, maçã verde e farofa doce de castanhas.', mais: 'Dourada na manteiga. Aqui tem o ano inteiro, e não só no Natal.', tags: [], par: 'latte' },
      { id: 'granola', foto: 'p-granola', nome: 'Iogurte, granola e amora', preco: 29, desc: 'Iogurte da casa e granola tostada com mel.', mais: 'A fruta muda com a estação. Peça mais granola, a gente entende.', tags: [], par: 'soda-de-pessego' },
    ],
  },
];
export const itens = Object.fromEntries(categorias.flatMap((c) => c.itens.map((i) => [i.id, { ...i, categoria: c.id }])));
export const rotulos = { sl: 'Sem leite', sg: 'Sem glúten', v: 'Vegano' };

// Pares da abertura: um momento & um café.
export const pares = [
  { momento: 'Uma janela só sua', item: 'cappuccino', rotulo: 'um cappuccino', foto: 'p-cappuccino', pos: '62% 60%', campo: 'barro' },
  { momento: 'Conversa sem relógio', item: 'flat-white', rotulo: 'um flat white', foto: 'a-brinde', pos: '50% 36%', campo: 'mata' },
  { momento: 'Manhã de preguiça', item: 'rolinho-de-canela', rotulo: 'um rolinho de canela', foto: 'p-canela', pos: '50% 88%', campo: 'trigo' },
  { momento: 'Tarde de calor', item: 'soda-de-pessego', rotulo: 'uma soda de pêssego', foto: 'p-pessego', pos: '55% 72%', campo: 'mata' },
  { momento: 'Fim do expediente', item: 'cold-brew', rotulo: 'um cold brew', foto: 'p-coldbrew', pos: '50% 50%', campo: 'cafe' },
];

// "Qual é o seu momento?" no cardápio: um para beber & um para comer.
export const momentos = [
  { nome: 'Acordando devagar', a: 'coado', b: 'pao-de-queijo', por: 'O queijo curado é salgado na medida para a fruta do café aparecer.' },
  { nome: 'Só quinze minutos', a: 'espresso', b: 'cookie', por: 'Flor de sal e espresso: dois goles, três mordidas, de volta ao mundo.' },
  { nome: 'Conversa comprida', a: 'prensa', b: 'bolo-de-banana', por: 'Meio litro de café e uma fatia grossa. O assunto rende junto.' },
  { nome: 'Tarde de calor', a: 'cold-brew', b: 'bolinho-de-laranja', por: 'O cold brew é doce e redondo. A laranja chega para acordar.' },
  { nome: 'Domingo em família', a: 'cappuccino', b: 'panquecas', por: 'Panqueca no meio da mesa e um garfo para cada um.' },
  { nome: 'Mereço um mimo', a: 'cafe-com-creme', b: 'bolo-de-chocolate', por: 'Canela em cima, ganache embaixo. Ninguém vai perguntar nada.' },
];
