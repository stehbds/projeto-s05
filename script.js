let usuario = {
  nome: 'Estudante Inatel',
  email: 'estudante@example.com',
  matricula: '607',
  curso: 'Engenharia de Software',
  acessibilidade: false
};

let logado = true;
let programaSelecionado = null;
let origemDetalhes = 'programas';
let salvos = JSON.parse(localStorage.getItem('intercambios-607') || '[]');
let filtros = { pais: '', area: '', periodo: '', tipo: '' };

const programas = [
  {
    id: 1,
    titulo: 'Programa A — Mobilidade acadêmica',
    pais: 'Portugal',
    universidade: 'Universidade parceira A',
    area: 'Engenharia',
    periodo: '1 semestre',
    tipo: 'Acadêmico',
    requisitos: 'Vínculo acadêmico ativo, histórico escolar e português intermediário.',
    custos: 'Estimativa fictícia de € 650 por mês. Possibilidade de auxílio-mobilidade.',
    prazo: '2027-02-12',
    descricao: 'Disciplinas de engenharia e participação em projetos acadêmicos.'
  },
  {
    id: 2,
    titulo: 'Programa B — Tecnologia internacional',
    pais: 'Canadá',
    universidade: 'Universidade parceira B',
    area: 'Tecnologia',
    periodo: '2 semestres',
    tipo: 'Acadêmico',
    requisitos: 'Vínculo acadêmico ativo, histórico escolar e inglês intermediário.',
    custos: 'Estimativa fictícia de CAD 1.200 por mês. Bolsas sujeitas a seleção.',
    prazo: '2027-03-25',
    descricao: 'Estudos em computação, inovação e desenvolvimento de projetos.'
  },
  {
    id: 3,
    titulo: 'Programa C — Pesquisa aplicada',
    pais: 'Alemanha',
    universidade: 'Universidade parceira C',
    area: 'Engenharia',
    periodo: '1 semestre',
    tipo: 'Pesquisa',
    requisitos: 'Vínculo acadêmico ativo, projeto de pesquisa e inglês intermediário.',
    custos: 'Estimativa fictícia de € 900 por mês. Apoio acadêmico disponível na simulação.',
    prazo: '2027-04-03',
    descricao: 'Experiência em laboratórios e pesquisa em engenharia.'
  }
];

const aulas = [
  { disciplina: 'S05 - Interface Homem-máquina', local: 'P1-S17', horario: '10:00', prova: '', frequencia: '10/25', nota: 10 },
  { disciplina: 'E01 - Circuitos Elétricos em Corrente Contínua', local: 'P1-S17', horario: '10:00', prova: '12/05', frequencia: '10/25', nota: 5 },
  { disciplina: 'M02 - Álgebra e Geometria Analítica', local: 'P1-S17', horario: '10:00', prova: '12/05', frequencia: '10/25', nota: 7 }
];

const eventos = [
  {
    titulo: 'Semana do Software 2025',
    data: '12/05 às 10:00',
    local: 'Salão de Eventos',
    descricao: 'Palestras, workshops e atividades de tecnologia.',
    imagem: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800&h=400'
  },
  {
    titulo: 'Workshop de IoT',
    data: '12/01 às 08:00',
    local: 'Laboratório CS&I',
    descricao: 'Internet das Coisas e aplicações na indústria.',
    imagem: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800&h=400'
  },
  {
    titulo: 'Festa dos Alunos 2025',
    data: '18/05 às 19:00',
    local: 'Área Esportiva',
    descricao: 'Evento de integração dos estudantes.',
    imagem: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=800&h=400'
  },
  {
    titulo: 'Feira de Oportunidades',
    data: '04/05 às 10:00',
    local: 'Salão de Eventos',
    descricao: 'Conheça empresas e projetos de engenharia.',
    imagem: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=400'
  }
];

