// O dado da T04 · Parâmetros: o que a tela lê de parametros.json, base.json e relatorios.json, e como cada valor vira
// texto (04-dados/formatos.md). Nenhum número é escrito aqui: todo valor sai do mock; o texto fixo é o de textos.md.
import { MOCK, PESSOAS, USUARIOS, UOS, ATIVOS, ROTAS, copia, casoDeVolume } from '../../dados/mock.js';
import { numero, dinheiro, data as fData, dataCurta, hora as fHora, NB, MEIA, conta } from '../../dados/formatos.js';
import { HOJE } from '../../simulacao/relogio.js';
import { textoDosDias, DIA_LONGO } from '../../dados/dias.js';

export const P = MOCK.parametros;
export const BASE = MOCK.base;
export const RELATORIOS = MOCK.relatorios.relatorios;
export const RELATORIO = Object.fromEntries(RELATORIOS.map((r) => [r.id, r]));

// as seis abas, na ordem do canvas, com o dono de cada uma (R1)
export const ABAS = P.abas.map((a) => ({ id: a.id, rotulo: a.nome, dono: a.dono }));
export const ABA = Object.fromEntries(ABAS.map((a) => [a.id, a]));

// ---------- Modelos de ativo ----------
export const OPERACAO = Object.fromEntries(P.modelos_de_ativo.operacoes.map((o) => [o.id, o.nome]));
export const ORDEM_DOS_MODELOS = P.modelos_de_ativo.ordem_dos_modelos;
// a ordem é a do porte e, dentro dele, o ano mais novo primeiro (R2)
export function ordenaLinhas(linhas) {
  return [...linhas].sort((a, b) => (ORDEM_DOS_MODELOS.indexOf(a.modelo) - ORDEM_DOS_MODELOS.indexOf(b.modelo)) || (b.ano - a.ano));
}
export const nomeDaLinha = (l) => `${l.modelo} · ${l.ano} · ${OPERACAO[l.operacao] ?? MEIA}`;
const min = (s) => (s == null ? MEIA : `${numero(Math.round(s / 60))}${NB}min`);
const horas = (s) => (s == null ? MEIA : `${numero(s / 3600)}${NB}h`);
export const textoParada = (l) => min(l.parada_nao_prevista_s);
export const textoAtendimento = (l) => min(l.atendimento_s);
export const textoJornada = (l) => horas(l.jornada_max_s);
export const textoCusto = (l) => dinheiro(l.custo_por_km);
export const textoVelocidade = (l) => `${numero(l.velocidade_max_kmh)}${NB}km/h`;
export const textoLimite = (l) => (l.usa_limite_da_via ? `ou limite da via +${numero(l.tolerancia_velocidade_pct)}%` : `tolerância de ${numero(l.tolerancia_velocidade_pct)}%`);
export const textoCapacidade = (l) => `${numero(l.capacidade_volumes)}${NB}vol · ${numero(l.capacidade_t, l.capacidade_t % 1 ? 1 : 0)}${NB}t`;
export const textoAtivos = (n) => conta(n, 'ativo', 'ativos');

// ---------- Motivos ----------
export const GRUPOS = P.motivos.grupos;
export const NOME_GRUPO = Object.fromEntries(GRUPOS.map((g) => [g.id, g.nome]));
const ordemGrupo = (g) => GRUPOS.findIndex((x) => x.id === g);
export const motivosDoMock = () => copia(P.motivos.itens);
export const motivosComVolume = () => [...copia(P.motivos.itens), ...copia(casoDeVolume('motivos-com-26').itens_a_mais)];
export const textoFoto = (m) => (m.foto_obrigatoria ? 'obrigatória' : 'não pede');
export const textoStatusMotivo = (m) => (m.status === 'inativo' ? 'Inativo' : 'Ativo');
// abre por grupo, na ordem em que o app pergunta, e dentro do grupo o mais usado primeiro (R4); o empate fica na ordem do cadastro
export function ordemDeAbertura(itens) {
  return itens.map((m, i) => [m, i]).sort(([a, ia], [b, ib]) => (ordemGrupo(a.grupo) - ordemGrupo(b.grupo)) || ((b.usos_30_dias ?? 0) - (a.usos_30_dias ?? 0)) || (ia - ib)).map(([m]) => m);
}
// o valor de cada coluna, como a célula mostra, pra ordenar
export const valorDoMotivo = (m, col) => ({
  nome: m.nome, grupo: NOME_GRUPO[m.grupo], foto: textoFoto(m), quem: m.quem_escolhe, usos: m.usos_30_dias ?? 0, status: textoStatusMotivo(m),
}[col]);

