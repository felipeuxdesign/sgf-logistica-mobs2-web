// O dado da Programação do dia (02-telas/T03-programacao-do-dia): as escalas de cada dia de programacao.json, com a rota
// (rotas.json), a pessoa e o ativo (base.json), o status da viagem (viagens.json, regra 5 do divergencias.md) e o custo por
// km da linha de Parâmetros (parametros.json, D-18). O que a tela conta não está gravado (programacao.json, _notas): escalas
// por UO, pendências, conflitos, motoristas da confirmação, válidas e com erro, livres às 13:00; tudo sai daqui.
import { MOCK, ATIVOS, PESSOAS, ROTAS, UOS, VIAGENS, USUARIOS, copia } from '../../dados/mock.js';
import { HOJE, minutos, hhmm, somaDias } from '../../simulacao/relogio.js';
import { numero, dinheiro, km as fKm, dataCurta, conta, bate, MEIA } from '../../dados/formatos.js';

export const PROG = MOCK.programacao;
const LINHAS = MOCK.parametros.modelos_de_ativo.linhas;
export const ORDEM_UOS = MOCK.base.uos.map((u) => u.id);

// a coluna Origem (R1)
export const ORIGEM = { rota_fixa: 'Rota fixa', dia_unico: 'Dia único', importada: 'Importada', avulsa: 'Avulsa' };

// o status da escala é o da viagem (01-produto/dominio.md, máquinas de estado): bolinha na cor do sinal e rótulo (P1)
export const STATUS = {
  nao_iniciada: { rotulo: 'Não iniciada', cor: 'var(--neutral-dot)' },
  em_andamento: { rotulo: 'Em andamento', cor: 'var(--info)' },
  concluida: { rotulo: 'Concluída', cor: 'var(--success)' },
  nao_finalizada: { rotulo: 'Não finalizada', cor: 'var(--warning)' },
  estourou_horario: { rotulo: 'Estourou horário', cor: 'var(--destructive)' },
  cancelada: { rotulo: 'Cancelada', cor: null },
};

// o dia como a tela abre: a cópia do mock, com as edições do caso já salvas (T03-02, T03-08, T03-09); a tela mexe só nela (P-05)
export function diasIniciais(edicoes = []) {
  const dias = copia(PROG.dias);
  for (const id of edicoes) {
    const ed = PROG.edicoes.find((x) => x.id === id);
    if (!ed) continue;
    const [dia] = ed.escala.split('/');
    const e = dias[dia]?.escalas.find((x) => x.id === ed.escala);
    if (e) Object.assign(e, copia(ed.salvo));
  }
  return dias;
}

export const diaDaEscala = (e) => e.id.split('/')[0];
export const uoDaEscala = (e) => ROTAS[e.rota]?.uo ?? null;
export const nomeDaUo = (id) => UOS[id]?.nome ?? id;
export const statusDaEscala = (e) => (e.viagem ? VIAGENS[e.viagem]?.status : e.status) || 'nao_iniciada';
// escala que já saiu é só leitura (R5): a troca de equipe é pelo app (D-20)
export const jaSaiu = (e) => ['em_andamento', 'concluida', 'nao_finalizada', 'estourou_horario'].includes(statusDaEscala(e));
export const emExecucao = (e) => ['em_andamento', 'estourou_horario'].includes(statusDaEscala(e));
export const saidaDaEscala = (e) => (e.viagem ? VIAGENS[e.viagem]?.realizado?.saida_uo ?? null : null);

// pessoa e ativo no formato da casa (04-dados/formatos.md)
export const textoPessoa = (mat) => (mat && PESSOAS[mat] ? `${mat} - ${PESSOAS[mat].nome}` : mat || '');
export const textoAtivo = (cod) => { const a = ATIVOS[cod]; return a ? `${a.codigo} | ${a.placa} | ${a.modelo} - ${a.ano}` : cod || ''; };
// na tabela, o ativo quebra só entre os blocos: "V-014 - MOB-4C21 -" em cima e "VUC 3/4 - 2022" embaixo (P4, C-17)
export const ativoEmBlocos = (cod) => { const a = ATIVOS[cod]; return a ? [`${a.codigo} | ${a.placa} |`, `${a.modelo} - ${a.ano}`] : [cod || '', '']; };
export const textoRota = (cod) => (ROTAS[cod] ? `${cod} · ${ROTAS[cod].nome}` : cod);