const armarios = [
  { id: 1, formato: 'padrao', status: true, acessivel: false },
  { id: 2, formato: 'padrao', status: true, acessivel: false },
  { id: 3, formato: 'padrao', status: true, acessivel: false },
  { id: 4, formato: 'padrao', status: false, acessivel: true },
  { id: 5, formato: 'padrao', status: false, acessivel: true },
  { id: 6, formato: 'duplo', status: true, acessivel: true },
  { id: 7, formato: 'duplo', status: false, acessivel: true },
  { id: 8, formato: 'duplo', status: false, acessivel: true }
];

let tipoSelecionado = '';
let reserva = null;
let index = 0;
let startX = 0;
let dataCalendario = new Date();

function abrirTela(id) {
  if (!logado && id !== 'login' && id !== 'cadastro') {
    id = 'login';
  }

  document.querySelectorAll('.tela').forEach(tela => {
    tela.hidden = tela.id !== id;
  });

  document.getElementById('navegacao').hidden = !logado;
  document.getElementById('head').hidden = !logado;

  if (id === 'programas') {
    listarProgramas();
  }

  if (id === 'salvos') {
    listarSalvos();
  }

  if (id === 'lembretes') {
    listarLembretes();
  }

  if (id === 'perfil' || id === 'inicio') {
    atualizarPerfil();
  }

  if (id === 'calendario') {
    mostrarCalendario();
  }

  window.scrollTo(0, 0);
}

function atualizarPerfil() {
  document.getElementById('user_name').textContent = 'Olá, ' + usuario.nome.split(' ')[0] + '!';
  document.getElementById('nome-perfil').textContent = usuario.nome;
  document.getElementById('curso-perfil').textContent = usuario.curso + ' • Matrícula ' + usuario.matricula;
}

function entrar(event) {
  event.preventDefault();
  const matricula = document.getElementById('login-matricula').value.trim();

  if (matricula !== usuario.matricula) {
    usuario.nome = 'Estudante Inatel';
    usuario.email = 'estudante@example.com';
    usuario.matricula = matricula;
  }

  logado = true;
  document.getElementById('senha').value = '';
  abrirTela('inicio');
}

function cadastrar(event) {
  event.preventDefault();
  usuario.nome = document.getElementById('cad-nome').value.trim();
  usuario.email = document.getElementById('cad-email').value.trim();
  usuario.matricula = document.getElementById('cad-matricula').value.trim();
  document.getElementById('cad-senha').value = '';
  logado = true;
  abrirTela('inicio');
}

function sair() {
  logado = false;
  abrirTela('login');
}

function mudarTema(tema) {
  const temas = {
    inatel: ['#126ae2', '#0a599b', '#16263b', '#edf2f4', '#ffffff', '#eaf2fd', '#526276', '#d5dfe8', '#ffffff'],
    limao: ['#38184c', '#9b0a59', '#38184c', '#cef09d', '#ffffff', '#edf7d9', '#55505d', '#b6d48c', '#ffffff'],
    dark: ['#cef09d', '#9b0a59', '#f7f0fc', '#38184c', '#47295a', '#58376a', '#e2d5ec', '#745384', '#38184c']
  };

  const variaveis = ['--cor-click', '--cor-sombra', '--cor-text', '--cor-back1', '--superficie', '--suave', '--muted', '--borda', '--texto-botao'];

  variaveis.forEach((variavel, i) => {
    document.documentElement.style.setProperty(variavel, temas[tema][i]);
  });

  localStorage.setItem('tema-inatel', tema);
  document.getElementById('tema-atual').textContent = 'Tema selecionado: ' + tema;
}

function mostrarAulas() {
  const lista = document.getElementById('aulas');

  lista.innerHTML = aulas.map(aula => {
    let classeNota = 'nota-verde';

    if (aula.nota < 6) {
      classeNota = 'nota-vermelha';
    } else if (aula.nota < 8) {
      classeNota = 'nota-laranja';
    }

    return `
      <div class="comp-aula">
        ${aula.prova ? `<span class="p_lable prova">PROVA: ${aula.prova}</span>` : ''}
        <h2>${aula.disciplina}</h2>
        <p>Local e horário: <strong>${aula.local} - ${aula.horario}</strong></p>
        <div class="lables">
          <span class="p_lable">FALTAS: ${aula.frequencia}</span>
          <span class="p_lable ${classeNota}">CR: ${aula.nota}</span>
        </div>
      </div>
    `;
  }).join('');
}