// ---------- Janelas de atividade ----------
// os dias da semana são a peça comum (src/dados/dias.js), com o domingo primeiro, como o calendário (01/12)
export { DIAS_DA_SEMANA, ROTULO_DIA } from '../../dados/dias.js';
const juntaE = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
export const textoDias = (dias) => textoDosDias(dias, MEIA);
export const nomeUo = (id) => UOS[id]?.nome ?? MEIA;
export const textoModeloDaJanela = (j) => j.modelo ?? 'todos os modelos';
// a situação da janela pelo relógio do mock: a de vigência vencida é a que acabou; a que ainda não começou fica em meia-risca
export function statusDaJanela(j) {
  if (j.status === 'vigencia_vencida' || (j.vigencia.fim && j.vigencia.fim < HOJE)) return 'vigencia_vencida';
  if (j.vigencia.inicio > HOJE) return null;
  return 'ativa';
}
export function textoVigencia(j) {
  if (j.vigencia.fim) return `${fData(j.vigencia.inicio)} a ${fData(j.vigencia.fim)}`;
  return j.vigencia.inicio > HOJE ? `a partir de ${fData(j.vigencia.inicio)}` : `desde ${fData(j.vigencia.inicio)}`;
}
// as vigentes primeiro, por UO; a de vigência vencida no fim (R5)
export function ordenaJanelas(itens) {
  const uoIx = (id) => BASE.uos.findIndex((u) => u.id === id);
  return itens.map((j, i) => [j, i]).sort(([a, ia], [b, ib]) => ((statusDaJanela(a) === 'vigencia_vencida') - (statusDaJanela(b) === 'vigencia_vencida')) || (uoIx(a.uo) - uoIx(b.uo)) || (ia - ib)).map(([j]) => j);
}