// a faixa e o horário: o fim anda com o início, pela duração da escala como ela nasceu (T03-03: "os horários dos 14 locais andam junto")
export const duracaoMin = (e) => minutos(e.fim) - minutos(e.inicio);
export const somaHora = (hora, min) => hhmm(((minutos(hora) + min) % 1440 + 1440) % 1440);
const sobrepoe = (a, b) => minutos(a.inicio) < minutos(b.fim) && minutos(b.inicio) < minutos(a.fim);

// os conflitos do dia: o mesmo veículo, motorista ou auxiliar em duas escalas com horário que se cruza (folha 14)
export function conflitosDoDia(escalas) {
  const lista = [];
  for (let i = 0; i < escalas.length; i += 1) {
    for (let j = i + 1; j < escalas.length; j += 1) {
      const a = escalas[i]; const b = escalas[j];
      if (!sobrepoe(a, b)) continue;
      for (const campo of ['veiculo', 'motorista', 'auxiliar']) {
        if (a[campo] && a[campo] === b[campo]) {
          lista.push({ campo, valor: a[campo], escalas: [a.id, b.id], faixa: [a.inicio > b.inicio ? a.inicio : b.inicio, a.fim < b.fim ? a.fim : b.fim] });
        }
      }
    }
  }
  return lista;
}

// o que falta pra publicar (R3): escala sem veículo, sem motorista e os conflitos; a barra conta o dia inteiro da UC
export function pendenciasDoDia(escalas) {
  const semVeiculo = escalas.filter((e) => !e.veiculo);
  const semMotorista = escalas.filter((e) => !e.motorista);
  const conflitos = conflitosDoDia(escalas);
  const total = semVeiculo.length + semMotorista.length + conflitos.length;
  const comPendencia = new Set([...semVeiculo.map((e) => e.id), ...semMotorista.map((e) => e.id), ...conflitos.flatMap((c) => c.escalas)]);
  return { semVeiculo, semMotorista, conflitos, total, comPendencia };
}

const juntaE = (xs) => (xs.length <= 1 ? xs.join('') : `${xs.slice(0, -1).join(', ')} e ${xs[xs.length - 1]}`);
// "2 pendências: 1 sem veículo e 1 motorista em duas escalas no mesmo horário." (T03-01)
export function textoDasPendencias(p) {
  const partes = [];
  if (p.semVeiculo.length) partes.push(`${p.semVeiculo.length} sem veículo`);
  if (p.semMotorista.length) partes.push(`${p.semMotorista.length} sem funcionário`);
  const n = (c) => p.conflitos.filter((x) => x.campo === c).length;
  const m = n('motorista'); const a = n('auxiliar'); const v = n('veiculo');
  if (m) partes.push(`${m} ${m === 1 ? 'funcionário' : 'funcionários'} em duas escalas no mesmo horário`);
  if (a) partes.push(`${a} ${a === 1 ? 'auxiliar' : 'auxiliares'} em duas escalas no mesmo horário`);
  if (v) partes.push(`${v} ${v === 1 ? 'veículo' : 'veículos'} em duas escalas no mesmo horário`);
  return `${conta(p.total, 'pendência', 'pendências')}: ${juntaE(partes)}.`;
}
// a dica do Publicar o dia bloqueado (T03-01): "Resolva as 2 pendências pra publicar"
export const dicaDoPublicar = (total) => (total === 1 ? 'Resolva a pendência pra publicar' : `Resolva as ${total} pendências pra publicar`);
// "3 escalas, todas com veículo e motorista, sem conflito." (T03-02)
export const textoPronto = (n) => (n === 1 ? '1 escala, com veículo e funcionário, sem conflito.' : `${n} escalas, todas com veículo e funcionário, sem conflito.`);
// "em 16/09 às 18:36 por Thacyo Lima · 4 escalas nos aparelhos" (T03-00); o 18/09 publicado no protótipo diz quem, sem a hora
export function textoPublicado(pub, n) {
  const quem = USUARIOS[pub.por]?.nome ?? pub.por;
  const quando = pub.em ? `em ${dataCurta(pub.em)} às ${pub.em.slice(11, 16)} ` : '';
  return `${quando}por ${quem} · ${conta(n, 'escala', 'escalas')} nos aparelhos`;
}