function criarCards() {
  document.getElementById('carousel').innerHTML = eventos.map(evento => `
    <div class="card">
      <img src="${evento.imagem}" alt="${evento.titulo}">
      <div class="info">
        <h2>${evento.titulo}</h2>
        <p>${evento.descricao}</p>
        <small>${evento.data} • ${evento.local}</small>
      </div>
    </div>
  `).join('');

  document.getElementById('lista-noticias').innerHTML = eventos.map(evento => `
    <div class="container">
      <h2>${evento.titulo}</h2>
      <p>${evento.descricao}</p>
      <small>${evento.data} • ${evento.local}</small>
    </div>
  `).join('');
}

function mudarEvento(direcao) {
  index = (index + direcao + eventos.length) % eventos.length;
  document.getElementById('carousel').style.transform = `translateX(-${index * 100}%)`;
}

function selecionarArmario(tipo, botao) {
  tipoSelecionado = tipo;
  document.querySelectorAll('.tipo').forEach(item => item.classList.remove('selected'));
  botao.classList.add('selected');
}

function reservarArmario() {
  const resultado = document.getElementById('resultado');

  if (reserva) {
    resultado.textContent = 'Você já possui uma reserva ativa. Armário Nº ' + reserva.id;
    return;
  }

  if (!tipoSelecionado) {
    resultado.textContent = 'Selecione um tipo de armário antes de reservar.';
    return;
  }

  const disponiveis = armarios.filter(armario => {
    return armario.formato === tipoSelecionado && armario.status && (!usuario.acessibilidade || armario.acessivel);
  });

  if (disponiveis.length === 0) {
    resultado.textContent = 'Nenhum armário disponível para esse tipo.';
    return;
  }

  reserva = disponiveis[Math.floor(Math.random() * disponiveis.length)];
  reserva.status = false;
  const agora = new Date();
  const entrega = new Date(agora.getTime() + 24 * 60 * 60 * 1000);
  resultado.textContent = `Armário Nº ${reserva.id}\nReserva: ${agora.toLocaleString('pt-BR')}\nEntrega: ${entrega.toLocaleString('pt-BR')}`;
}

function aplicarFiltros(event) {
  event.preventDefault();
  Object.keys(filtros).forEach(campo => {
    filtros[campo] = document.getElementById(campo).value;
  });
  abrirTela('programas');
}

function limparFiltros() {
  document.getElementById('form-filtros').reset();
  document.getElementById('busca').value = '';
  filtros = { pais: '', area: '', periodo: '', tipo: '' };
  abrirTela('programas');
}