// ---------- Notificações ----------
export const CONTATO = Object.fromEntries(P.notificacoes.contatos.map((c) => [c.id, c]));
export const NOME_LISTA = Object.fromEntries(P.notificacoes.listas.map((l) => [l.id, l.nome]));
// a pessoa da lista: nome, telefone, e-mail e o opt-in, de onde o mock tiver (usuário da web, motorista, contato)
export function pessoaDoContato(id) {
  const c = CONTATO[id] || {};
  const u = USUARIOS[c.usuario || id];
  const p = PESSOAS[c.pessoa || id];
  const nome = c.nome || u?.nome || p?.nome || id;
  return { id, nome, telefone: c.telefone ?? u?.telefone ?? p?.telefone ?? null, email: c.email ?? u?.email ?? p?.email ?? null, optin: c.optin_whatsapp ?? null };
}
export const iniciais = (nome) => String(nome || '').split(/\s+/).filter(Boolean).map((p) => p[0]).slice(0, 2).join('').toUpperCase();
export const textoUsadaEm = (n) => (n == null ? MEIA : n === 0 ? 'nenhuma área' : conta(n, 'área', 'áreas'));
export const CANAL = { whatsapp: 'WhatsApp', email: 'E-mail' };
const STATUS_ENVIO = {
  lido: { rotulo: 'Lido', cor: 'var(--success)' },
  entregue: { rotulo: 'Entregue', cor: 'var(--info)' },
  sem_optin: { rotulo: 'Sem opt-in', cor: 'var(--warning)' },
  falhou: { rotulo: 'Falhou', cor: 'var(--destructive)' },
};
export const statusDoEnvio = (s) => STATUS_ENVIO[s] || { rotulo: s, cor: 'var(--neutral-dot)' };
// o detalhe embaixo do status do envio
export function detalheDoEnvio(h) {
  if (h.status === 'sem_optin') return 'foi por e-mail';
  if (h.status === 'falhou') return h.motivo_da_falha || null;
  if (h.leram != null) return `${h.leram} de ${h.destinatario.contatos} leram`;
  if (h.tentativa && h.tentativa > 1) return `na ${h.tentativa}ª tentativa`;
  return null;
}
// o destinatário do envio, como o histórico escreve: a pessoa e a lista, as listas e os contatos, ou o endereço
export function destinatarioDoEnvio(h) {
  const d = h.destinatario;
  if (d.pessoa) return { pessoa: d.pessoa, nome: PESSOAS[d.pessoa]?.nome, resto: ` · ${NOME_LISTA[d.lista] ?? ''}` };
  if (d.email) return { texto: d.email };
  const nomes = juntaE((d.listas || []).map((l) => NOME_LISTA[l]));
  if (d.de != null) return { texto: `${nomes} · ${d.contatos} de ${d.de}` };
  if ((d.listas || []).length > 1) return { texto: `${nomes} · ${d.contatos}` };
  return { texto: `${nomes} · ${conta(d.contatos, 'contato', 'contatos')}` };
}
const MODELO_DE_EMAIL = { abertura: 'abertura de infração', encerramento: 'encerramento', escalonamento: 'escalonamento' };
export function linhasDoWhatsapp(estado) {
  const w = P.notificacoes.canais.whatsapp.estados;
  if (estado === 'nao_ativado') {
    const n = w.nao_ativado;
    return [
      ['Situação', 'ainda não ativado na conta'],
      ['Envio', 'os alertas saem por e-mail, pras mesmas listas'],
      ['Contatos', `os ${n.contatos_com_email} têm e-mail: ninguém fica sem o alerta`],
      ['Opt-in', 'o pedido sai sozinho pros números quando ativar'],
      ['Hoje', 'nenhum envio por WhatsApp'],
    ];
  }
  const c = w.conectado;
  const aprovados = c.templates.filter((t) => t.status === 'aprovado').map((t) => t.id);
  const analise = c.templates.filter((t) => t.status === 'em_analise').map((t) => t.id);
  const tpl = [aprovados.length ? `${juntaE(aprovados)} ${aprovados.length > 1 ? 'aprovados' : 'aprovado'}` : null, analise.length ? `${juntaE(analise)} em análise` : null].filter(Boolean).join(' · ');
  return [
    ['Número', c.numero],
    ['Nome exibido', `${c.nome_exibido}${c.nome_exibido_verificado ? ' · verificado' : ''}`],
    ['Templates', tpl],
    ['Opt-in', `${c.optin.com_optin} de ${c.optin.contatos} contatos`],
    ['Hoje', `${conta(c.hoje.enviados, 'enviado', 'enviados')} · ${conta(c.hoje.lidos, 'lido', 'lidos')} · ${c.hoje.bloqueados_sem_optin} ${c.hoje.bloqueados_sem_optin === 1 ? 'bloqueado' : 'bloqueados'} sem opt-in`],
  ];
}
export function linhasDoEmail(estadoWhatsapp) {
  const e = P.notificacoes.canais.email;
  const hoje = estadoWhatsapp === 'nao_ativado' ? e.hoje.whatsapp_nao_ativado : e.hoje.whatsapp_conectado;
  const dominio = [e.dominio.spf_verificado ? 'SPF' : null, e.dominio.dkim_verificado ? 'DKIM' : null].filter(Boolean);
  return [
    ['Remetente', e.remetente],
    ['Domínio', dominio.length ? `${juntaE(dominio)} ${dominio.length > 1 ? 'verificados' : 'verificado'}` : MEIA],
    ['Modelos', juntaE(e.modelos.map((m) => MODELO_DE_EMAIL[m] || m))],
    ['Reenvio', `em ${numero(e.reenvio.intervalo_s / 60)} min, até ${e.reenvio.tentativas} tentativas`],
    ['Hoje', `${conta(hoje.enviados, 'enviado', 'enviados')} · ${conta(hoje.falhas_recuperadas, 'falha recuperada', 'falhas recuperadas')} na 2ª tentativa`],
  ];
}

