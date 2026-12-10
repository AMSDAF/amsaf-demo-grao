// Dados da casa. Endereço e contatos são fictícios, de propósito.
export const casa = {
  endereco: 'Rua Inventada, 0',
  bairro: 'esquina com a Praça do Faz de Conta',
  telefone: '(00) 00000-0000',
  email: 'ola@graoeafeto.example',
};
// Índice = dia da semana (0 = domingo). Horários em minutos a partir da meia-noite.
export const semana = [
  { dia: 'Domingo', curto: 'Dom', abre: 480, fecha: 960, calma: 'das 8h às 9h30', cheio: 'entre 10h e 13h', forno: ['8h pão de queijo', '9h rolinho de canela', '11h bolo do dia'], dica: 'É o dia do brunch. Se vier em turma, avise antes.' },
  { dia: 'Segunda', curto: 'Seg', abre: null, fecha: null, dica: 'Segunda a casa descansa, a massa cresce e o Caramelo dorme no balcão.' },
  { dia: 'Terça', curto: 'Ter', abre: 450, fecha: 1140, calma: 'a tarde inteira', cheio: 'entre 8h e 9h', forno: ['8h pão de queijo', '10h30 croissant', '15h bolo de banana'], dica: 'Dia de torra. O cheiro chega na esquina antes de você.' },
  { dia: 'Quarta', curto: 'Qua', abre: 450, fecha: 1140, calma: 'das 13h às 16h', cheio: 'entre 8h e 9h30', forno: ['8h pão de queijo', '10h30 croissant', '15h bolinho de laranja'], dica: 'Bom dia para trabalhar: as mesas do fundo têm tomada.' },
  { dia: 'Quinta', curto: 'Qui', abre: 450, fecha: 1140, calma: 'das 13h às 16h', cheio: 'entre 17h e 18h30', forno: ['8h pão de queijo', '10h30 rolinho de canela', '15h bolo de chocolate'], dica: 'O grão da semana muda hoje. Peça para provar.' },
  { dia: 'Sexta', curto: 'Sex', abre: 450, fecha: 1140, calma: 'das 9h30 às 11h', cheio: 'entre 16h e 18h30', forno: ['8h pão de queijo', '10h30 croissant', '16h cookie'], dica: 'O fim de tarde no pátio é o mais disputado da semana.' },
  { dia: 'Sábado', curto: 'Sáb', abre: 480, fecha: 1140, calma: 'depois das 16h', cheio: 'entre 9h30 e 13h', forno: ['8h pão de queijo', '9h30 croissant', '11h cheesecake', '15h bolo do dia'], dica: 'Grupos a partir de seis pessoas: reserve a mesa comprida.' },
];
export const hora = (m) => `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, '0') : ''}`;