function normalizar(texto) {
  return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function dataFormatada(data) {
  return new Date(data + 'T12:00:00').toLocaleDateString('pt-BR');
}

function registroSalvo(id) {
  return salvos.find(item => item.programaId === id && item.matricula === usuario.matricula);
}

function guardarSalvos() {
  localStorage.setItem('intercambios-607', JSON.stringify(salvos));
}

function listarProgramas() {
  const busca = normalizar(document.getElementById('busca').value.trim());
  const resultados = programas.filter(programa => {
    const texto = normalizar(`${programa.titulo} ${programa.pais} ${programa.universidade} ${programa.area}`);
    return texto.includes(busca) && Object.keys(filtros).every(campo => !filtros[campo] || programa[campo] === filtros[campo]);
  });
  document.getElementById('total-programas').textContent = `${resultados.length} oportunidade(s)`;
  document.getElementById('filtros-ativos').textContent = Object.values(filtros).filter(Boolean).join(' · ');
  document.getElementById('lista-programas').innerHTML = resultados.length ? resultados.map(programa => `
    <article class="container programa-card">
      <span class="etiqueta">${programa.pais} · ${programa.periodo}</span>
      <h2>${programa.titulo}</h2>
      <p>${programa.universidade} · ${programa.area}</p>
      <small>Inscrições até ${dataFormatada(programa.prazo)}</small>
      <button class="primario" onclick="mostrarDetalhes(${programa.id}, 'programas')">Ver detalhes ›</button>
    </article>
  `).join('') : '<div class="container"><h2>Nenhuma oportunidade encontrada</h2><p>Altere os filtros ou a pesquisa para tentar novamente.</p><button class="secundario largura" onclick="limparFiltros()">Limpar filtros</button></div>';
}

function mostrarDetalhes(id, origem) {
  programaSelecionado = programas.find(programa => programa.id === id);
  origemDetalhes = origem;
  const p = programaSelecionado;
  const salvo = registroSalvo(id);
  document.getElementById('detalhes-programa').innerHTML = `
    <article class="container">
      <span class="etiqueta">${p.pais} · ${p.tipo}</span>
      <h2>${p.titulo}</h2>
      <p>${p.universidade}</p>
      <div class="detalhe-bloco"><h2>Destino e período</h2><p>${p.pais} · ${p.periodo} · ${p.area}</p><p>${p.descricao}</p></div>
      <div class="detalhe-bloco"><h2>Requisitos</h2><p>${p.requisitos}</p></div>
      <div class="detalhe-bloco"><h2>Custos, bolsas e benefícios</h2><p>${p.custos}</p></div>
      <div class="detalhe-bloco"><h2>Prazo de inscrição</h2><p>${dataFormatada(p.prazo)}</p></div>
      ${salvo ? `<p class="etiqueta">Já salvo na sua lista</p><button class="primario" onclick="abrirTela('salvos')">Oportunidades salvas</button>` : '<button class="primario" onclick="prepararSalvamento()">Salvar oportunidade</button>'}
      <small>Informações fictícias para fins acadêmicos.</small>
    </article>
  `;
  abrirTela('detalhes');
}

function prepararSalvamento() {
  document.getElementById('programa-salvar').textContent = programaSelecionado.titulo;
  document.getElementById('interesse').checked = true;
  document.getElementById('ativar-lembrete').checked = false;
  document.getElementById('erro-salvar').textContent = '';
  document.getElementById('info-lembrete').textContent = 'Prazo: ' + dataFormatada(programaSelecionado.prazo) + '. O lembrete aparece sete dias antes.';
  abrirTela('salvar');
}

function confirmarSalvamento(event) {
  event.preventDefault();
  if (!programaSelecionado || !document.getElementById('interesse').checked) {
    document.getElementById('erro-salvar').textContent = 'Confirme seu interesse para continuar.';
    return;
  }
  if (registroSalvo(programaSelecionado.id)) {
    document.getElementById('erro-salvar').textContent = 'Este programa já está salvo.';
    return;
  }
  const lembrete = document.getElementById('ativar-lembrete').checked;
  salvos.push({ programaId: programaSelecionado.id, matricula: usuario.matricula, dataSalva: new Date().toISOString(), interesse: true, lembrete });
  guardarSalvos();
  document.getElementById('confirmacao-texto').textContent = lembrete ? 'Programa salvo e lembrete ativado.' : 'Programa adicionado à sua lista.';
  abrirTela('confirmacao');
}

function listarSalvos() {
  const itens = salvos.filter(item => item.matricula === usuario.matricula);
  document.getElementById('lista-salvos').innerHTML = itens.length ? itens.map(item => {
    const p = programas.find(programa => programa.id === item.programaId);
    return `
      <article class="container">
        <span class="etiqueta">${p.pais} · Salvo</span>
        <h2>${p.titulo}</h2>
        <p>Prazo: ${dataFormatada(p.prazo)}</p>
        <small>${item.lembrete ? 'Lembrete ativo' : 'Lembrete desativado'}</small>
        <button class="primario" onclick="mostrarDetalhes(${p.id}, 'salvos')">Ver detalhes ›</button>
        <button class="secundario largura" onclick="alternarLembrete(${p.id}, 'salvos')">${item.lembrete ? 'Desativar' : 'Ativar'} lembrete</button>
        <button class="voltar" onclick="removerSalvo(${p.id})">Remover da lista</button>
      </article>
    `;
  }).join('') : '<div class="container"><h2>Nenhum programa salvo</h2><p>Explore as oportunidades para montar sua lista.</p></div>';
}

function alternarLembrete(id, tela) {
  const item = registroSalvo(id);
  if (item) {
    item.lembrete = !item.lembrete;
    guardarSalvos();
    abrirTela(tela);
  }
}

function removerSalvo(id) {
  if (confirm('Remover esta oportunidade e seu lembrete?')) {
    salvos = salvos.filter(item => item.programaId !== id || item.matricula !== usuario.matricula);
    guardarSalvos();
    listarSalvos();
  }
}

function listarLembretes() {
  const itens = salvos.filter(item => item.matricula === usuario.matricula && item.lembrete);
  document.getElementById('lista-lembretes').innerHTML = itens.length ? itens.map(item => {
    const p = programas.find(programa => programa.id === item.programaId);
    const alerta = new Date(p.prazo + 'T12:00:00');
    alerta.setDate(alerta.getDate() - 7);
    const dias = Math.ceil((new Date(p.prazo + 'T23:59:59') - new Date()) / 86400000);
    return `
      <article class="container">
        <span class="etiqueta">${dias < 0 ? 'Prazo encerrado' : dias <= 7 ? 'Prazo próximo' : 'Lembrete programado'}</span>
        <h2>${p.titulo}</h2>
        <p>Revisar requisitos e documentos até ${dataFormatada(p.prazo)}.</p>
        <small>Data do alerta: ${alerta.toLocaleDateString('pt-BR')}</small>
        <button class="primario" onclick="mostrarDetalhes(${p.id}, 'lembretes')">Ver detalhes</button>
        <button class="secundario largura" onclick="alternarLembrete(${p.id}, 'lembretes')">Desativar lembrete</button>
      </article>
    `;
  }).join('') : '<div class="container"><h2>Nenhum lembrete ativo</h2><p>Ative avisos nas oportunidades salvas.</p><button class="secundario largura" onclick="abrirTela(\'salvos\')">Gerenciar avisos</button></div>';
}

function mostrarCalendario() {
  const ano = dataCalendario.getFullYear();
  const mes = dataCalendario.getMonth();
  const primeiro = new Date(ano, mes, 1).getDay();
  const quantidade = new Date(ano, mes + 1, 0).getDate();
  let dias = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map(dia => `<strong>${dia}</strong>`).join('');

  document.getElementById('mes').textContent = dataCalendario.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  for (let i = 0; i < primeiro; i++) {
    dias += '<span></span>';
  }

  for (let dia = 1; dia <= quantidade; dia++) {
    dias += `<span>${dia}</span>`;
  }

  document.getElementById('dias').innerHTML = dias;
}

function mudarMes(direcao) {
  dataCalendario = new Date(dataCalendario.getFullYear(), dataCalendario.getMonth() + direcao, 1);
  mostrarCalendario();
}

function enviarMensagem(event) {
  event.preventDefault();
  const input = document.getElementById('mensagem');
  const conversa = document.getElementById('conversa');
  const mensagem = document.createElement('p');
  mensagem.textContent = 'Você: ' + input.value;
  conversa.appendChild(mensagem);
  const resposta = document.createElement('p');
  resposta.textContent = 'Atendimento: Mensagem registrada na simulação.';
  conversa.appendChild(resposta);
  input.value = '';
}

const carousel = document.getElementById('carousel');

carousel.addEventListener('touchstart', event => {
  startX = event.touches[0].clientX;
});

carousel.addEventListener('touchend', event => {
  const endX = event.changedTouches[0].clientX;

  if (startX - endX > 50) {
    mudarEvento(1);
  } else if (endX - startX > 50) {
    mudarEvento(-1);
  }
});

mostrarAulas();
criarCards();
atualizarPerfil();
mudarTema(localStorage.getItem('tema-inatel') || 'inatel');
setInterval(() => mudarEvento(1), 5000);