// ---------- Envio de relatórios ----------
const ER = P.envio_de_relatorios;
export const NOME_FREQUENCIA = Object.fromEntries(ER.frequencias.map((f) => [f.id, f.nome]));
export const NOME_SITUACAO = Object.fromEntries(ER.situacoes.map((s) => [s.id, s.nome]));
export const NOME_SITUACAO_HIST = Object.fromEntries(ER.situacoes_do_historico.map((s) => [s.id, s.nome]));
export const DIA_SEMANA_LONGO = DIA_LONGO;
export const assinaturasDoMock = () => copia(ER.assinaturas);
export const TENTATIVAS = ER.reenvio_automatico.tentativas;
export const INTERVALO_MIN = ER.reenvio_automatico.intervalo_s / 60;
export function textoFrequencia(a) {
  const f = NOME_FREQUENCIA[a.frequencia];
  if (a.frequencia === 'semanal' && a.dia) return `${f} · ${DIA_SEMANA_LONGO[a.dia]}`;
  if (a.frequencia === 'mensal' && a.dia != null) return `${f} · dia ${a.dia}`;
  return f;
}
export const textoQuando = (a) => `${textoFrequencia(a)} · ${a.horario}`;
export const textoFormato = (fs) => (fs.length === 2 ? 'PDF e Excel' : fs[0] === 'pdf' ? 'PDF' : 'Excel');
export const nomeDoRelatorio = (id) => RELATORIO[id]?.nome ?? id;
// o escopo, em uma linha: o primeiro filtro que tem valor; sem nenhum, "todas as regionais" (o primeiro filtro do relatório)
const PLURAL_DO_FILTRO = { regional: 'todas as regionais', uo: 'todas as UOs', tipo_de_evento: 'todos os tipos de evento', motorista: 'todos os funcionários', ativo: 'todos os ativos', rota: 'todas as rotas', modulo: 'todos os módulos', acao: 'todas as ações', usuario: 'todos os usuários' };
const NOME_DO_PLURAL = { regional: 'regionais', uo: 'UOs', tipo_de_evento: 'tipos de evento', motorista: 'funcionários', ativo: 'ativos', rota: 'rotas', modulo: 'módulos', acao: 'ações', usuario: 'usuários' };
export function camposDoEscopo(relatorioId) {
  const campos = RELATORIO[relatorioId]?.modal?.campos || [];
  return campos.filter((c) => !['data', 'data_inicial', 'data_final', 'hora_inicial', 'hora_final', 'formato'].includes(c.id));
}
export function resumoDoEscopo(a, { curto = false } = {}) {
  const e = a.escopo || {};
  if (typeof e.ativo === 'string') return { ativo: e.ativo, curto };
  const ids = camposDoEscopo(a.relatorio).map((c) => c.id).filter((id) => id in e);
  for (const id of ids) {
    const v = e[id];
    if (v && typeof v === 'object' && !Array.isArray(v) && v.marcadas != null) return { texto: `${v.marcadas} de ${v.de} ${NOME_DO_PLURAL[id] || id}` };
    if (Array.isArray(v) && v.length === 1) return { texto: rotuloDaOpcao(id, v[0], a.relatorio) };
    if (Array.isArray(v) && v.length > 1) return { texto: `${v.length} ${NOME_DO_PLURAL[id] || id}` };
  }
  const primeiro = ids[0];
  return { texto: primeiro ? (PLURAL_DO_FILTRO[primeiro] || MEIA) : MEIA };
}
// os destinatários: o endereço avulso primeiro e as pessoas embaixo (decisão 20 da matriz)
export function nomeDoDestinatario(d) {
  if (d.email) return d.email;
  if (d.usuario) return USUARIOS[d.usuario]?.nome ?? d.usuario;
  if (d.pessoa) return PESSOAS[d.pessoa]?.nome ?? d.pessoa;
  if (d.contato) return pessoaDoContato(d.contato).nome;
  return MEIA;
}
export function emailDoDestinatario(d) {
  if (d.email) return d.email;
  if (d.usuario) return USUARIOS[d.usuario]?.email ?? CONTATO[d.usuario]?.email ?? null;
  if (d.pessoa) return PESSOAS[d.pessoa]?.email ?? null;
  if (d.contato) return pessoaDoContato(d.contato).email;
  return null;
}
export const ordenaDestinatarios = (ds) => [...ds.filter((d) => d.email), ...ds.filter((d) => !d.email)];
export function resumoDosDestinatarios(ds) {
  const o = ordenaDestinatarios(ds).map(nomeDoDestinatario);
  if (!o.length) return { linha1: MEIA, linha2: null, todos: '' };
  if (o.length === 1) return { linha1: o[0], linha2: ds[0].email ? 'só este endereço' : null, todos: o[0], umaLinha: o[0] };
  if (o.length === 2) return { linha1: o[0], linha2: `e ${o[1]}`, todos: juntaE(o), umaLinha: `${o[0]} e ${o[1]}` };
  return { linha1: o[0], linha2: `e mais ${o.length - 1}`, todos: juntaE(o), umaLinha: `${o[0]} e mais ${o.length - 1}` };
}
export const dataHoraCurta = (iso) => (iso ? `${dataCurta(iso)} ${fHora(iso)}` : MEIA);
// o histórico de envio da assinatura (T04-14): as linhas do mock e, nas que chegaram, só o último envio (decisão 10)
export function linhasDoHistorico(a) {
  const linhas = [];
  if (a.reenvio) linhas.push({ quando: a.reenvio.pedido_em, situacao: 'reenviando', detalhe: 'sai de novo em alguns minutos, com o escopo da assinatura' });
  if (a.historico) {
    for (const h of a.historico) {
      let detalhe = MEIA;
      if (h.situacao === 'falhou') detalhe = `${h.motivo_da_falha} em ${h.endereco_da_falha} · ${h.tentativas.length} tentativas, a última às ${h.tentativas[h.tentativas.length - 1]}`;
      else if (h.situacao === 'entregue') detalhe = `${conta(h.destinatarios, 'destinatário', 'destinatários')} · ${numero(h.tamanho_mb, 1)}${NB}MB`;
      else if (h.situacao === 'bloqueado') detalhe = `${h.motivo_do_bloqueio}${h.arquivo_pro_dono ? '; o arquivo foi pro e-mail do dono' : ''}`;
      linhas.push({ quando: h.agendado, situacao: h.situacao, detalhe });
    }
  } else if (a.ultimo_envio) {
    linhas.push({ quando: a.ultimo_envio.data_hora, situacao: a.situacao === 'falhou' ? 'falhou' : 'entregue', detalhe: conta(a.destinatarios.length, 'destinatário', 'destinatários') });
  }
  return linhas;
}
// o aviso de dentro do histórico: o envio que não chegou, o porquê, quem foi avisado e quando
export function avisoDoHistorico(a) {
  const h = a.historico?.find((x) => x.situacao === 'falhou');
  if (!h || a.situacao !== 'falhou') return null;
  const dono = a.dono ? (USUARIOS[a.dono]?.nome ?? a.dono) : null;
  const porque = h.motivo_da_falha === 'caixa cheia'
    ? `A caixa de ${h.endereco_da_falha} estava cheia nas ${h.tentativas.length} tentativas.`
    : `${h.motivo_da_falha} em ${h.endereco_da_falha}, nas ${h.tentativas.length} tentativas.`;
  return { titulo: `Não chegou em ${dataCurta(h.agendado)}`, texto: `${porque}${dono ? ` ${dono}, dono da assinatura, foi avisado às ${h.dono_avisado}.` : ''}` };
}
export function subtituloDoHistorico(a, { curto = false } = {}) {
  const f = a.frequencia === 'semanal' ? `${NOME_FREQUENCIA.semanal} · ${DIA_SEMANA_LONGO[a.dia]}` : a.frequencia === 'mensal' ? `${NOME_FREQUENCIA.mensal} · dia ${a.dia}` : NOME_FREQUENCIA[a.frequencia];
  const esc = resumoDoEscopo(a);
  const escTxt = esc.ativo ? (curto ? ativoCurto(esc.ativo) : ativoLongo(esc.ativo)) : esc.texto;
  return `${f} às ${a.horario} · ${textoFormato(a.formatos)} · ${escTxt}`;
}
export const ativoLongo = (cod) => { const x = ATIVOS[cod]; return x ? `${x.codigo} | ${x.placa} | ${x.modelo} - ${x.ano}` : cod; };
export const ativoCurto = (cod) => { const x = ATIVOS[cod]; return x ? `${x.codigo} | ${x.placa}` : cod; };