// o conflito de uma escala com as outras do dia: quem choca (o campo) e com que rota
export function conflitosDaEscala(id, conflitos, escalasPorId) {
  return conflitos.filter((c) => c.escalas.includes(id)).map((c) => {
    const outra = escalasPorId[c.escalas.find((x) => x !== id)];
    return { campo: c.campo, outra };
  });
}

// o erro no campo do modal (R4): "Já está na R-014, das 06:00 às 12:40." com a outra escala e a faixa dela
export function choqueNoCampo(form, campo, escalas, idDaEscala) {
  const v = form[campo];
  if (!v) return null;
  const outra = escalas.find((e) => e.id !== idDaEscala && e[campo] === v && sobrepoe(form, e));
  return outra ? `Já está na ${outra.rota}, das ${outra.inicio} às ${outra.fim}.` : null;
}

// a linha de Parâmetros de cada ativo (modelo, ano e operação) e a do custo gravado na escala (R8, D-18)
export const linhaDoAtivo = (cod) => LINHAS.find((l) => l.ativos.includes(cod)) || null;
function linhaPeloCusto(e) {
  const doModelo = LINHAS.filter((l) => l.modelo === ROTAS[e.rota]?.modelo);
  const custo = e.custo_previsto?.original;
  return doModelo.find((l) => custo != null && Math.abs(l.custo_por_km * e.km_previsto - custo) < 0.005) || doModelo.find((l) => l.base) || doModelo[0] || null;
}
export function linhaOriginal(e) {
  const gerada = PROG.dias[diaDaEscala(e)]?.escalas.find((x) => x.id === e.id);
  return (gerada?.veiculo ? linhaDoAtivo(gerada.veiculo) : null) || linhaPeloCusto(e);
}
export const custoPelaLinha = (e, linha) => (linha ? Math.round(e.km_previsto * linha.custo_por_km * 100) / 100 : null);
// "142,0 km × R$ 2,90 · VUC 3/4 · 2022" (T03-08)
export const contaDoCusto = (e, l) => `${fKm(e.km_previsto)} × ${dinheiro(l.custo_por_km)} · ${l.modelo} · ${l.ano}`;
export const diferenca = (v) => `${v >= 0 ? '+' : '-'}${dinheiro(Math.abs(v))}`;

// a situação de cada veículo do tipo previsto, no horário da escala (R6, T03-05): livre no dia, livre depois da hora em que
// a outra escala acaba e ocupado, apagado, com a rota e a hora. A escala que estourou o horário ainda está na rua: o veículo
// dela segue ocupado, como o V-008 do quadro (04-dados/divergencias.md, a causa provável)
export function situacaoDoVeiculo(cod, form, escalas, idDaEscala) {
  const outras = escalas.filter((e) => e.id !== idDaEscala && e.veiculo === cod);
  if (!outras.length) return { ordem: 0, texto: 'livre no dia', ocupado: false };
  const presa = outras.find((e) => sobrepoe(form, e) || (statusDaEscala(e) === 'estourou_horario' && minutos(e.fim) <= minutos(form.inicio)));
  if (presa) return { ordem: 3, texto: `ocupado · na ${presa.rota} até ${presa.fim}`, ocupado: true };
  const antes = outras.filter((e) => minutos(e.fim) <= minutos(form.inicio)).sort((a, b) => minutos(b.fim) - minutos(a.fim));
  if (antes.length) return { ordem: 1, texto: `livre depois das ${antes[0].fim} · na ${antes[0].rota}`, ocupado: false };
  const depois = outras.sort((a, b) => minutos(a.inicio) - minutos(b.inicio))[0];
  return { ordem: 2, texto: `livre até as ${depois.inicio} · na ${depois.rota}`, ocupado: false };
}
export function veiculosDoTipo(modelo, form, escalas, idDaEscala) {
  return Object.values(ATIVOS).filter((a) => !a._volume && a.modelo === modelo)
    .map((a) => ({ cod: a.codigo, ...situacaoDoVeiculo(a.codigo, form, escalas, idDaEscala) }))
    .sort((x, y) => x.ordem - y.ordem || x.cod.localeCompare(y.cod));
}
// "4 ativos VUC 3/4 · 3 livres às 13:00"
export function rodapeDosVeiculos(lista, modelo, inicio) {
  const livres = lista.filter((v) => !v.ocupado).length;
  return `${conta(lista.length, 'ativo', 'ativos')} ${modelo} · ${conta(livres, 'livre', 'livres')} às ${inicio}`;
}

// as pessoas das listas do modal: motoristas e auxiliares do cadastro (filtros.md, campos dos modais)
export const MOTORISTAS = MOCK.base.pessoas.filter((p) => p.papel === 'motorista').map((p) => p.matricula);
export const AUXILIARES = MOCK.base.pessoas.filter((p) => p.papel === 'auxiliar').map((p) => p.matricula);
// a rota da escala avulsa: só as ativas (09-interacao/decisoes.md, 28/11)
export const ROTAS_ATIVAS = MOCK.rotas.rotas.filter((r) => r.status === 'ativa').map((r) => r.codigo);

// a busca (R2, C-06): rota (código e nome), ativo (código, placa e modelo), motorista e auxiliar (matrícula e nome)
export function bateBusca(e, busca) {
  if (!busca) return true;
  const a = ATIVOS[e.veiculo];
  const alvo = [e.rota, ROTAS[e.rota]?.nome, a?.codigo, a?.placa, a?.modelo, textoPessoa(e.motorista), textoPessoa(e.auxiliar)].filter(Boolean).join(' ');
  return bate(alvo, busca);
}

// a ordem da tabela: o grupo da UO na ordem do cadastro, e a Rota de A a Z dentro dele (o clique inverte)
export function ordena(escalas, desc) {
  return [...escalas].sort((a, b) => {
    const g = ORDEM_UOS.indexOf(uoDaEscala(a)) - ORDEM_UOS.indexOf(uoDaEscala(b));
    if (g) return g;
    const r = a.rota.localeCompare(b.rota, 'pt-BR', { numeric: true });
    return desc ? -r : r;
  });
}

// a data das escalas na importação (T03-06): o dia da tela se ainda vem; o de amanhã se a tela está em hoje ou antes,
// porque o dia que já começou não se importa (o 18/09 do quadro, com a tela em 17/09)
export const dataDaImportacao = (dia) => (dia && dia > HOJE ? dia : somaDias(HOJE, 1));

// ---------- a importação (R7, T03-07) ----------
export const ativoPelaPlaca = (placa) => Object.values(ATIVOS).find((a) => !a._volume && a.placa.toUpperCase() === String(placa || '').trim().toUpperCase()) || null;
const MOTIVOS = {
  veiculo_de_outro_tipo: () => 'Veículo de outro tipo',
  rota_inativa: () => 'Rota inativa',
  rota_nao_existe: () => 'Rota não existe',
  motorista_repetido: (e) => `Funcionário já está na linha ${e.linha_ref}`,
  veiculo_nao_cadastrado: () => 'Veículo não cadastrado',
  motorista_nao_cadastrado: () => 'Funcionário não cadastrado',
  sem_rota: () => 'Sem rota',
  inicio_invalido: () => 'Início inválido',
};
export const textoDoMotivo = (e) => MOTIVOS[e.motivo]?.(e) ?? e.motivo;