// ---------- Identidade e acesso ----------
export function linhasDaIdentidade(ia) {
  return [
    { id: 'codigo_da_empresa', parametro: 'Código da empresa', valor: BASE.empresa.codigo, governa: 'Primeiro campo do login no app; resolve a base antes de validar a senha.' },
    { id: 'razao_social', parametro: 'Razão social', valor: ia.razao_social, governa: 'Vem do cadastro da empresa no M2 Configurador; só leitura aqui.' },
    { id: 'uos_no_app', parametro: 'UOs no app', valor: juntaE(ia.uos_no_app.map(nomeUo)) || MEIA, governa: 'O funcionário só vê rotas das unidades organizacionais em que tem vínculo.' },
    { id: 'primeiro_acesso', parametro: 'Primeiro acesso', valor: ia.primeiro_acesso, governa: 'A senha padrão leva o app pro fluxo de definição de senha.' },
    { id: 'sessao_no_aparelho_dias', parametro: 'Sessão no aparelho', valor: `${numero(ia.sessao_no_aparelho_dias)} ${ia.sessao_no_aparelho_dias === 1 ? 'dia' : 'dias'}`, governa: 'Depois disso o app pede a senha de novo; o código da empresa fica gravado.' },
  ];
}
export const EVENTOS_DO_APP = [
  ['Saída da UO', 'cruzamento de cerca · alimenta o Controle de passagem'],
  ['Início das entregas', 'fecha o trecho ocioso · alimenta km e custo'],
  ['Pausa e retomada', 'sai do tempo em rota · alimenta o boletim de viagem'],
  ['Entrega e não-entrega', 'motivo e regra de foto vêm de Motivos'],
  ['Retorno à UO no meio do dia', 'motivo obrigatório; depois volta pras entregas'],
  ['Encerramento da rota', 'congela o realizado · libera o boletim'],
];
export const TRAVA = [
  ['Toda parada com desfecho', 'entrega, não-entrega ou ocorrência'],
  ['Veículo dentro da cerca da UO', 'vale também pro encerramento automático'],
  ['Carga não entregue conferida', 'na devolução, pela expedição'],
];

// ---------- as opções dos campos do escopo (os mesmos filtros do relatório; T12) ----------
const EV = MOCK.indicadores.eventos_de_conducao;
const motoristas = () => BASE.pessoas.filter((p) => p.papel === 'motorista').map((p) => ({ valor: p.matricula, rotulo: `${p.matricula} - ${p.nome}`, tabular: true }));
export function opcoesDoCampo(campo, relatorioId) {
  switch (campo.tipo) {
    case 'regional': return EV.regionais.map((r) => ({ valor: r.id, rotulo: r.nome }));
    case 'uo':
      if (relatorioId === 'eventos-de-conducao') return EV.uos.map((u) => ({ valor: u.uo || u.uo_nome, rotulo: u.uo_nome || nomeUo(u.uo) }));
      if (relatorioId === 'controle-de-tripulacoes') {
        const vistos = []; for (const l of MOCK.passagem.tripulacoes.linhas) { const v = l.uo || l.uo_nome; if (v && !vistos.includes(v)) vistos.push(v); }
        return vistos.map((v) => ({ valor: v, rotulo: UOS[v]?.nome ?? v }));
      }
      return BASE.uos.map((u) => ({ valor: u.id, rotulo: u.nome }));
    case 'tipo_de_evento': return EV.tipos.map((t) => ({ valor: t.id, rotulo: t.nome }));
    case 'pessoa': return motoristas();
    case 'ativo': return BASE.ativos.map((x) => ({ valor: x.codigo, rotulo: ativoLongo(x.codigo), tabular: true }));
    case 'rota': return Object.values(ROTAS).map((r) => ({ valor: r.codigo, rotulo: `${r.codigo} · ${r.nome}` }));
    case 'modulo': return MOCK.log.modulos.map((m) => ({ valor: m.id, rotulo: m.nome }));
    case 'acao': return MOCK.log.acoes.map((m) => ({ valor: m.id, rotulo: m.nome }));
    case 'usuario': return BASE.usuarios.map((u) => ({ valor: u.id, rotulo: u.nome }));
    case 'local_salvo': return MOCK.passagem.locais_salvos.itens.map((l) => ({ valor: l.id, rotulo: l.nome }));
    default: return [];
  }
}
export function rotuloDaOpcao(campoId, valor, relatorioId) {
  const campo = camposDoEscopo(relatorioId).find((c) => c.id === campoId);
  return (campo ? opcoesDoCampo(campo, relatorioId) : []).find((o) => o.valor === valor)?.rotulo ?? String(valor);
}