// valida linha a linha, na ordem do arquivo; o motorista repetido conta mesmo sem horário que se cruza (aviso 15)
export function validaLinhas(linhas) {
  const vistos = {};
  return linhas.map((l) => {
    const erros = [];
    const rota = l.rota ? ROTAS[l.rota] : null;
    const ativo = l.veiculo ? ATIVOS[l.veiculo] : null;
    if (!l.rota) erros.push({ motivo: 'sem_rota' });
    else if (!rota) erros.push({ motivo: 'rota_nao_existe' });
    else if (rota.status === 'inativa') erros.push({ motivo: 'rota_inativa' });
    if (!/^\d{2}:\d{2}$/.test(l.inicio || '')) erros.push({ motivo: 'inicio_invalido' });
    if (!ativo) erros.push({ motivo: 'veiculo_nao_cadastrado' });
    else if (rota && ativo.modelo !== rota.modelo) erros.push({ motivo: 'veiculo_de_outro_tipo', corrigivel: true });
    if (l.motorista && !PESSOAS[l.motorista]) erros.push({ motivo: 'motorista_nao_cadastrado' });
    else if (l.motorista && vistos[l.motorista] != null) erros.push({ motivo: 'motorista_repetido', linha_ref: vistos[l.motorista] });
    if (l.motorista && vistos[l.motorista] == null) vistos[l.motorista] = l.linha;
    return { ...l, erros, valida: erros.length === 0 };
  });
}

// o veículo de outro tipo troca ali mesmo: só o tipo previsto, livre no dia entre as linhas da planilha (folha 14)
export function trocaDaLinha(l, linhas) {
  const rota = ROTAS[l.rota];
  if (!rota) return [];
  if (l.troca_por) return l.troca_por;
  const fim = somaHora(l.inicio, duracaoMin(rota));
  const faixa = { inicio: l.inicio, fim };
  return Object.values(ATIVOS).filter((a) => !a._volume && a.modelo === rota.modelo).map((a) => a.codigo).filter((cod) => !linhas.some((o) => {
    if (o.linha === l.linha || o.veiculo !== cod) return false;
    const r = ROTAS[o.rota];
    if (!r) return false;
    return sobrepoe(faixa, { inicio: o.inicio, fim: somaHora(o.inicio, duracaoMin(r)) });
  }));
}
const PLURAL = { Van: 'vans', Toco: 'tocos', Truck: 'trucks' };
export const rodapeDaTroca = (modelo, n, dia) => `${n} ${n === 1 ? (modelo === 'VUC 3/4' ? modelo : modelo.toLowerCase()) : (PLURAL[modelo] || modelo)} ${n === 1 ? 'livre' : 'livres'} em ${dataCurta(dia)}`;

// as linhas do mock, como a planilha de amostra chega (o veículo vem pela placa no arquivo e o mock guarda o código)
export const linhasDaAmostra = () => PROG.importacao.planilha.linhas.map((l) => ({
  linha: l.linha, rota: l.rota, inicio: l.inicio, veiculo: l.veiculo, motorista: l.motorista, auxiliar: l.auxiliar, troca_por: l.troca_por,
}));

// os formulários dos momentos desenhados (o ?ref= abre como o quadro): o T03-03 com o V-057 já escolhido e o 20418 em
// conflito, e o T03-08 com o V-019 e a observação da troca
const semExtras = (f) => { const { erro, custo, ...r } = f || {}; return r; };
export const PROG_FORM = {
  formulario_t03_03: semExtras(PROG.edicoes.find((x) => x.id === 'resolver-r031-18-09')?.formulario_t03_03),
  formulario_t03_08: semExtras(PROG.edicoes.find((x) => x.id === 'trocar-veiculo-r014-18-09')?.formulario_t03_08),
};

export { numero, dinheiro, MEIA };