// quem pode receber por e-mail: os usuários da web e os contatos com e-mail, pelo nome, com o e-mail embaixo (decisão 19)
export function candidatosADestinatario() {
  const lista = [];
  for (const u of BASE.usuarios) {
    const email = u.email ?? CONTATO[u.id]?.email ?? null;
    if (email) lista.push({ chave: `usuario:${u.id}`, d: { usuario: u.id }, nome: u.nome, email });
  }
  for (const c of P.notificacoes.contatos) {
    if (c.usuario) continue;
    const p = pessoaDoContato(c.id);
    if (!p.email) continue;
    lista.push({ chave: c.pessoa ? `pessoa:${c.pessoa}` : `contato:${c.id}`, d: c.pessoa ? { pessoa: c.pessoa } : { contato: c.id }, nome: c.pessoa ? `${c.pessoa} - ${p.nome}` : p.nome, email: p.email });
  }
  return lista;
}
export const chaveDoDestinatario = (d) => (d.email ? `email:${d.email}` : d.usuario ? `usuario:${d.usuario}` : d.pessoa ? `pessoa:${d.pessoa}` : `contato:${d.contato}`);

// a Nova assinatura que outra tela abre pelo endereço (T11, Enviar por e-mail: C-170, R11):
// `?aba=envio-de-relatorios&nova=eventos-de-conducao&regional=&uo=&tipo=&motorista=`. O ponto de partida é o da T04-13
// (o mock dela); o escopo vem do endereço, cada valor casado com a opção do campo (pelo id ou pelo nome em minúsculas
// e com hífen, que é como a T11 escreve a UO fora da base). Relatório que não existe não abre nada.
const ALIAS_DO_CAMPO = { tipo_de_evento: 'tipo' };
const slug = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
export function novaDoEndereco(id, lista) {
  if (!id || !RELATORIO[id]) return null;
  const semente = P.envio_de_relatorios.nova_assinatura_t04_13;
  const base = semente.relatorio === id ? semente : { ...semente, relatorio: id, formatos: RELATORIO[id].formatos };
  const escopo = {};
  for (const c of camposDoEscopo(id)) {
    if (c.tipo === 'numero') { escopo[c.id] = null; continue; }
    const pedidos = [...lista(c.id), ...(ALIAS_DO_CAMPO[c.id] ? lista(ALIAS_DO_CAMPO[c.id]) : [])];
    const opcoes = opcoesDoCampo(c, id);
    escopo[c.id] = pedidos.map((v) => (opcoes.find((o) => o.valor === v) || opcoes.find((o) => slug(o.valor) === v || slug(o.rotulo) === v))?.valor).filter(Boolean);
  }
  return { ...copiaSimples(base), escopo };
}
const copiaSimples = (x) => JSON.parse(JSON.stringify(x));
